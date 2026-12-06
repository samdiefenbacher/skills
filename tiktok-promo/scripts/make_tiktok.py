"""Cut raw gameplay clips into a vertical TikTok video (1080x1920) with captions.

Usage:
    python make_tiktok.py cut.json            # render the video
    python make_tiktok.py cut.json --sheet    # also write <output>_sheet.jpg (6 frames) to check the edit

cut.json:
{
  "output": "promo/out/hook-test.mp4",
  "mode": "fit",              # "fit" = landscape clip centred on a blurred fill, "crop" = full-screen centre crop
  "smooth": false,            # true = motion-interpolate 15 fps captures up to 30 fps (slower to render)
  "audio": false,             # keep the clips' own audio (false = silent track; add sound in the TikTok app)
  "font": "C:/Windows/Fonts/impact.ttf",
  "clips": [
    {"file": "raw/orbit.mp4", "start": 1.5, "end": 5.0, "speed": 1.0, "crop_x": 0.5}
  ],
  "captions": [
    {"text": "I built stairs to PLUTO", "start": 0.0, "end": 2.5, "pos": "top", "size": 96}
  ]
}
Clip "end" may be omitted (to the end of the file). "crop_x" (0..1) picks where the crop window sits in crop mode.
Caption times are on the finished video's timeline. "pos" is top | center | lower; all stay inside TikTok's
safe zone (clear of the top bar, the right-hand buttons and the bottom caption area).
"""

import json
import os
import subprocess
import sys
import tempfile
import textwrap

W, H, FPS = 1080, 1920, 30
# Vertical centre of each caption slot, as a fraction of the height. TikTok's own UI covers roughly the
# top 8%, the bottom 20% and a right-hand strip, so captions stay between 12% and 72%.
POS_Y = {"top": 0.16, "center": 0.42, "lower": 0.68}


def ff_escape(path):
    # Paths inside a filtergraph: forward slashes, escape the drive colon and quotes.
    return path.replace("\\", "/").replace(":", "\\:").replace("'", "\\'")


def probe_duration(path):
    out = subprocess.run(
        ["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", path],
        capture_output=True, text=True, check=True,
    ).stdout.strip()
    return float(out)


def clip_chain(i, clip, mode, smooth):
    start = float(clip.get("start", 0))
    speed = float(clip.get("speed", 1.0))
    trim = f"trim=start={start}" + (f":end={float(clip['end'])}" if "end" in clip else "")
    rate = f"minterpolate=fps={FPS}:mi_mode=mci:mc_mode=aobmc:me_mode=bidir" if smooth else f"fps={FPS}"
    base = f"[{i}:v]{trim},setpts=(PTS-STARTPTS)/{speed},{rate},setsar=1"
    if mode == "crop":
        x = float(clip.get("crop_x", 0.5))
        return (f"{base},scale=-2:{H}:flags=lanczos,"
                f"crop={W}:{H}:(iw-{W})*{x}:0[v{i}]")
    # fit: the clip full-width in the middle, over a blurred, darkened copy of itself.
    return (f"{base},split[a{i}][b{i}];"
            f"[a{i}]scale={W}:{H}:force_original_aspect_ratio=increase,crop={W}:{H},"
            f"boxblur=24:2,eq=brightness=-0.12[bg{i}];"
            f"[b{i}]scale={W}:-2:flags=lanczos[fg{i}];"
            f"[bg{i}][fg{i}]overlay=0:(H-h)/2[v{i}]")


def audio_chain(i, clip):
    start = float(clip.get("start", 0))
    speed = float(clip.get("speed", 1.0))
    trim = f"atrim=start={start}" + (f":end={float(clip['end'])}" if "end" in clip else "")
    tempo = []
    s = speed
    while s > 2.0:
        tempo.append("atempo=2.0"); s /= 2.0
    while s < 0.5:
        tempo.append("atempo=0.5"); s /= 0.5
    tempo.append(f"atempo={s}")
    return f"[{i}:a]{trim},asetpts=PTS-STARTPTS,{','.join(tempo)}[a{i}x]"


def caption_filters(captions, font, tmpdir):
    parts = []
    for n, cap in enumerate(captions):
        size = int(cap.get("size", 92))
        width_chars = max(8, int(W * 0.86 / (size * 0.52)))
        lines = textwrap.wrap(cap["text"], width_chars) or [cap["text"]]
        # One drawtext per line: multi-line drawtext renders the newline as a box glyph in some fonts.
        line_h = int(size * 1.15)
        top = f"h*{POS_Y.get(cap.get('pos', 'top'), POS_Y['top'])}-{line_h * len(lines) // 2}"
        for k, line in enumerate(lines):
            tf = os.path.join(tmpdir, f"cap{n}_{k}.txt")
            with open(tf, "w", encoding="utf-8", newline="") as f:
                f.write(line)
            parts.append(
                f"drawtext=fontfile='{ff_escape(font)}':textfile='{ff_escape(tf)}':"
                f"fontsize={size}:fontcolor={cap.get('color', 'white')}:borderw={max(4, size // 14)}:bordercolor=black:"
                f"x=(w-text_w)/2:y={top}+{k * line_h}:"
                f"enable='between(t,{float(cap['start'])},{float(cap['end'])})'"
            )
    return parts


def render(cut, base_dir):
    clips = cut["clips"]
    mode = cut.get("mode", "fit")
    smooth = bool(cut.get("smooth", False))
    keep_audio = bool(cut.get("audio", False))
    font = cut.get("font", "C:/Windows/Fonts/impact.ttf")
    out = os.path.join(base_dir, cut["output"])
    os.makedirs(os.path.dirname(out) or ".", exist_ok=True)

    total = 0.0
    for c in clips:
        path = os.path.join(base_dir, c["file"])
        end = float(c["end"]) if "end" in c else probe_duration(path)
        total += (end - float(c.get("start", 0))) / float(c.get("speed", 1.0))

    with tempfile.TemporaryDirectory() as tmp:
        graph = [clip_chain(i, c, mode, smooth) for i, c in enumerate(clips)]
        n = len(clips)
        graph.append("".join(f"[v{i}]" for i in range(n)) + f"concat=n={n}:v=1:a=0[cat]")
        caps = caption_filters(cut.get("captions", []), font, tmp)
        graph.append("[cat]" + (",".join(caps) if caps else "null") + ",format=yuv420p[vout]")
        if keep_audio:
            graph += [audio_chain(i, c) for i, c in enumerate(clips)]
            graph.append("".join(f"[a{i}x]" for i in range(n)) + f"concat=n={n}:v=0:a=1[aout]")

        script = os.path.join(tmp, "graph.txt")
        with open(script, "w", encoding="utf-8") as f:
            f.write(";\n".join(graph))

        cmd = ["ffmpeg", "-v", "error", "-y"]
        for c in clips:
            cmd += ["-i", os.path.join(base_dir, c["file"])]
        if not keep_audio:
            cmd += ["-f", "lavfi", "-t", f"{total:.3f}", "-i", "anullsrc=r=44100:cl=stereo"]
        cmd += ["-/filter_complex", script, "-map", "[vout]"]
        cmd += ["-map", "[aout]"] if keep_audio else ["-map", f"{n}:a"]
        cmd += ["-c:v", "libx264", "-preset", "medium", "-crf", "18", "-profile:v", "high",
                "-r", str(FPS), "-c:a", "aac", "-b:a", "160k", "-movflags", "+faststart", "-shortest", out]
        subprocess.run(cmd, check=True)
    print(f"wrote {out} ({total:.1f}s, {W}x{H}, {mode}{', smoothed' if smooth else ''})")
    return out, total


def contact_sheet(video, total):
    sheet = os.path.splitext(video)[0] + "_sheet.jpg"
    step = max(total / 6, 0.1)
    subprocess.run(
        ["ffmpeg", "-v", "error", "-y", "-i", video, "-vf",
         f"fps=1/{step:.3f},scale=270:-2,tile=6x1:padding=6:color=white", "-frames:v", "1", sheet],
        check=True,
    )
    print(f"wrote {sheet}")


def main():
    if len(sys.argv) < 2:
        print(__doc__)
        sys.exit(1)
    cut_path = os.path.abspath(sys.argv[1])
    with open(cut_path, encoding="utf-8") as f:
        cut = json.load(f)
    base_dir = os.path.abspath(cut.get("base_dir", os.getcwd()))
    out, total = render(cut, base_dir)
    if "--sheet" in sys.argv:
        contact_sheet(out, total)


if __name__ == "__main__":
    main()
