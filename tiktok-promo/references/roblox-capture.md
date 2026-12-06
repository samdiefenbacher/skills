# Recording Roblox gameplay with the Studio MCP

Tools: `get_studio_state`, `start_stop_play`, `execute_luau` (datamodel `Client`), `video_capture`
(datamodel `Client`). Load them with ToolSearch first.

## Ground rules
- **Check `get_studio_state` first.** If the user is in a playtest they started themselves, don't take over
  their camera or character. Ask before stopping it, unless they've said you can always stop their playtest.
  Only drive the camera in a playtest that you started.
- Leave Studio how you found it. Restore the HUD and the camera after each shot, and stop the playtest when you're done.
- Don't edit the place to make a shot work, for example by moving parts or spawning props. Film the real game. If a
  shot needs game changes, ask.

## Black recordings
If the 3D view records black (only the core UI is visible), the Studio window is minimized and Studio skips the 3D
render. Restore it without stealing focus, then record again:
```powershell
Add-Type -Namespace W -Name U -MemberDefinition '[DllImport("user32.dll")] public static extern bool ShowWindow(IntPtr h, int c); [DllImport("user32.dll")] public static extern bool IsIconic(IntPtr h);'
Get-Process RobloxStudioBeta | ? { $_.MainWindowHandle -ne 0 -and [W.U]::IsIconic($_.MainWindowHandle) } | % { [W.U]::ShowWindow($_.MainWindowHandle, 4) }
```
Always check a frame of the first clip before recording the rest.

## Shots that worked
- **Rising crane:** start at the ground outside the tower, circle and rise while looking up the central axis. This
  shows the whole build in 3 s and makes a great hook.
- **Character climbing:** move the character to the bottom of a path, `Humanoid:MoveTo(top)`, and follow from
  behind and to the side, slightly low. The pet following along adds life.
- **HUD flex:** use the default camera with the HUD on, then zoom in on the currency bar in the edit.
- **Boss close-up:** a slow orbit, then crop and zoom on the boss in the edit.

## What `video_capture` gives you (measured Dec 2026)
- An MP4 at Studio's viewport size (for example 1616x1088). It records about **15 fps** with variable frame timing,
  plus game audio. The path is in the stop result under `artifacts.video`, inside
  `%LOCALAPPDATA%\Roblox\tmp-capture-storage\mcp\<id>\`. Copy it out right away.
- Recording starts a second or two before your camera script takes effect, so trim the first ~1–3 s. Check with
  a frame grab: `ffmpeg -ss 2 -i clip.mp4 -frames:v 1 f.jpg`.
- A recording that ends early comes back as `"status": "partial"` (duration limit). Keep shots under ~20 s each.
- The frame rate is low, so slow, smooth camera moves read best. Fast whip-pans stutter. Use `"smooth": true` in
  the final cut.

## Shot loop
For each shot:
1. `video_capture` with `is_start: true`.
2. `execute_luau` (Client) running the camera rig below with that shot's settings. The call blocks until the
   move finishes.
3. `video_capture` with `is_start: false`, then copy the MP4 to `promo/<slug>/raw/<shot>.mp4`.

Start the playtest once (`start_stop_play` with `is_start: true`), and wait ~6 s for the game to load before
the first shot. Use a `task.wait(6)` in an execute_luau call.

**Streaming:** games with StreamingEnabled only load parts near the character. A distant spot isn't there yet,
and its models report a (0,0,0) bounding box. Before starting the recording, call
`plr:RequestStreamAroundAsync(position)` in its own execute_luau call. It can block for 5–10 s, and if it runs
inside the recording, that wait ends up in the clip.

## Camera rig (paste into execute_luau, edit SHOT)
```lua
local SHOT = {
	kind = "orbit",          -- "orbit" | "dolly" | "follow" | "static"
	hud = false,             -- false hides every ScreenGui (clean cinematic); true keeps the game UI
	duration = 6,
	-- orbit: circle a point
	center = nil,            -- Vector3; nil = the local character
	radius = 60, height = 25, rise = 6,       -- rise = studs/sec climbing during the shot
	turn = 0.6,              -- fraction of pi turned over the shot
	-- dolly: straight move between two camera positions, looking at `look`
	from = nil, to = nil, look = nil,
	-- follow: behind and above the character (use with the character moving, see below)
	back = 18, up = 8,
}

local RunService = game:GetService("RunService")
local cam = workspace.CurrentCamera
local plr = game.Players.LocalPlayer
local char = plr.Character or plr.CharacterAdded:Wait()

local hidden = {}
if not SHOT.hud then
	for _, g in plr.PlayerGui:GetChildren() do
		if g:IsA("ScreenGui") and g.Enabled then g.Enabled = false; table.insert(hidden, g) end
	end
end
local oldType = cam.CameraType
cam.CameraType = Enum.CameraType.Scriptable

local ok, err = pcall(function()
	local t0 = os.clock()
	while true do
		local t = os.clock() - t0
		if t > SHOT.duration then break end
		local a = t / SHOT.duration
		local smooth = a * a * (3 - 2 * a) -- ease in/out
		if SHOT.kind == "orbit" then
			local c = SHOT.center or char:GetPivot().Position
			local ang = smooth * math.pi * SHOT.turn
			local pos = c + Vector3.new(math.cos(ang) * SHOT.radius, SHOT.height + t * SHOT.rise, math.sin(ang) * SHOT.radius)
			cam.CFrame = CFrame.lookAt(pos, c + Vector3.new(0, SHOT.height * 0.5, 0))
		elseif SHOT.kind == "dolly" then
			cam.CFrame = CFrame.lookAt(SHOT.from:Lerp(SHOT.to, smooth), SHOT.look)
		elseif SHOT.kind == "follow" then
			local cf = char:GetPivot()
			cam.CFrame = CFrame.lookAt(cf.Position - cf.LookVector * SHOT.back + Vector3.new(0, SHOT.up, 0), cf.Position + Vector3.new(0, 2, 0))
		end -- "static": the camera stays where it is
		RunService.RenderStepped:Wait()
	end
end)

cam.CameraType = oldType
for _, g in hidden do g.Enabled = true end
return ok and "shot done" or ("shot failed: " .. tostring(err))
```

## Making things happen on camera
- **Walk the character.** In the same Client call, run `char.Humanoid:MoveTo(targetPosition)` before the loop
  (in a `task.spawn`). Use this only in your own playtest.
- **Game actions.** Fire the game's own remotes from the Client, the same way its UI does. Read the client
  scripts to find them. Don't add debug-only code paths to the game for a video.
- **Big numbers.** A dev or test save with late-game progress shows huge numbers, which is great for "number go up"
  shots. A fresh save is better for "Day 1" shots. Ask the user which save to use if the game has a dev-save
  switch.
- **Find positions.** Use `execute_luau` to read the positions of the rooms or models you want to frame. Don't
  guess coordinates.
- Take one `screen_capture` or frame grab to check the framing before committing to a long recording.
