# The Driving yard: NOT YET

Build a8eaf200814a, seed 1990, 2026-12-17 10:59 UTC. 7 checklist scripts played through the game's test door; 53458 logic steps (14.8 minutes of game time).

Why not yet: 22 machine-check faults. Each is below with one picture, where, how often, and how to replay it.

The model judge did not run (--no-model): how the game looks (placeholder parts, ugly or confusing pictures) is not judged in this report. The pictures it would judge are listed under "Left to the judge".

## Faults found by the machine checks

### F01. The cab sinks into the ground

a wheel of the cab is 0.15 m under the drawn ground (the land).

![F01](pictures/P11-cab-under-ground.jpg)

- Where: 3 places; the worst around x 87, y 64 on the map (x east, y north, metres)
- Every place: around x 87, y 64 (393 steps, 1.43 m; list line 11: 17 Dec: the mouse on the keyboard must turn the camera round the car too; replay replays/P11-cab-under-ground.json); around x -38, y 83 (528 steps, 0.59 m; the yard's west edge (yard edge), head-on at full throttle; replay replays/P30-cab-under-ground.json); around x 36, y 130 (273 steps, 0.31 m; the yard's north edge (yard edge), at low speed from 45 degrees; replay replays/P28-cab-under-ground.json).
- How often: 1194 times in 2 scripts (drive-owner-list, drive-edges), first at logic step 637; worst 1.43 m.
- What the player was doing: list line 11: 17 Dec: the mouse on the keyboard must turn the camera round the car too.
- Replay: `node production/lane/playtest/playtest.mjs --replay replays/P11-cab-under-ground.json --dist DIST` (from the run folder; it plays the same presses at the same steps and stops here).

### F02. Frank's feet sink into the ground

Frank's feet are 1.16 m under the drawn ground (the land).

![F02](pictures/P16-frank-under-ground.jpg)

- Where: 2 places; the worst around x 86, y 67 on the map (x east, y north, metres)
- Every place: around x 86, y 67 (40 steps, 1.18 m; list line 14: getting out on a slope; replay replays/P16-frank-under-ground.json); around x -34, y 81 (6 steps, 0.31 m; the yard's east edge (yard edge), head-on at full throttle; replay replays/P32-frank-under-ground.json).
- How often: 46 times in 2 scripts (drive-owner-list, drive-edges), first at logic step 1570; worst 1.18 m.
- What the player was doing: list line 14: getting out on a slope.
- Replay: `node production/lane/playtest/playtest.mjs --replay replays/P16-frank-under-ground.json --dist DIST` (from the run folder; it plays the same presses at the same steps and stops here).

### F03. A sudden jump up or down

Frank's drawn height jumped 3.10 m between two frames.

![F03](pictures/P17-height-jump.jpg)

- Where: around x 89, y 66 on the map (x east, y north, metres)
- How often: 12 times in 1 script (drive-owner-list), first at logic step 1871.
- What the player was doing: list line 14: getting out on a slope.
- Replay: `node production/lane/playtest/playtest.mjs --replay replays/P17-height-jump.json --dist DIST` (from the run folder; it plays the same presses at the same steps and stops here).

### F04. The camera jumps

the camera jumped 8.0 m in one step while Frank hardly moved.

![F04](pictures/P31-camera-jump.jpg)

- Where: around x -33, y 81 on the map (x east, y north, metres)
- How often: 13 times in 1 script (drive-edges), first at logic step 6701.
- What the player was doing: the yard's east edge (yard edge), head-on at full throttle.
- Replay: `node production/lane/playtest/playtest.mjs --replay replays/P31-camera-jump.json --dist DIST` (from the run folder; it plays the same presses at the same steps and stops here).

### F05. The camera does not answer the right stick

in the cab at rest (list line 9): the right stick held 2 s turned the camera 0 degrees round the cab (the game's own look rate gives about 298).

![F05](pictures/P08-camera-ignores-stick.jpg)

- Where: in the cab at rest, the right stick
- How often: 2 times in 2 scripts (drive-owner-list, drive-camera), first at logic step 161.
- What the player was doing: list line 9: 17 Dec: the right stick did not move the camera in the cab.
- Replay: `node production/lane/playtest/playtest.mjs --replay replays/P08-camera-ignores-stick.json --dist DIST` (from the run folder; it plays the same presses at the same steps and stops here).

### F06. The camera does not answer the right stick

in the cab while driving (list line 10): the right stick held 4 s turned the camera 9 degrees round the cab (the game's own look rate gives about 596).

![F06](pictures/P09-camera-ignores-stick.jpg)

- Where: in the cab while driving, the right stick
- How often: 2 times in 2 scripts (drive-owner-list, drive-camera), first at logic step 492.
- What the player was doing: list line 10: 17 Dec: he expects a full 360 degree orbit round the car with the right stick.
- Replay: `node production/lane/playtest/playtest.mjs --replay replays/P09-camera-ignores-stick.json --dist DIST` (from the run folder; it plays the same presses at the same steps and stops here).

### F07. The camera does not answer the right stick

on flat ground, on foot beside the cab: the right stick held 1.5 s turned the camera 92 degrees round Frank (the game's own look rate gives about 223).

![F07](pictures/P14-camera-ignores-stick.jpg)

- Where: on flat ground, on foot beside the cab, the right stick
- How often: 1 time in 1 script (drive-owner-list), first at logic step 1354.
- What the player was doing: on flat ground: on foot beside the cab.
- Replay: `node production/lane/playtest/playtest.mjs --replay replays/P14-camera-ignores-stick.json --dist DIST` (from the run folder; it plays the same presses at the same steps and stops here).

### F08. The camera does not answer the right stick

in the cab: the right stick up and down did not raise or lower the camera at all.

![F08](pictures/P20-camera-ignores-stick.jpg)

- Where: around x 59, y 70 on the map (x east, y north, metres)
- How often: 1 time in 1 script (drive-camera), first at logic step 635.
- What the player was doing: camera: right stick up and down.
- Replay: `node production/lane/playtest/playtest.mjs --replay replays/P20-camera-ignores-stick.json --dist DIST` (from the run folder; it plays the same presses at the same steps and stops here).

### F09. The camera does not answer the mouse

in the cab while driving (list line 11): dragging the mouse 700 pixels turned the camera 1 degrees.

![F09](pictures/P12-camera-ignores-mouse.jpg)

- Where: in the cab while driving, the mouse
- How often: 2 times in 2 scripts (drive-owner-list, drive-camera), first at logic step 681.
- What the player was doing: list line 11: 17 Dec: the mouse on the keyboard must turn the camera round the car too.
- Replay: `node production/lane/playtest/playtest.mjs --replay replays/P12-camera-ignores-mouse.json --dist DIST` (from the run folder; it plays the same presses at the same steps and stops here).

### F10. The camera does not answer the mouse

in the cab at rest: dragging the mouse 700 pixels turned the camera 0 degrees.

![F10](pictures/P21-camera-ignores-mouse.jpg)

- Where: in the cab at rest, the mouse
- How often: 1 time in 1 script (drive-camera), first at logic step 642.
- What the player was doing: camera: the mouse in the cab.
- Replay: `node production/lane/playtest/playtest.mjs --replay replays/P21-camera-ignores-mouse.json --dist DIST` (from the run folder; it plays the same presses at the same steps and stops here).

### F11. The camera cannot go all the way round

in the cab while driving (list line 10): holding the right stick for 4 s never took the camera all the way round (9 of 360 degrees).

![F11](pictures/P10-camera-no-full-turn.jpg)

- Where: in the cab while driving, all the way round
- How often: 2 times in 2 scripts (drive-owner-list, drive-camera), first at logic step 493.
- What the player was doing: list line 10: 17 Dec: he expects a full 360 degree orbit round the car with the right stick.
- Replay: `node production/lane/playtest/playtest.mjs --replay replays/P10-camera-no-full-turn.json --dist DIST` (from the run folder; it plays the same presses at the same steps and stops here).

### F12. The screen names the wrong buttons

on the pad, the screen says "Driving yard - Reset [R] / pad X" (a keyboard key or an Xbox button, not the DualSense's).

![F12](pictures/P05-prompt-wrong-buttons.jpg)

- Where: on the screen, in 6 different texts
- Also the owner's list: line 7: 17 Dec.
- Every text: "Driving yard - Reset [R] / pad X" (1881 times; replay replays/P05-prompt-wrong-buttons.json); "A Get out" (125 times; replay replays/P07-prompt-wrong-buttons.json); "A Get in car two, by the driver's door" (82 times; replay replays/P13-prompt-wrong-buttons.json); "Six drills in the driving study's car on the yard's hardstanding. Each fixes a repeatable start: Reset (R, or pad X) put" (20 times; replay replays/P25-prompt-wrong-buttons.json); "E Get out" (12 times; replay replays/P04-prompt-wrong-buttons.json); "no prompt (keyboard)" (1 times; replay replays/P22-prompt-wrong-buttons.json).
- How often: 2121 times in 7 scripts (drive-owner-list, drive-basics-pad, drive-basics-keys, drive-camera, drive-out-and-in, drive-pause-save-mash, drive-edges), first at logic step 34.
- What the player was doing: list line 9: 17 Dec: the right stick did not move the camera in the cab.
- Replay: `node production/lane/playtest/playtest.mjs --replay replays/P05-prompt-wrong-buttons.json --dist DIST` (from the run folder; it plays the same presses at the same steps and stops here).

### F13. Plain boxes inside the cab (placeholder parts)

6 plain boxes (eight corners, no shape) stand inside the cab where a player sees them through the windows: 0.42 x 0.2 x 1.39 m; 0.12 x 0.6 x 0.48 m; 0.09 x 0.16 x 0.24 m; 0.12 x 0.6 x 0.48 m; 0.09 x 0.16 x 0.24 m; 0.12 x 0.5 x 1.29 m.

![F13](pictures/P01-placeholder-boxes.jpg)

- Where: the cab's model (plain boxes inside the cab)
- How often: 7 times in 7 scripts (drive-owner-list, drive-basics-pad, drive-basics-keys, drive-camera, drive-out-and-in, drive-pause-save-mash, drive-edges), first at logic step 34.
- What the player was doing: list line 9: 17 Dec: the right stick did not move the camera in the cab.
- Replay: `node production/lane/playtest/playtest.mjs --replay replays/P01-placeholder-boxes.json --dist DIST` (from the run folder; it plays the same presses at the same steps and stops here).

### F14. A flat black slab on the cab (placeholder part)

flat near-black faces of 1.25 m2 in all stand low at the cab's rear, down to 0.19 m above the ground (a slab under the bumper, not a shaped part).

![F14](pictures/P02-placeholder-slab.jpg)

- Where: the cab's model (the slab at the cab's rear)
- How often: 7 times in 7 scripts (drive-owner-list, drive-basics-pad, drive-basics-keys, drive-camera, drive-out-and-in, drive-pause-save-mash, drive-edges), first at logic step 34.
- What the player was doing: list line 9: 17 Dec: the right stick did not move the camera in the cab.
- Replay: `node production/lane/playtest/playtest.mjs --replay replays/P02-placeholder-slab.json --dist DIST` (from the run folder; it plays the same presses at the same steps and stops here).

### F15. A flat black slab on the cab (placeholder part)

flat near-black faces of 0.63 m2 in all stand low at the cab's front, down to 0.19 m above the ground (a slab under the bumper, not a shaped part).

![F15](pictures/P03-placeholder-slab.jpg)

- Where: the cab's model (the slab at the cab's front)
- How often: 7 times in 7 scripts (drive-owner-list, drive-basics-pad, drive-basics-keys, drive-camera, drive-out-and-in, drive-pause-save-mash, drive-edges), first at logic step 34.
- What the player was doing: list line 9: 17 Dec: the right stick did not move the camera in the cab.
- Replay: `node production/lane/playtest/playtest.mjs --replay replays/P03-placeholder-slab.json --dist DIST` (from the run folder; it plays the same presses at the same steps and stops here).

### F16. Words on screen lie over each other

words lie over other words: "AGet out" and "Driving yardSix drills in the driving st".

![F16](pictures/P26-words-overlap.jpg)

- Where: on the screen; the words "AGet out | Driving yardSix drills in the driving study's car on the yar"
- How often: 20 times in 1 script (drive-pause-save-mash), first at logic step 1095.
- What the player was doing: hold everything at once.
- Replay: `node production/lane/playtest/playtest.mjs --replay replays/P26-words-overlap.json --dist DIST` (from the run folder; it plays the same presses at the same steps and stops here).

### F17. The picture is too dark to see what to do

the picture stayed too dark to play for three drawn frames: 4% near black, mean brightness 37 of 255.

![F17](pictures/P29-too-dark.jpg)

- Where: on the screen
- How often: 1 time in 1 script (drive-edges), first at logic step 3554.
- What the player was doing: the yard's south edge (yard edge), head-on at full throttle.
- Replay: `node production/lane/playtest/playtest.mjs --replay replays/P29-too-dark.json --dist DIST` (from the run folder; it plays the same presses at the same steps and stops here).

### F18. Frank cannot get back into the cab

on flat ground: on the pad, Frank could not get back into the cab (prompt: none).

![F18](pictures/P15-cannot-get-in.jpg)

- Where: around x 43, y 50 on the map (x east, y north, metres)
- How often: 3 times in 2 scripts (drive-owner-list, drive-out-and-in), first at logic step 1449.
- What the player was doing: on flat ground: on foot beside the cab.
- Replay: `node production/lane/playtest/playtest.mjs --replay replays/P15-cannot-get-in.json --dist DIST` (from the run folder; it plays the same presses at the same steps and stops here).

### F19. Frank cannot get back into the cab

on a slope: on the keyboard, Frank could not get back into the cab (prompt: none).

![F19](pictures/P18-cannot-get-in.jpg)

- Where: around x 86, y 67 on the map (x east, y north, metres)
- How often: 1 time in 1 script (drive-owner-list), first at logic step 3594.
- What the player was doing: on a slope: on foot beside the cab.
- Replay: `node production/lane/playtest/playtest.mjs --replay replays/P18-cannot-get-in.json --dist DIST` (from the run folder; it plays the same presses at the same steps and stops here).

### F20. Frank cannot get back into the cab

on a slope of 7 in 100 (flags 3): on the keyboard, Frank could not get back into the cab (prompt: [E] Get in car two, by the driver's door).

![F20](pictures/P23-cannot-get-in.jpg)

- Where: around x 20, y 42 on the map (x east, y north, metres)
- How often: 1 time in 1 script (drive-out-and-in), first at logic step 976.
- What the player was doing: on a slope of 7 in 100 (flags 3): on foot beside the cab.
- Replay: `node production/lane/playtest/playtest.mjs --replay replays/P23-cannot-get-in.json --dist DIST` (from the run folder; it plays the same presses at the same steps and stops here).

### F21. Frank cannot get back into the cab

against the wall of the snooker hall: on the keyboard, Frank could not get back into the cab (prompt: [E] Get in car two, by the driver's door).

![F21](pictures/P24-cannot-get-in.jpg)

- Where: around x 20, y 39 on the map (x east, y north, metres)
- How often: 1 time in 1 script (drive-out-and-in), first at logic step 1424.
- What the player was doing: against the wall of the snooker hall: on foot beside the cab.
- Replay: `node production/lane/playtest/playtest.mjs --replay replays/P24-cannot-get-in.json --dist DIST` (from the run folder; it plays the same presses at the same steps and stops here).

### F22. Reset does not put him back at the start

Reset (Triangle) left the cab 45.4 m from the yard's start.

![F22](pictures/P19-reset-wrong.jpg)

- Where: around x 15, y 87 on the map (x east, y north, metres)
- How often: 1 time in 1 script (drive-basics-pad), first at logic step 1009.
- What the player was doing: pad: reset.
- Replay: `node production/lane/playtest/playtest.mjs --replay replays/P19-reset-wrong.json --dist DIST` (from the run folder; it plays the same presses at the same steps and stops here).

## Left to the judge

These checks from the owner's list need eyes; with --no-model their pictures are kept for the judge and for him:

- 17 Dec: a black slab under the cab's rear bumper (list line 15): "Is anything dark or slab-like hanging under the rear bumper, down to the ground? Describe what is under the rear bumper." ![look](keyframes/drive-owner-list-000.jpg)
- 17 Dec: grey placeholder boxes on the back seat (list line 16): "Look through the side windows at the seats. Is anything on or by the back seat a plain grey box or a placeholder rather than a real seat, cushion or object?" ![look](keyframes/drive-owner-list-001.jpg)
- the cab as a player walks round it (list line 17): "Look at the whole cab from the side. Is anything broken, floating, sunk, missing, or obviously a placeholder?" ![look](keyframes/drive-owner-list-002.jpg)

## The camera, measured

- in the cab at rest (list line 9), pad: turned 0 degrees (expected 298).
- in the cab while driving (list line 10), pad: turned 9 degrees (expected 596).
- in the cab while driving (list line 11), mouse: turned 1 degrees (expected any clear turn).
- on foot (list line 12), pad: turned 437 degrees (expected 450).
- on flat ground, on foot beside the cab, pad: turned 92 degrees (expected 223).
- in the cab at rest, pad: turned 0 degrees (expected 298).
- in the cab while driving, pad: turned 9 degrees (expected 450).
- in the cab, right stick up then down, pad: camera heights 1.8, 1.8, 1.8 m.
- in the cab at rest, mouse: turned 0 degrees (expected any clear turn).
- in the cab while driving, mouse: turned 0 degrees (expected any clear turn).
- on flat ground, on foot beside the cab, pad: turned 209 degrees (expected 223).

## Speed (measured here on a software renderer: shown, not judged)

- drive-owner-list: logic step median 0.1 ms, worst 3.2 ms (0 over 50 ms); drawn frame median 6.6 ms, 99th 11326.5 ms, worst 15387.8 ms.
- drive-basics-pad: logic step median 0.1 ms, worst 3.3 ms (0 over 50 ms); drawn frame median 4.9 ms, 99th 12254.8 ms, worst 12254.8 ms.
- drive-basics-keys: logic step median 0.1 ms, worst 3.8 ms (0 over 50 ms); drawn frame median 6.2 ms, 99th 20620.6 ms, worst 20620.6 ms.
- drive-camera: logic step median 0.1 ms, worst 3.7 ms (0 over 50 ms); drawn frame median 6.2 ms, 99th 23992.8 ms, worst 23992.8 ms.
- drive-out-and-in: logic step median 0.1 ms, worst 4.4 ms (0 over 50 ms); drawn frame median 6 ms, 99th 18241.8 ms, worst 18241.8 ms.
- drive-pause-save-mash: logic step median 0 ms, worst 3.3 ms (0 over 50 ms); drawn frame median 5 ms, 99th 19565.9 ms, worst 19565.9 ms.
- drive-edges: logic step median 0 ms, worst 7.8 ms (0 over 50 ms); drawn frame median 5 ms, 99th 1143.5 ms, worst 18040.1 ms.

## What was played

- drive-owner-list (pad): 60 s of game time, 832 trips; notes: list line 18: no such view "scene-light".
- drive-basics-pad (pad): 17 s of game time, 90 trips.
- drive-basics-keys (keyboard): 14 s of game time, 67 trips.
- drive-camera (pad): 12 s of game time, 80 trips.
- drive-out-and-in (pad): 24 s of game time, 127 trips.
- drive-pause-save-mash (pad): 25 s of game time, 211 trips.
- drive-edges (pad): 740 s of game time, 3940 trips; notes: could not reach the run-up to the yard's north edge (best 58 m away from a way point); could not reach the run-up to the yard's west edge (best 16 m away from a way point); could not reach the run-up to the yard's east edge (best 86 m away from a way point); could not reach the run-up to the yard's east edge (best 94 m away from a way point); could not reach the run-up to a slope of 7 in 100 (flags 3) (best 84 m away from a way point); could not reach the run-up to a slope of 7 in 100 (flags 3) (best 92 m away from a way point); could not reach the run-up to a slope of 6 in 100 (flags 8) (best 83 m away from a way point); could not reach the run-up to a slope of 6 in 100 (flags 8) (best 108 m away from a way point); could not reach the run-up to a slope of 3 in 100 (the land) (best 93 m away from a way point); could not reach the run-up to a slope of 3 in 100 (the land) (best 100 m away from a way point); could not reach the run-up to ground 0.45 m above the yard (setts 68) (best 100 m away from a way point); could not reach the run-up to ground 0.45 m above the yard (setts 68) (best 107 m away from a way point); could not reach the run-up to ground 0.42 m above the yard (the land) (best 95 m away from a way point); could not reach the run-up to ground 0.42 m above the yard (the land) (best 103 m away from a way point); could not reach the run-up to the kerb of The Quay (best 85 m away from a way point); could not reach the run-up to the kerb of The Quay (best 82 m away from a way point); no clear straight run-up to the kerb of Quay Street from any side; could not reach the run-up to the kerb of Quay Street (best 150 m away from a way point); could not reach the run-up to the wall of the snooker hall (best 57 m away from a way point); could not reach the run-up to the wall of the snooker hall (best 57 m away from a way point); could not reach the run-up to the wall of the landing shelter (best 72 m away from a way point); could not reach the run-up to the wall of the landing shelter (best 72 m away from a way point); could not reach the run-up to the sea quay (west) (best 79 m away from a way point); could not reach the run-up to the sea quay (west) (best 79 m away from a way point); could not reach the run-up to a lamp post (lamp_quay_road_1) (best 80 m away from a way point); could not reach the run-up to a lamp post (lamp_quay_road_1) (best 80 m away from a way point); could not reach the run-up to a lamp post (lamp_quay_road_2) (best 82 m away from a way point); could not reach the run-up to a lamp post (lamp_quay_road_2) (best 82 m away from a way point).

Edges driven at (from the map data and the drawn ground): the yard's north edge [yard edge]; the yard's south edge [yard edge]; the yard's west edge [yard edge]; the yard's east edge [yard edge]; a slope of 7 in 100 (flags 3) [slope]; a slope of 6 in 100 (flags 8) [slope]; a slope of 3 in 100 (the land) [slope]; ground 0.45 m above the yard (setts 68) [rise]; ground 0.42 m above the yard (the land) [rise]; the kerb of The Quay [kerb]; the kerb of Quay Street [kerb]; the wall of the snooker hall [building]; the wall of the landing shelter [building]; the sea quay (west) [water edge]; a lamp post (lamp_quay_road_1) [thing]; a lamp post (lamp_quay_road_2) [thing].

Model layer: off.

Model cost for a run this long (estimate): 894 keyframes screened about US$10.97, up to 25 candidates judged about US$1.18, the verdict about US$0.04, free play about US$0.71 a minute; about US$14.32 in all with three minutes of free play (the layer stops itself at its budget).
