# The walking lab (Walking and camera): NOT YET

Build dbcf9c758fbb, seed 1990, 2026-12-17 09:26 UTC. 7 checklist scripts played through the game's test door; 10912 logic steps (3.0 minutes of game time).

Why not yet: 9 machine-check faults. Each is below with one picture, where, how often, and how to replay it.

The model judge did not run (--no-model): how the game looks (placeholder parts, ugly or confusing pictures) is not judged in this report. The pictures it would judge are listed under "Left to the judge".

## Faults found by the machine checks

### F01. Frank stands inside a wall or building

Frank stands inside a lamp post.

![F01](pictures/P16-frank-in-solid.jpg)

- Where: around x 75, y 5 on the map (x east, y north, metres)
- How often: 1 time in 1 script (walk-drill-turns), first at logic step 37.
- What the player was doing: getting to the walking lab.
- Replay: `node production/lane/playtest/playtest.mjs --replay replays/P16-frank-in-solid.json --dist DIST` (from the run folder; it plays the same presses at the same steps and stops here).

### F02. The camera jumps

the camera jumped 7.3 m in one step while Frank hardly moved.

![F02](pictures/P44-camera-jump.jpg)

- Where: around x 86, y 5 on the map (x east, y north, metres)
- How often: 3 times in 1 script (walk-drill-recentre), first at logic step 76.
- What the player was doing: Camera re-centre: done properly.
- Replay: `node production/lane/playtest/playtest.mjs --replay replays/P44-camera-jump.json --dist DIST` (from the run folder; it plays the same presses at the same steps and stops here).

### F03. The screen names the wrong buttons

on the pad, the screen says "Doors and prompts A person and two doors are in reach under one prompt, the person first: " (a keyboard key or an Xbox button, not the DualSense's).

![F03](pictures/P31-prompt-wrong-buttons.jpg)

- Where: on the screen, in 26 different texts
- Also the owner's list: line 5: 17 Dec.
- Every text: "Doors and prompts A person and two doors are in reach under one prompt, the person first: E talks to the person; Tab (pa" (115 times; replay replays/P31-prompt-wrong-buttons.json); "Tight rooms Turn left inside the room (hold A) - Reset [R] / pad Y" (86 times; replay replays/P25-prompt-wrong-buttons.json); "Pace Walk slowly on the dry flags (hold Z and W) - Reset [R] / pad Y" (84 times; replay replays/P01-prompt-wrong-buttons.json); "A Talk to Sheila Dunn (a word)" (78 times; replay replays/P37-prompt-wrong-buttons.json); "Camera re-centre Step right off the camera line: hold D - Reset [R] / pad Y" (63 times; replay replays/P40-prompt-wrong-buttons.json); "LB Pick which" (36 times; replay replays/P34-prompt-wrong-buttons.json); "Pace Turn right, re-centre (H), then walk down to the cobbles - Reset [R] / pad Y" (21 times; replay replays/P12-prompt-wrong-buttons.json); "A Talk to the woman on the radio at Mickey's / Through the door to The stair hall and stair to the flat / Through the do" (20 times; replay replays/P33-prompt-wrong-buttons.json); "Camera re-centre Press H to re-centre - Reset [R] / pad Y" (13 times; replay replays/P42-prompt-wrong-buttons.json); "A Go into the snooker hall" (12 times; replay replays/P14-prompt-wrong-buttons.json); "Turns Turn left: hold A - Reset [R] / pad Y" (12 times; replay replays/P17-prompt-wrong-buttons.json); "Tight rooms At the door: wait for the prompt, then press E to go in - Reset [R] / pad Y" (11 times; replay replays/P21-prompt-wrong-buttons.json); "A Leave Laverack's fish shop by the street door" (10 times; replay replays/P24-prompt-wrong-buttons.json); "A Talk to the woman on the radio at Mickey's (a word) / Through the door to The stair hall and stair to the flat / Throu" (10 times; replay replays/P39-prompt-wrong-buttons.json); "A Go into Laverack's" (9 times; replay replays/P23-prompt-wrong-buttons.json); "A Go into Regent House" (8 times; replay replays/P09-prompt-wrong-buttons.json); "Pace Run now on the wet flags (hold Shift and W) - Reset [R] / pad Y" (8 times; replay replays/P10-prompt-wrong-buttons.json); "A Leave the snooker hall by the street door" (8 times; replay replays/P15-prompt-wrong-buttons.json); "Camera re-centre Walk on along the pavement (hold W) - Reset [R] / pad Y" (7 times; replay replays/P45-prompt-wrong-buttons.json); "Pace Walk on the dry flags (hold W) - Reset [R] / pad Y" (6 times; replay replays/P05-prompt-wrong-buttons.json); "Pace Wet flags ahead: walk in (hold W) - Reset [R] / pad Y" (6 times; replay replays/P07-prompt-wrong-buttons.json); "A Talk to Sheila Dunn (a word) / Through the door to The stair hall and stair to the flat / Through the door to Mickey's" (6 times; replay replays/P36-prompt-wrong-buttons.json); "Camera re-centre Walk on along the pavement again (hold W) - Reset [R] / pad Y" (6 times; replay replays/P47-prompt-wrong-buttons.json); "E Go into Laverack's" (2 times; replay replays/P20-prompt-wrong-buttons.json); "E Talk to the woman on the radio at Mickey's / Through the door to The stair hall and stair to the flat / Through the do" (1 times; replay replays/P29-prompt-wrong-buttons.json); "Tab Pick which" (1 times; replay replays/P30-prompt-wrong-buttons.json).
- How often: 639 times in 6 scripts (walk-drill-doors, walk-drill-rooms, walk-owner-list, walk-drill-pace, walk-drill-recentre, walk-drill-turns), first at logic step 54.
- What the player was doing: Doors and prompts: done properly.
- Replay: `node production/lane/playtest/playtest.mjs --replay replays/P31-prompt-wrong-buttons.json --dist DIST` (from the run folder; it plays the same presses at the same steps and stops here).

### F04. The picture goes black

the picture stayed 99% black for three drawn frames.

![F04](pictures/P03-black-frame.jpg)

- Where: on the screen
- How often: 1 time in 1 script (walk-owner-list), first at logic step 65.
- What the player was doing: list line 7: the right stick turns the camera all the way round on foot.
- Replay: `node production/lane/playtest/playtest.mjs --replay replays/P03-black-frame.json --dist DIST` (from the run folder; it plays the same presses at the same steps and stops here).

### F05. The game's page crashed

the game's page crashed (mouse.move: Target crashed ) while the player was Turns: camera all round; seen on the software renderer, so replay it on a real graphics card before blaming the game.

- Where: on the screen
- How often: 1 time in 1 script (walk-drill-turns), first at logic step 349.
- What the player was doing: Turns: camera all round.
- Replay: `node production/lane/playtest/playtest.mjs --replay replays/P19-tester-error.json --dist DIST` (from the run folder; it plays the same presses at the same steps and stops here).

### F06. The game's page crashed

the game's page crashed (page.evaluate: Target crashed ) while the player was Tight rooms: done badly (backwards, spinning, reset mid-way); seen on the software renderer, so replay it on a real graphics card before blaming the game.

- Where: on the screen
- How often: 1 time in 1 script (walk-drill-rooms), first at logic step 2370.
- What the player was doing: Tight rooms: done badly (backwards, spinning, reset mid-way).
- Replay: `node production/lane/playtest/playtest.mjs --replay replays/P28-tester-error.json --dist DIST` (from the run folder; it plays the same presses at the same steps and stops here).

### F07. The game's page crashed

the game's page crashed (page.evaluate: Target crashed ) while the player was Camera re-centre: a corner of Ada's (corner); seen on the software renderer, so replay it on a real graphics card before blaming the game.

- Where: on the screen
- How often: 1 time in 1 script (walk-drill-recentre), first at logic step 2389.
- What the player was doing: Camera re-centre: a corner of Ada's (corner).
- Replay: `node production/lane/playtest/playtest.mjs --replay replays/P49-tester-error.json --dist DIST` (from the run folder; it plays the same presses at the same steps and stops here).

### F08. A drill cannot be completed by following its cues

Tight rooms: followed every cue on the pad for 35 s and the drill never said complete (stuck at goal 3: "Turn left inside the room (hold A)").

![F08](pictures/P27-drill-not-done.jpg)

- Where: around x 130, y 16 on the map (x east, y north, metres)
- How often: 1 time in 1 script (walk-drill-rooms), first at logic step 2164.
- What the player was doing: Tight rooms: done properly.
- Replay: `node production/lane/playtest/playtest.mjs --replay replays/P27-drill-not-done.json --dist DIST` (from the run folder; it plays the same presses at the same steps and stops here).

### F09. A drill cannot be completed by following its cues

Doors and prompts: followed every cue on the pad for 35 s and the drill never said complete (stuck at goal 1: "A person and two doors are in reach under one prompt, the person first: E talks to the person; Tab (pad LB) opens the pick: choose the stair door").

![F09](pictures/P38-drill-not-done.jpg)

- Where: around x 128, y 12 on the map (x east, y north, metres)
- How often: 1 time in 1 script (walk-drill-doors), first at logic step 2173.
- What the player was doing: Doors and prompts: done properly.
- Replay: `node production/lane/playtest/playtest.mjs --replay replays/P38-drill-not-done.json --dist DIST` (from the run folder; it plays the same presses at the same steps and stops here).

## The camera, measured

- on foot (list line 7), pad: turned 437 degrees (expected 450).
- on foot (list line 8), mouse: turned 45 degrees (expected any clear turn).
- on foot in Pace, pad: turned 434 degrees (expected 450).
- on foot in Pace, mouse: turned 35 degrees (expected any clear turn).
- on foot in Turns, pad: turned 435 degrees (expected 450).
- on foot in Tight rooms, pad: turned 427 degrees (expected 450).
- on foot in Tight rooms, mouse: turned 21 degrees (expected any clear turn).
- on foot in Doors and prompts, pad: turned 437 degrees (expected 450).
- on foot in Doors and prompts, mouse: turned 40 degrees (expected any clear turn).
- on foot in Camera re-centre, pad: turned 434 degrees (expected 450).
- on foot in Camera re-centre, mouse: turned 35 degrees (expected any clear turn).

## Where the tester's own scripts broke (not counted against the game)

- walk-owner-list: the script walk-owner-list stopped: page.screenshot: Timeout 30000ms exceeded. Call log: [2m - taking page screenshot[22m [2m - waiting for fonts to load...[22m [2m - fonts loaded[22m

## Speed (measured here on a software renderer: shown, not judged)

- walk-owner-list: logic step median undefined ms, worst undefined ms (undefined over 50 ms); drawn frame median undefined ms, 99th undefined ms, worst undefined ms.
- walk-pad-check: logic step median 0.1 ms, worst 3.2 ms (0 over 50 ms); drawn frame median 29.9 ms, 99th 2212.1 ms, worst 2212.1 ms.
- walk-drill-pace: logic step median 0.1 ms, worst 28.3 ms (0 over 50 ms); drawn frame median 40.1 ms, 99th 4484.5 ms, worst 4484.5 ms.
- walk-drill-turns: logic step median undefined ms, worst undefined ms (undefined over 50 ms); drawn frame median undefined ms, 99th undefined ms, worst undefined ms.
- walk-drill-rooms: logic step median undefined ms, worst undefined ms (undefined over 50 ms); drawn frame median undefined ms, 99th undefined ms, worst undefined ms.
- walk-drill-doors: logic step median 0 ms, worst 21.7 ms (0 over 50 ms); drawn frame median 12.2 ms, 99th 3007.4 ms, worst 3007.4 ms.
- walk-drill-recentre: logic step median undefined ms, worst undefined ms (undefined over 50 ms); drawn frame median undefined ms, 99th undefined ms, worst undefined ms.

## What was played

- walk-owner-list (pad): 4 s of game time, 40 trips; the script broke: page.screenshot: Timeout 30000ms exceeded. Call log: [2m - taking page screenshot[22m [2m - waiting for fonts to load...[22m [2m - fonts loaded[22m.
- walk-pad-check (pad): 2 s of game time, 0 trips.
- walk-drill-pace (pad): 47 s of game time, 335 trips.
- walk-drill-turns (pad): 6 s of game time, 37 trips; the script broke: mouse.move: Target crashed.
- walk-drill-rooms (pad): 40 s of game time, 313 trips; the script broke: page.evaluate: Target crashed.
- walk-drill-doors (pad): 44 s of game time, 534 trips.
- walk-drill-recentre (pad): 40 s of game time, 270 trips; the script broke: page.evaluate: Target crashed; notes: Camera re-centre: could not reach the wall of Ada's (best 8.2 m).

Model layer: off.

Model cost for a run this long (estimate): 182 keyframes screened about US$2.25, up to 25 candidates judged about US$1.18, the verdict about US$0.04, free play about US$0.71 a minute; about US$5.6 in all with three minutes of free play (the layer stops itself at its budget).
