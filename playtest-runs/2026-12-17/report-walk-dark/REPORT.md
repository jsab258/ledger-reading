# The walking lab (Walking and camera): NOT YET

Build dbcf9c758fbb, seed 1990, 2026-12-17 10:07 UTC. 7 checklist scripts played through the game's test door; 15480 logic steps (4.3 minutes of game time).

Why not yet: 14 machine-check faults. Each is below with one picture, where, how often, and how to replay it.

The model judge did not run (--no-model): how the game looks (placeholder parts, ugly or confusing pictures) is not judged in this report. The pictures it would judge are listed under "Left to the judge".

## Faults found by the machine checks

### F01. Frank stands inside a wall or building

Frank stands inside a lamp post.

![F01](pictures/P18-frank-in-solid.jpg)

- Where: around x 75, y 5 on the map (x east, y north, metres)
- How often: 7 times in 1 script (walk-drill-turns), first at logic step 37.
- What the player was doing: getting to the walking lab.
- Replay: `node production/lane/playtest/playtest.mjs --replay replays/P18-frank-in-solid.json --dist DIST` (from the run folder; it plays the same presses at the same steps and stops here).

### F02. The camera jumps

the camera jumped 7.3 m in one step while Frank hardly moved.

![F02](pictures/P51-camera-jump.jpg)

- Where: around x 86, y 5 on the map (x east, y north, metres)
- How often: 3 times in 1 script (walk-drill-recentre), first at logic step 77.
- What the player was doing: Camera re-centre: done properly.
- Replay: `node production/lane/playtest/playtest.mjs --replay replays/P51-camera-jump.json --dist DIST` (from the run folder; it plays the same presses at the same steps and stops here).

### F03. The screen names the wrong buttons

on the pad, the screen says "Doors and prompts A person and two doors are in reach under one prompt, the person first: " (a keyboard key or an Xbox button, not the DualSense's).

![F03](pictures/P37-prompt-wrong-buttons.jpg)

- Where: on the screen, in 27 different texts
- Also the owner's list: line 5: 17 Dec.
- Every text: "Doors and prompts A person and two doors are in reach under one prompt, the person first: E talks to the person; Tab (pa" (111 times; replay replays/P37-prompt-wrong-buttons.json); "Pace Walk slowly on the dry flags (hold Z and W) - Reset [R] / pad Y" (104 times; replay replays/P01-prompt-wrong-buttons.json); "Tight rooms Turn left inside the room (hold A) - Reset [R] / pad Y" (86 times; replay replays/P30-prompt-wrong-buttons.json); "A Talk to Sheila Dunn (a word)" (77 times; replay replays/P43-prompt-wrong-buttons.json); "Camera re-centre Step right off the camera line: hold D - Reset [R] / pad Y" (74 times; replay replays/P46-prompt-wrong-buttons.json); "Turns Turn left: hold A - Reset [R] / pad Y" (58 times; replay replays/P19-prompt-wrong-buttons.json); "Camera re-centre Press H to re-centre - Reset [R] / pad Y" (55 times; replay replays/P48-prompt-wrong-buttons.json); "Turns Turn right: hold D - Reset [R] / pad Y" (52 times; replay replays/P22-prompt-wrong-buttons.json); "LB Pick which" (33 times; replay replays/P40-prompt-wrong-buttons.json); "Tight rooms At the door: wait for the prompt, then press E to go in - Reset [R] / pad Y" (24 times; replay replays/P25-prompt-wrong-buttons.json); "Pace Turn right, re-centre (H), then walk down to the cobbles - Reset [R] / pad Y" (21 times; replay replays/P13-prompt-wrong-buttons.json); "A Go into Laverack's" (21 times; replay replays/P27-prompt-wrong-buttons.json); "A Talk to the woman on the radio at Mickey's / Through the door to The stair hall and stair to the flat / Through the do" (19 times; replay replays/P39-prompt-wrong-buttons.json); "A Go into the snooker hall" (15 times; replay replays/P16-prompt-wrong-buttons.json); "A Leave Laverack's fish shop by the street door" (10 times; replay replays/P29-prompt-wrong-buttons.json); "A Go into Regent House" (8 times; replay replays/P10-prompt-wrong-buttons.json); "Pace Run now on the wet flags (hold Shift and W) - Reset [R] / pad Y" (8 times; replay replays/P11-prompt-wrong-buttons.json); "A Leave the snooker hall by the street door" (8 times; replay replays/P17-prompt-wrong-buttons.json); "A Talk to the woman on the radio at Mickey's (a word) / Through the door to The stair hall and stair to the flat / Throu" (8 times; replay replays/P45-prompt-wrong-buttons.json); "Pace Walk on the dry flags (hold W) - Reset [R] / pad Y" (6 times; replay replays/P06-prompt-wrong-buttons.json); "Pace Wet flags ahead: walk in (hold W) - Reset [R] / pad Y" (6 times; replay replays/P08-prompt-wrong-buttons.json); "A Talk to Sheila Dunn (a word) / Through the door to The stair hall and stair to the flat / Through the door to Mickey's" (6 times; replay replays/P42-prompt-wrong-buttons.json); "Camera re-centre Walk on along the pavement (hold W) - Reset [R] / pad Y" (6 times; replay replays/P52-prompt-wrong-buttons.json); "Camera re-centre Walk on along the pavement again (hold W) - Reset [R] / pad Y" (6 times; replay replays/P54-prompt-wrong-buttons.json); "E Go into Laverack's" (2 times; replay replays/P24-prompt-wrong-buttons.json); "E Talk to the woman on the radio at Mickey's / Through the door to The stair hall and stair to the flat / Through the do" (1 times; replay replays/P35-prompt-wrong-buttons.json); "Tab Pick which" (1 times; replay replays/P36-prompt-wrong-buttons.json).
- How often: 826 times in 6 scripts (walk-drill-doors, walk-owner-list, walk-drill-pace, walk-drill-rooms, walk-drill-recentre, walk-drill-turns), first at logic step 54.
- What the player was doing: Doors and prompts: done properly.
- Replay: `node production/lane/playtest/playtest.mjs --replay replays/P37-prompt-wrong-buttons.json --dist DIST` (from the run folder; it plays the same presses at the same steps and stops here).

### F04. The picture goes black

the picture stayed 99% black for three drawn frames.

![F04](pictures/P03-black-frame.jpg)

- Where: on the screen
- How often: 3 times in 1 script (walk-owner-list), first at logic step 64.
- What the player was doing: list line 7: the right stick turns the camera all the way round on foot.
- Replay: `node production/lane/playtest/playtest.mjs --replay replays/P03-black-frame.json --dist DIST` (from the run folder; it plays the same presses at the same steps and stops here).

### F05. The picture is too dark to see what to do

the picture stayed too dark to play for three drawn frames: 98% near black, mean brightness 1 of 255.

![F05](pictures/P04-too-dark.jpg)

- Where: on the screen
- How often: 1 time in 1 script (walk-owner-list), first at logic step 111.
- What the player was doing: list line 7: the right stick turns the camera all the way round on foot.
- Replay: `node production/lane/playtest/playtest.mjs --replay replays/P04-too-dark.json --dist DIST` (from the run folder; it plays the same presses at the same steps and stops here).

### F06. The picture is too dark to see what to do

the picture stayed too dark to play for three drawn frames: 86% near black, mean brightness 6 of 255.

![F06](pictures/P05-too-dark.jpg)

- Where: on the screen
- How often: 1 time in 1 script (walk-drill-pace), first at logic step 63.
- What the player was doing: Pace: done properly.
- Replay: `node production/lane/playtest/playtest.mjs --replay replays/P05-too-dark.json --dist DIST` (from the run folder; it plays the same presses at the same steps and stops here).

### F07. The picture is too dark to see what to do

the picture stayed too dark to play for three drawn frames: 97% near black, mean brightness 2 of 255.

![F07](pictures/P15-too-dark.jpg)

- Where: on the screen
- How often: 1 time in 1 script (walk-drill-pace), first at logic step 1233.
- What the player was doing: Pace: done badly (backwards, spinning, reset mid-way).
- Replay: `node production/lane/playtest/playtest.mjs --replay replays/P15-too-dark.json --dist DIST` (from the run folder; it plays the same presses at the same steps and stops here).

### F08. The picture is too dark to see what to do

the picture stayed too dark to play for three drawn frames: 81% near black, mean brightness 7 of 255.

![F08](pictures/P21-too-dark.jpg)

- Where: on the screen
- How often: 1 time in 1 script (walk-drill-turns), first at logic step 39.
- What the player was doing: getting to the walking lab.
- Replay: `node production/lane/playtest/playtest.mjs --replay replays/P21-too-dark.json --dist DIST` (from the run folder; it plays the same presses at the same steps and stops here).

### F09. The picture is too dark to see what to do

the picture stayed too dark to play for three drawn frames: 87% near black, mean brightness 2 of 255.

![F09](pictures/P28-too-dark.jpg)

- Where: on the screen
- How often: 1 time in 1 script (walk-drill-rooms), first at logic step 62.
- What the player was doing: Tight rooms: done properly.
- Replay: `node production/lane/playtest/playtest.mjs --replay replays/P28-too-dark.json --dist DIST` (from the run folder; it plays the same presses at the same steps and stops here).

### F10. The picture is too dark to see what to do

the picture stayed too dark to play for three drawn frames: 87% near black, mean brightness 2 of 255.

![F10](pictures/P33-too-dark.jpg)

- Where: on the screen
- How often: 1 time in 1 script (walk-drill-rooms), first at logic step 2371.
- What the player was doing: Tight rooms: done badly (backwards, spinning, reset mid-way).
- Replay: `node production/lane/playtest/playtest.mjs --replay replays/P33-too-dark.json --dist DIST` (from the run folder; it plays the same presses at the same steps and stops here).

### F11. The picture is too dark to see what to do

the picture stayed too dark to play for three drawn frames: 83% near black, mean brightness 7 of 255.

![F11](pictures/P50-too-dark.jpg)

- Where: on the screen
- How often: 1 time in 1 script (walk-drill-recentre), first at logic step 71.
- What the player was doing: Camera re-centre: done properly.
- Replay: `node production/lane/playtest/playtest.mjs --replay replays/P50-too-dark.json --dist DIST` (from the run folder; it plays the same presses at the same steps and stops here).

### F12. The game's page crashed

the game's page crashed (page.evaluate: Target crashed ) while the player was Tight rooms: done badly (backwards, spinning, reset mid-way); seen on the software renderer, so replay it on a real graphics card before blaming the game.

- Where: on the screen
- How often: 1 time in 1 script (walk-drill-rooms), first at logic step 2552.
- What the player was doing: Tight rooms: done badly (backwards, spinning, reset mid-way).
- Replay: `node production/lane/playtest/playtest.mjs --replay replays/P34-tester-error.json --dist DIST` (from the run folder; it plays the same presses at the same steps and stops here).

### F13. A drill cannot be completed by following its cues

Tight rooms: followed every cue on the pad for 35 s and the drill never said complete (stuck at goal 3: "Turn left inside the room (hold A)").

![F13](pictures/P32-drill-not-done.jpg)

- Where: around x 130, y 16 on the map (x east, y north, metres)
- How often: 1 time in 1 script (walk-drill-rooms), first at logic step 2165.
- What the player was doing: Tight rooms: done properly.
- Replay: `node production/lane/playtest/playtest.mjs --replay replays/P32-drill-not-done.json --dist DIST` (from the run folder; it plays the same presses at the same steps and stops here).

### F14. A drill cannot be completed by following its cues

Doors and prompts: followed every cue on the pad for 35 s and the drill never said complete (stuck at goal 1: "A person and two doors are in reach under one prompt, the person first: E talks to the person; Tab (pad LB) opens the pick: choose the stair door").

![F14](pictures/P44-drill-not-done.jpg)

- Where: around x 128, y 12 on the map (x east, y north, metres)
- How often: 1 time in 1 script (walk-drill-doors), first at logic step 2173.
- What the player was doing: Doors and prompts: done properly.
- Replay: `node production/lane/playtest/playtest.mjs --replay replays/P44-drill-not-done.json --dist DIST` (from the run folder; it plays the same presses at the same steps and stops here).

## Left to the judge

These checks from the owner's list need eyes; with --no-model their pictures are kept for the judge and for him:

- the player's own man, close up (list line 9): "Look at Frank close up. Is anything broken, sunk into the ground, floating, missing, or obviously a placeholder?" ![look](keyframes/walk-owner-list-000.jpg)

## The camera, measured

- on foot (list line 7), pad: turned 440 degrees (expected 450).
- on foot (list line 8), mouse: turned 45 degrees (expected any clear turn).
- on foot in Pace, pad: turned 434 degrees (expected 450).
- on foot in Pace, mouse: turned 35 degrees (expected any clear turn).
- on foot in Turns, pad: turned 435 degrees (expected 450).
- on foot in Turns, mouse: turned 35 degrees (expected any clear turn).
- on foot in Tight rooms, pad: turned 427 degrees (expected 450).
- on foot in Tight rooms, mouse: turned 21 degrees (expected any clear turn).
- on foot in Doors and prompts, pad: turned 437 degrees (expected 450).
- on foot in Doors and prompts, mouse: turned 40 degrees (expected any clear turn).
- on foot in Camera re-centre, pad: turned 434 degrees (expected 450).
- on foot in Camera re-centre, mouse: turned 56 degrees (expected any clear turn).

## Speed (measured here on a software renderer: shown, not judged)

- walk-owner-list: logic step median 0.1 ms, worst 7.6 ms (0 over 50 ms); drawn frame median 24.3 ms, 99th 4118.6 ms, worst 4118.6 ms.
- walk-pad-check: logic step median 0.1 ms, worst 5.5 ms (0 over 50 ms); drawn frame median 16.7 ms, 99th 2007.2 ms, worst 2007.2 ms.
- walk-drill-pace: logic step median 0.1 ms, worst 28.5 ms (0 over 50 ms); drawn frame median 32.2 ms, 99th 3478.7 ms, worst 3905.1 ms.
- walk-drill-turns: logic step median 0.1 ms, worst 22.2 ms (0 over 50 ms); drawn frame median 52.6 ms, 99th 3927.3 ms, worst 3927.3 ms.
- walk-drill-rooms: logic step median undefined ms, worst undefined ms (undefined over 50 ms); drawn frame median undefined ms, 99th undefined ms, worst undefined ms.
- walk-drill-doors: logic step median 0 ms, worst 11.3 ms (0 over 50 ms); drawn frame median 10.7 ms, 99th 2089.1 ms, worst 2089.1 ms.
- walk-drill-recentre: logic step median 0.1 ms, worst 38.4 ms (0 over 50 ms); drawn frame median 38.8 ms, 99th 2305.6 ms, worst 3655.5 ms.

## What was played

- walk-owner-list (pad): 4 s of game time, 62 trips; notes: list line 10: no such view "scene-light".
- walk-pad-check (pad): 2 s of game time, 0 trips.
- walk-drill-pace (pad): 47 s of game time, 376 trips.
- walk-drill-turns (pad): 55 s of game time, 338 trips.
- walk-drill-rooms (pad): 43 s of game time, 366 trips; the script broke: page.evaluate: Target crashed.
- walk-drill-doors (pad): 44 s of game time, 512 trips.
- walk-drill-recentre (pad): 64 s of game time, 427 trips; notes: Camera re-centre: could not reach the wall of Ada's (best 8.2 m); Camera re-centre: could not reach a corner of Ada's (best 8.2 m).

Model layer: off.

Model cost for a run this long (estimate): 259 keyframes screened about US$3.18, up to 25 candidates judged about US$1.18, the verdict about US$0.04, free play about US$0.71 a minute; about US$6.53 in all with three minutes of free play (the layer stops itself at its budget).
