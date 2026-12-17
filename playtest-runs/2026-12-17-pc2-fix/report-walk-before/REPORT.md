# The walking lab (Walking and camera): NOT YET

Build a8eaf200814a, seed 1990, 2026-12-17 10:59 UTC. 7 checklist scripts played through the game's test door; 28884 logic steps (8.0 minutes of game time).

Why not yet: 21 machine-check faults. Each is below with one picture, where, how often, and how to replay it.

The model judge did not run (--no-model): how the game looks (placeholder parts, ugly or confusing pictures) is not judged in this report. The pictures it would judge are listed under "Left to the judge".

## Faults found by the machine checks

### F01. Frank stands inside a wall or building

Frank stands inside a lamp post.

![F01](pictures/P19-frank-in-solid.jpg)

- Where: around x 75, y 5 on the map (x east, y north, metres)
- How often: 12 times in 1 script (walk-drill-turns), first at logic step 37.
- What the player was doing: getting to the walking lab.
- Replay: `node production/lane/playtest/playtest.mjs --replay replays/P19-frank-in-solid.json --dist DIST` (from the run folder; it plays the same presses at the same steps and stops here).

### F02. Frank's feet sink into the ground

Frank's feet are 0.52 m under the drawn ground (yard ground).

- Where: 2 places; the worst around x 76, y 21 on the map (x east, y north, metres)
- Every place: around x 76, y 21 (4 steps, 0.52 m; Camera re-centre: the door d_qs_6_yardgate (door)); around x 107, y 20 (4 steps, 0.52 m; Camera re-centre: the wall of 6 Quay Street (wall)).
- How often: 8 times in 1 script (walk-drill-recentre), first at logic step 4557; worst 0.52 m.
- What the player was doing: Camera re-centre: the door d_qs_6_yardgate (door).

### F03. The camera jumps

the camera jumped 7.3 m in one step while Frank hardly moved.

- Where: around x 86, y 5 on the map (x east, y north, metres)
- How often: 3 times in 1 script (walk-drill-recentre), first at logic step 77.
- What the player was doing: Camera re-centre: done properly.

### F04. The screen names the wrong buttons

on the pad, the screen says "Tight rooms At the door: wait for the prompt, then press E to go in - Reset [R] / pad Y" (a keyboard key or an Xbox button, not the DualSense's).

![F04](pictures/P27-prompt-wrong-buttons.jpg)

- Where: on the screen, in 32 different texts
- Also the owner's list: line 4: 17 Dec.
- Every text: "Tight rooms At the door: wait for the prompt, then press E to go in - Reset [R] / pad Y" (180 times; replay replays/P27-prompt-wrong-buttons.json); "Pace Walk slowly on the dry flags (hold Z and W) - Reset [R] / pad Y" (168 times; replay replays/P01-prompt-wrong-buttons.json); "Doors and prompts A person and two doors are in reach under one prompt, the person first: E talks to the person; Tab (pa" (128 times; replay replays/P47-prompt-wrong-buttons.json); "Turns Turn right: hold D - Reset [R] / pad Y" (113 times; replay replays/P23-prompt-wrong-buttons.json); "Tight rooms Turn left inside the room (hold A) - Reset [R] / pad Y" (102 times; replay replays/P32-prompt-wrong-buttons.json); "A Go into Laverack's" (101 times; replay replays/P29-prompt-wrong-buttons.json); "A Talk to Sheila Dunn (a word)" (95 times; replay replays/P53-prompt-wrong-buttons.json); "Camera re-centre Step right off the camera line: hold D - Reset [R] / pad Y" (93 times; replay replays/P56-prompt-wrong-buttons.json); "Camera re-centre Press H to re-centre - Reset [R] / pad Y" (79 times; replay replays/P58-prompt-wrong-buttons.json); "Turns Turn left: hold A - Reset [R] / pad Y" (54 times; replay replays/P20-prompt-wrong-buttons.json); "LB Pick which" (32 times; replay replays/P50-prompt-wrong-buttons.json); "Camera re-centre Turn left off the camera line while walking (hold W and A) - Reset [R] / pad Y" (28 times); "A Go into Rita's" (26 times; replay replays/P41-prompt-wrong-buttons.json); "Tight rooms Walk inside the tight room (hold W) - Reset [R] / pad Y" (24 times; replay replays/P38-prompt-wrong-buttons.json); "A Go into Regent House" (22 times; replay replays/P09-prompt-wrong-buttons.json); "Pace Turn right, re-centre (H), then walk down to the cobbles - Reset [R] / pad Y" (20 times; replay replays/P12-prompt-wrong-buttons.json); "A Talk to the woman on the radio at Mickey's / Through the door to The stair hall and stair to the flat / Through the do" (20 times; replay replays/P49-prompt-wrong-buttons.json); "A Leave Laverack's fish shop by the street door" (17 times; replay replays/P31-prompt-wrong-buttons.json); "A Go into the snooker hall" (16 times; replay replays/P15-prompt-wrong-buttons.json); "Pace Run now on the wet flags (hold Shift and W) - Reset [R] / pad Y" (8 times; replay replays/P10-prompt-wrong-buttons.json); "Pace Walk on the dry flags (hold W) - Reset [R] / pad Y" (7 times; replay replays/P05-prompt-wrong-buttons.json); "Pace Wet flags ahead: walk in (hold W) - Reset [R] / pad Y" (6 times; replay replays/P07-prompt-wrong-buttons.json); "A Leave Rita's pawn: the shop by the street door" (6 times; replay replays/P42-prompt-wrong-buttons.json); "A Talk to Sheila Dunn (a word) / Through the door to The stair hall and stair to the flat / Through the door to Mickey's" (6 times; replay replays/P52-prompt-wrong-buttons.json); "A Talk to the woman on the radio at Mickey's (a word) / Through the door to The stair hall and stair to the flat / Throu" (6 times; replay replays/P55-prompt-wrong-buttons.json); "A Leave the snooker hall by the street door" (4 times; replay replays/P16-prompt-wrong-buttons.json); "A Leave Regent House: the hall by the street door" (4 times; replay replays/P18-prompt-wrong-buttons.json); "A Go into Rinaldi's" (4 times; replay replays/P25-prompt-wrong-buttons.json); "E Go into Laverack's" (2 times; replay replays/P26-prompt-wrong-buttons.json); "Camera re-centre Walk on along the pavement again (hold W) - Reset [R] / pad Y" (2 times); "E Talk to the woman on the radio at Mickey's / Through the door to The stair hall and stair to the flat / Through the do" (1 times; replay replays/P45-prompt-wrong-buttons.json); "Tab Pick which" (1 times; replay replays/P46-prompt-wrong-buttons.json).
- How often: 1375 times in 6 scripts (walk-drill-rooms, walk-owner-list, walk-drill-pace, walk-drill-doors, walk-drill-turns, walk-drill-recentre), first at logic step 52.
- What the player was doing: Tight rooms: done properly.
- Replay: `node production/lane/playtest/playtest.mjs --replay replays/P27-prompt-wrong-buttons.json --dist DIST` (from the run folder; it plays the same presses at the same steps and stops here).

### F05. The picture goes black

the picture stayed 99% black for three drawn frames.

![F05](pictures/P36-black-frame.jpg)

- Where: on the screen
- How often: 6 times in 1 script (walk-drill-rooms), first at logic step 3725.
- What the player was doing: Tight rooms: the wall of 4 Quay Street (wall).
- Replay: `node production/lane/playtest/playtest.mjs --replay replays/P36-black-frame.json --dist DIST` (from the run folder; it plays the same presses at the same steps and stops here).

### F06. The picture goes black

the picture stayed 99% black for three drawn frames.

![F06](pictures/P43-black-frame.jpg)

- Where: on the screen
- How often: 3 times in 1 script (walk-drill-rooms), first at logic step 6915.
- What the player was doing: Tight rooms: the kerb of Quay Street (kerb).
- Replay: `node production/lane/playtest/playtest.mjs --replay replays/P43-black-frame.json --dist DIST` (from the run folder; it plays the same presses at the same steps and stops here).

### F07. The picture is too dark to see what to do

the picture stayed too dark to play for three drawn frames: 97% near black, mean brightness 1 of 255.

![F07](pictures/P03-too-dark.jpg)

- Where: on the screen
- How often: 1 time in 1 script (walk-owner-list), first at logic step 63.
- What the player was doing: list line 7: the right stick turns the camera all the way round on foot.
- Replay: `node production/lane/playtest/playtest.mjs --replay replays/P03-too-dark.json --dist DIST` (from the run folder; it plays the same presses at the same steps and stops here).

### F08. The picture is too dark to see what to do

the picture stayed too dark to play for three drawn frames: 86% near black, mean brightness 6 of 255.

![F08](pictures/P04-too-dark.jpg)

- Where: on the screen
- How often: 1 time in 1 script (walk-drill-pace), first at logic step 63.
- What the player was doing: Pace: done properly.
- Replay: `node production/lane/playtest/playtest.mjs --replay replays/P04-too-dark.json --dist DIST` (from the run folder; it plays the same presses at the same steps and stops here).

### F09. The picture is too dark to see what to do

the picture stayed too dark to play for three drawn frames: 98% near black, mean brightness 1 of 255.

![F09](pictures/P14-too-dark.jpg)

- Where: on the screen
- How often: 1 time in 1 script (walk-drill-pace), first at logic step 1173.
- What the player was doing: Pace: done badly (backwards, spinning, reset mid-way).
- Replay: `node production/lane/playtest/playtest.mjs --replay replays/P14-too-dark.json --dist DIST` (from the run folder; it plays the same presses at the same steps and stops here).

### F10. The picture is too dark to see what to do

the picture stayed too dark to play for three drawn frames: 90% near black, mean brightness 5 of 255.

![F10](pictures/P17-too-dark.jpg)

- Where: on the screen
- How often: 1 time in 1 script (walk-drill-pace), first at logic step 3357.
- What the player was doing: Pace: the door d_quay_3 (door).
- Replay: `node production/lane/playtest/playtest.mjs --replay replays/P17-too-dark.json --dist DIST` (from the run folder; it plays the same presses at the same steps and stops here).

### F11. The picture is too dark to see what to do

the picture stayed too dark to play for three drawn frames: 81% near black, mean brightness 8 of 255.

![F11](pictures/P22-too-dark.jpg)

- Where: on the screen
- How often: 1 time in 1 script (walk-drill-turns), first at logic step 39.
- What the player was doing: getting to the walking lab.
- Replay: `node production/lane/playtest/playtest.mjs --replay replays/P22-too-dark.json --dist DIST` (from the run folder; it plays the same presses at the same steps and stops here).

### F12. The picture is too dark to see what to do

the picture stayed too dark to play for three drawn frames: 86% near black, mean brightness 2 of 255.

![F12](pictures/P30-too-dark.jpg)

- Where: on the screen
- How often: 1 time in 1 script (walk-drill-rooms), first at logic step 62.
- What the player was doing: Tight rooms: done properly.
- Replay: `node production/lane/playtest/playtest.mjs --replay replays/P30-too-dark.json --dist DIST` (from the run folder; it plays the same presses at the same steps and stops here).

### F13. The picture is too dark to see what to do

the picture stayed too dark to play for three drawn frames: 81% near black, mean brightness 4 of 255.

![F13](pictures/P35-too-dark.jpg)

- Where: on the screen
- How often: 1 time in 1 script (walk-drill-rooms), first at logic step 3031.
- What the player was doing: Tight rooms: done badly (backwards, spinning, reset mid-way).
- Replay: `node production/lane/playtest/playtest.mjs --replay replays/P35-too-dark.json --dist DIST` (from the run folder; it plays the same presses at the same steps and stops here).

### F14. The picture is too dark to see what to do

the picture stayed too dark to play for three drawn frames: 86% near black, mean brightness 2 of 255.

![F14](pictures/P37-too-dark.jpg)

- Where: on the screen
- How often: 1 time in 1 script (walk-drill-rooms), first at logic step 3909.
- What the player was doing: Tight rooms: a corner of Mickey's (corner).
- Replay: `node production/lane/playtest/playtest.mjs --replay replays/P37-too-dark.json --dist DIST` (from the run folder; it plays the same presses at the same steps and stops here).

### F15. The picture is too dark to see what to do

the picture stayed too dark to play for three drawn frames: 89% near black, mean brightness 2 of 255.

![F15](pictures/P40-too-dark.jpg)

- Where: on the screen
- How often: 1 time in 1 script (walk-drill-rooms), first at logic step 5445.
- What the player was doing: Tight rooms: the door d_qs_5 (door).
- Replay: `node production/lane/playtest/playtest.mjs --replay replays/P40-too-dark.json --dist DIST` (from the run folder; it plays the same presses at the same steps and stops here).

### F16. The picture is too dark to see what to do

the picture stayed too dark to play for three drawn frames: 90% near black, mean brightness 2 of 255.

![F16](pictures/P44-too-dark.jpg)

- Where: on the screen
- How often: 1 time in 1 script (walk-drill-rooms), first at logic step 7039.
- What the player was doing: Tight rooms: a slope of 10 in 100 (flags 54) (slope).
- Replay: `node production/lane/playtest/playtest.mjs --replay replays/P44-too-dark.json --dist DIST` (from the run folder; it plays the same presses at the same steps and stops here).

### F17. The picture is too dark to see what to do

the picture stayed too dark to play for three drawn frames: 83% near black, mean brightness 7 of 255.

![F17](pictures/P60-too-dark.jpg)

- Where: on the screen
- How often: 1 time in 1 script (walk-drill-recentre), first at logic step 71.
- What the player was doing: Camera re-centre: done properly.
- Replay: `node production/lane/playtest/playtest.mjs --replay replays/P60-too-dark.json --dist DIST` (from the run folder; it plays the same presses at the same steps and stops here).

### F18. The picture is too dark to see what to do

the picture stayed too dark to play for three drawn frames: 87% near black, mean brightness 6 of 255.

- Where: on the screen
- How often: 1 time in 1 script (walk-drill-recentre), first at logic step 1317.
- What the player was doing: Camera re-centre: the wall of 6 Quay Street (wall).

### F19. The picture is too dark to see what to do

the picture stayed too dark to play for three drawn frames: 88% near black, mean brightness 5 of 255.

- Where: on the screen
- How often: 1 time in 1 script (walk-drill-recentre), first at logic step 2367.
- What the player was doing: Camera re-centre: a corner of 4 Quay Street (corner).

### F20. A drill cannot be completed by following its cues

Tight rooms: followed every cue on the pad for 45 s and the drill never said complete (stuck at goal 3: "Turn left inside the room (hold A)").

![F20](pictures/P34-drill-not-done.jpg)

- Where: around x 130, y 16 on the map (x east, y north, metres)
- How often: 1 time in 1 script (walk-drill-rooms), first at logic step 2765.
- What the player was doing: Tight rooms: done properly.
- Replay: `node production/lane/playtest/playtest.mjs --replay replays/P34-drill-not-done.json --dist DIST` (from the run folder; it plays the same presses at the same steps and stops here).

### F21. A drill cannot be completed by following its cues

Doors and prompts: followed every cue on the pad for 45 s and the drill never said complete (stuck at goal 1: "A person and two doors are in reach under one prompt, the person first: E talks to the person; Tab (pad LB) opens the pick: choose the stair door").

![F21](pictures/P54-drill-not-done.jpg)

- Where: around x 128, y 12 on the map (x east, y north, metres)
- How often: 1 time in 1 script (walk-drill-doors), first at logic step 2773.
- What the player was doing: Doors and prompts: done properly.
- Replay: `node production/lane/playtest/playtest.mjs --replay replays/P54-drill-not-done.json --dist DIST` (from the run folder; it plays the same presses at the same steps and stops here).

## Left to the judge

These checks from the owner's list need eyes; with --no-model their pictures are kept for the judge and for him:

- the player's own man, close up (list line 9): "Look at Frank close up. Is anything broken, sunk into the ground, floating, missing, or obviously a placeholder?" ![look](keyframes/walk-owner-list-000.jpg)

## The camera, measured

- on foot (list line 7), pad: turned 437 degrees (expected 450).
- on foot (list line 8), mouse: turned 126 degrees (expected any clear turn).
- on foot in Pace, pad: turned 434 degrees (expected 450).
- on foot in Pace, mouse: turned 86 degrees (expected any clear turn).
- on foot in Turns, pad: turned 435 degrees (expected 450).
- on foot in Turns, mouse: turned 86 degrees (expected any clear turn).
- on foot in Tight rooms, pad: turned 427 degrees (expected 450).
- on foot in Tight rooms, mouse: turned 25 degrees (expected any clear turn).
- on foot in Doors and prompts, pad: turned 437 degrees (expected 450).
- on foot in Doors and prompts, mouse: turned 88 degrees (expected any clear turn).
- on foot in Camera re-centre, pad: turned 434 degrees (expected 450).
- on foot in Camera re-centre, mouse: turned 86 degrees (expected any clear turn).

## Speed (measured here on a software renderer: shown, not judged)

- walk-owner-list: logic step median 0.1 ms, worst 4.4 ms (0 over 50 ms); drawn frame median 7.4 ms, 99th 42683.4 ms, worst 42683.4 ms.
- walk-pad-check: logic step median 0.1 ms, worst 3.2 ms (0 over 50 ms); drawn frame median 8 ms, 99th 17541.7 ms, worst 17541.7 ms.
- walk-drill-pace: logic step median 0.1 ms, worst 6.4 ms (0 over 50 ms); drawn frame median 8.6 ms, 99th 18907.6 ms, worst 37063.7 ms.
- walk-drill-turns: logic step median 0 ms, worst 5.1 ms (0 over 50 ms); drawn frame median 8.2 ms, 99th 18929.3 ms, worst 40803.4 ms.
- walk-drill-rooms: logic step median 0.1 ms, worst 9.4 ms (0 over 50 ms); drawn frame median 6.2 ms, 99th 18475.8 ms, worst 54031.4 ms.
- walk-drill-doors: logic step median 0 ms, worst 3.6 ms (0 over 50 ms); drawn frame median 3.7 ms, 99th 22540.4 ms, worst 22540.4 ms.
- walk-drill-recentre: logic step median 0.1 ms, worst 15.3 ms (0 over 50 ms); drawn frame median 8.6 ms, 99th 20760.6 ms, worst 54739.9 ms.

## What was played

- walk-owner-list (pad): 4 s of game time, 44 trips; notes: list line 10: no such view "scene-light".
- walk-pad-check (pad): 2 s of game time, 0 trips.
- walk-drill-pace (pad): 85 s of game time, 603 trips.
- walk-drill-turns (pad): 100 s of game time, 518 trips.
- walk-drill-rooms (pad): 135 s of game time, 1085 trips; notes: Tight rooms: could not reach a corner of Mickey's (best 8.4 m); Tight rooms: could not reach a slope of 5 in 100 (dressing mark) (best 7.0 m).
- walk-drill-doors (pad): 54 s of game time, 578 trips.
- walk-drill-recentre (pad): 101 s of game time, 620 trips.

Model layer: off.

Model cost for a run this long (estimate): 482 keyframes screened about US$5.92, up to 25 candidates judged about US$1.18, the verdict about US$0.04, free play about US$0.71 a minute; about US$9.27 in all with three minutes of free play (the layer stops itself at its budget).
