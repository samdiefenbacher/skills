import React from "react";
import {
  AbsoluteFill,
  Composition,
  Img,
  interpolate,
  OffthreadVideo,
  Sequence,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
  Easing,
} from "remotion";
import { loadFont } from "@remotion/google-fonts/Fredoka";

const { fontFamily } = loadFont("normal", { weights: ["600", "700"] });

const FPS = 30;
const W = 1080;
const H = 1920;
// Studio captures are 1616x1088; scaled to fill the 1920 height.
const SRC_W = 1616;
const SRC_H = 1088;
const SCALE = H / SRC_H;
const FILL_W = SRC_W * SCALE;

const YELLOW = "#FFD93B";
const STROKE = "#1A1424";

type Word = { text: string; color?: string };

// One title card: words pop in one after another, big outlined Fredoka like the game's own UI.
const PopTitle: React.FC<{
  lines: Word[][];
  top: number;
  size?: number;
  delay?: number;
  stagger?: number;
}> = ({ lines, top, size = 128, delay = 0, stagger = 4 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  let i = 0;
  return (
    <div
      style={{
        position: "absolute",
        top,
        left: 60,
        right: 60,
        textAlign: "center",
        fontFamily,
        fontWeight: 700,
        fontSize: size,
        lineHeight: 1.08,
      }}
    >
      {lines.map((line, li) => (
        <div key={li}>
          {line.map((w, wi) => {
            const start = delay + i++ * stagger;
            const s = spring({ frame: frame - start, fps, config: { damping: 11, stiffness: 180 } });
            return (
              <span
                key={wi}
                style={{
                  display: "inline-block",
                  margin: "0 0.14em",
                  color: w.color ?? "white",
                  WebkitTextStroke: `${size / 7}px ${STROKE}`,
                  paintOrder: "stroke fill",
                  textShadow: `0 ${size / 14}px 0 ${STROKE}`,
                  transform: `scale(${interpolate(s, [0, 1], [0.3, 1])}) rotate(${interpolate(s, [0, 1], [-8, 0])}deg)`,
                  opacity: frame < start ? 0 : 1,
                }}
              >
                {w.text}
              </span>
            );
          })}
        </div>
      ))}
    </div>
  );
};

// A gameplay clip filling the vertical frame (centre crop by default), with a small punch-in on the cut.
const Clip: React.FC<{
  src: string;
  from: number;
  rate?: number;
  offsetX?: number; // 0 = left edge, 0.5 = centre, 1 = right edge of the source
  zoom?: (frame: number) => number;
  origin?: string;
}> = ({ src, from, rate = 1, offsetX = 0.5, zoom, origin = "50% 50%" }) => {
  const frame = useCurrentFrame();
  const punch = interpolate(frame, [0, 7], [1.12, 1], {
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  const z = (zoom ? zoom(frame) : 1) * punch;
  const left = -(FILL_W - W) * offsetX;
  return (
    <AbsoluteFill style={{ overflow: "hidden", backgroundColor: "black" }}>
      <div style={{ position: "absolute", inset: 0, transform: `scale(${z})`, transformOrigin: origin }}>
        <OffthreadVideo
          src={staticFile(src)}
          trimBefore={Math.round(from * FPS)}
          playbackRate={rate}
          muted
          style={{ position: "absolute", left, top: 0, width: FILL_W, height: H }}
        />
      </div>
      {/* darken the top and bottom so titles always read */}
      <AbsoluteFill
        style={{
          background:
            "linear-gradient(180deg, rgba(0,0,0,0.45) 0%, rgba(0,0,0,0) 30%, rgba(0,0,0,0) 70%, rgba(0,0,0,0.4) 100%)",
        }}
      />
    </AbsoluteFill>
  );
};

// "-$1" coins floating up off the stairs: every step costs money.
const StepCosts: React.FC = () => {
  const frame = useCurrentFrame();
  const coins = [0, 9, 18, 27, 36, 45, 54, 63, 72];
  return (
    <>
      {coins.map((start, k) => {
        const t = frame - start;
        if (t < 0 || t > 26) return null;
        const x = 330 + ((k * 197) % 420);
        const y = 1250 - t * 9;
        const op = interpolate(t, [0, 4, 18, 26], [0, 1, 1, 0]);
        const price = Math.round(Math.pow(1.6, k + 1));
        return (
          <div
            key={k}
            style={{
              position: "absolute",
              left: x,
              top: y,
              opacity: op,
              fontFamily,
              fontWeight: 700,
              fontSize: 72,
              color: "#FF5A5A",
              WebkitTextStroke: `10px ${STROKE}`,
              paintOrder: "stroke fill",
              transform: `scale(${interpolate(t, [0, 5], [0.5, 1], { extrapolateRight: "clamp" })})`,
            }}
          >
            -${price}
          </div>
        );
      })}
    </>
  );
};

// $1 climbing through the number names to the real total on the save.
const SUFFIXES = ["", " THOUSAND", " MILLION", " BILLION", " TRILLION", " QUADRILLION", " QUINTILLION", " SEXTILLION"];
const CashCounter: React.FC = () => {
  const frame = useCurrentFrame();
  const p = interpolate(frame, [6, 66], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.in(Easing.quad),
  });
  // log scale: 0 -> $1, 1 -> $2.47 sextillion (2.47e21)
  const exp = p * Math.log10(2.47e21);
  const tier = Math.min(SUFFIXES.length - 1, Math.floor(exp / 3));
  const mant = Math.pow(10, exp - tier * 3);
  const done = p >= 1;
  const text = done ? "$2.47" : `$${mant < 10 ? mant.toFixed(2) : Math.floor(mant)}`;
  const bump = done
    ? interpolate(frame, [66, 72, 80], [1, 1.25, 1], { extrapolateRight: "clamp" })
    : 1;
  return (
    <div
      style={{
        position: "absolute",
        top: 1150,
        left: 70,
        right: 70,
        padding: "30px 0 40px",
        borderRadius: 48,
        background: "rgba(10,6,24,0.78)",
        border: `8px solid ${STROKE}`,
        textAlign: "center",
        fontFamily,
        fontWeight: 700,
        color: "#7CFF6B",
        WebkitTextStroke: `20px ${STROKE}`,
        paintOrder: "stroke fill",
        transform: `scale(${bump})`,
      }}
    >
      <div style={{ fontSize: 190, lineHeight: 1 }}>{text}</div>
      <div style={{ fontSize: 96, lineHeight: 1.1, color: done ? YELLOW : "white" }}>{SUFFIXES[tier].trim() || " "}</div>
    </div>
  );
};

const EndCard: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame, fps, config: { damping: 12 } });
  return (
    <AbsoluteFill
      style={{
        background: "radial-gradient(circle at 50% 40%, #4b2a8c 0%, #1b1040 55%, #0a0618 100%)",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <Img
        src={staticFile("icon.png")}
        style={{
          width: 640,
          height: 640,
          borderRadius: 90,
          border: `10px solid ${STROKE}`,
          transform: `scale(${s}) rotate(${interpolate(s, [0, 1], [-10, 0])}deg)`,
          boxShadow: "0 30px 80px rgba(0,0,0,0.6)",
        }}
      />
      <PopTitle
        top={1240}
        size={112}
        delay={6}
        stagger={3}
        lines={[[{ text: "SPACE" }, { text: "TOWER" }], [{ text: "INCREMENTAL", color: YELLOW }]]}
      />
      <PopTitle top={1560} size={64} delay={16} lines={[[{ text: "play" }, { text: "free" }, { text: "on" }, { text: "Roblox" }]]} />
    </AbsoluteFill>
  );
};

// Shot list: [start second, length in seconds]
const S = {
  rise: [0, 3.6],
  climb: [3.6, 3.2],
  boss: [6.8, 3.0],
  cash: [9.8, 3.4],
  top: [13.2, 3.2],
  end: [16.4, 2.6],
} as const;
const f = (s: number) => Math.round(s * FPS);
const TOTAL = f(S.end[0] + S.end[1]);

export const StairsShort: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "black" }}>
      <Sequence from={f(S.rise[0])} durationInFrames={f(S.rise[1])}>
        <Clip src="raw/rise.mp4" from={0.3} rate={2} />
        <PopTitle
          top={260}
          lines={[[{ text: "I'm" }, { text: "building" }], [{ text: "stairs" }, { text: "to" }, { text: "PLUTO", color: YELLOW }]]}
        />
      </Sequence>

      <Sequence from={f(S.climb[0])} durationInFrames={f(S.climb[1])}>
        <Clip src="raw/climb.mp4" from={2.8} offsetX={0.42} />
        <StepCosts />
        <PopTitle top={260} lines={[[{ text: "every" }, { text: "step" }], [{ text: "costs" }, { text: "MONEY", color: "#7CFF6B" }]]} />
      </Sequence>

      <Sequence from={f(S.boss[0])} durationInFrames={f(S.boss[1])}>
        <Clip src="raw/moofo.mp4" from={7.0} offsetX={0.2} origin="50% 60%" zoom={(fr) => interpolate(fr, [0, 90], [1.15, 1.3])} />
        <PopTitle
          top={260}
          size={112}
          lines={[[{ text: "the" }, { text: "first" }, { text: "boss" }, { text: "is" }], [{ text: "a" }, { text: "COW", color: YELLOW }, { text: "in" }, { text: "a" }, { text: "UFO", color: YELLOW }]]}
        />
      </Sequence>

      <Sequence from={f(S.cash[0])} durationInFrames={f(S.cash[1])}>
        <Clip
          src="raw/hud.mp4"
          from={1.0}
          offsetX={1}
          origin="100% 24%"
          zoom={(fr) => interpolate(fr, [0, 40], [1, 1.75], { extrapolateRight: "clamp", easing: Easing.inOut(Easing.cubic) })}
        />
        <AbsoluteFill style={{ backgroundColor: "rgba(10,6,24,0.35)" }} />
        <PopTitle top={260} lines={[[{ text: "my" }, { text: "cash" }, { text: "now:" }]]} />
        <CashCounter />
      </Sequence>

      <Sequence from={f(S.top[0])} durationInFrames={f(S.top[1])}>
        <Clip src="raw/climb.mp4" from={6.2} offsetX={0.45} />
        <PopTitle top={260} lines={[[{ text: "I" }, { text: "reached" }], [{ text: "the" }, { text: "top..." }]]} />
        <Sequence from={45}>
          <PopTitle top={1380} size={120} lines={[[{ text: "for", color: YELLOW }, { text: "now.", color: YELLOW }]]} />
        </Sequence>
      </Sequence>

      <Sequence from={f(S.end[0])} durationInFrames={f(S.end[1])}>
        <EndCard />
      </Sequence>
    </AbsoluteFill>
  );
};

export const MyComposition = () => {
  return (
    <Composition
      id="StairsShort"
      component={StairsShort}
      durationInFrames={TOTAL}
      fps={FPS}
      width={W}
      height={H}
    />
  );
};
