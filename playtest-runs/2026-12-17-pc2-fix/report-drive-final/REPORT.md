# The Driving yard: NOT YET

Build 5244d69ba917, seed 1990, 2026-12-17 12:56 UTC. 7 checklist scripts played through the game's test door; 52196 logic steps (14.5 minutes of game time).

Why not yet: 10 machine-check faults. Each is below with one picture, where, how often, and how to replay it.

The model judge did not run (--no-model): how the game looks (placeholder parts, ugly or confusing pictures) is not judged in this report. The pictures it would judge are listed under "Left to the judge".

## Faults found by the machine checks

### F01. The cab sinks into the ground

a wheel of the cab is 0.15 m under the drawn ground (the land).

![F01](pictures/P05-cab-under-ground.jpg)

- Where: 3 places; the worst around x 85, y 65 on the map (x east, y north, metres)
- Every place: around x 85, y 65 (183 steps, 0.81 m; list line 11: 17 Dec: the mouse on the keyboard must turn the camera round the car too; replay replays/P05-cab-under-ground.json); around x -37, y 83 (48 steps, 0.43 m; the yard's west edge (yard edge), head-on at full throttle; replay replays/P19-cab-under-ground.json); around x 35, y 130 (16 steps, 0.16 m; the yard's north edge (yard edge), at low speed from 45 degrees; replay replays/P18-cab-under-ground.json).
- How often: 247 times in 2 scripts (drive-owner-list, drive-edges), first at logic step 636; worst 0.81 m.
- What the player was doing: list line 11: 17 Dec: the mouse on the keyboard must turn the camera round the car too.
- Replay: `node production/lane/playtest/playtest.mjs --replay replays/P05-cab-under-ground.json --dist DIST` (from the run folder; it plays the same presses at the same steps and stops here).

### F02. The camera jumps

the camera jumped 8.3 m in one step while Frank hardly moved.

![F02](pictures/P20-camera-jump.jpg)

- Where: 2 places; the worst around x -33, y 81 on the map (x east, y north, metres)
- Every place: around x -33, y 81 (14 steps; the yard's east edge (yard edge), head-on at full throttle; replay replays/P20-camera-jump.json); around x 25, y 31 (4 steps; get out against the wall of the snooker hall; replay replays/P13-camera-jump.json).
- How often: 18 times in 3 scripts (drive-edges, drive-out-and-in, drive-pause-save-mash), first at logic step 6655.
- What the player was doing: the yard's east edge (yard edge), head-on at full throttle.
- Replay: `node production/lane/playtest/playtest.mjs --replay replays/P20-camera-jump.json --dist DIST` (from the run folder; it plays the same presses at the same steps and stops here).

### F03. The screen names the wrong buttons

on the pad, the screen says "Driving yard: - Reset [F4] / pad RB" (a keyboard key or an Xbox button, not the DualSense's).

![F03](pictures/P02-prompt-wrong-buttons.jpg)

- Where: on the screen, in 6 different texts
- Also the owner's list: line 8: Xbox trigger and bumper names; the DualSense says R2, L2, R1, L1.
- Every text: "Driving yard: - Reset [F4] / pad RB" (1809 times; replay replays/P02-prompt-wrong-buttons.json); "A Get out" (116 times; replay replays/P04-prompt-wrong-buttons.json); "A Get in car two, by the driver's door" (67 times; replay replays/P09-prompt-wrong-buttons.json); "Six drills in the driving study's car on the yard's hardstanding. Each fixes a repeatable start: Reset (F4, or pad RB) p" (20 times; replay replays/P15-prompt-wrong-buttons.json); "E Get out" (12 times; replay replays/P01-prompt-wrong-buttons.json); "no prompt (keyboard)" (1 times; replay replays/P11-prompt-wrong-buttons.json).
- How often: 2025 times in 7 scripts (drive-owner-list, drive-basics-pad, drive-basics-keys, drive-camera, drive-out-and-in, drive-pause-save-mash, drive-edges), first at logic step 34.
- What the player was doing: list line 9: 17 Dec: the right stick did not move the camera in the cab.
- Replay: `node production/lane/playtest/playtest.mjs --replay replays/P02-prompt-wrong-buttons.json --dist DIST` (from the run folder; it plays the same presses at the same steps and stops here).

### F04. Words on screen lie over each other

words lie over other words: "AGet out" and "Driving yardSix drills in the driving st".

![F04](pictures/P16-words-overlap.jpg)

- Where: on the screen; the words "AGet out | Driving yardSix drills in the driving study's car on the yar"
- How often: 20 times in 1 script (drive-pause-save-mash), first at logic step 1095.
- What the player was doing: hold everything at once.
- Replay: `node production/lane/playtest/playtest.mjs --replay replays/P16-words-overlap.json --dist DIST` (from the run folder; it plays the same presses at the same steps and stops here).

### F05. Frank cannot get out of the cab

on flat ground: on the pad (the prompt shows "nothing"), pressing Triangle, the DualSense's usual get-out button (it moved the cab instead: a Reset?); then Cross (it moved the cab instead: a Reset?); then Square (it moved the cab instead: a Reset?); then Circle (it moved the cab instead: a Reset?) did not get Frank out of the cab.

![F05](pictures/P06-cannot-get-out.jpg)

- Where: around x 70, y 67 on the map (x east, y north, metres)
- How often: 1 time in 1 script (drive-owner-list), first at logic step 1285.
- What the player was doing: list line 13: getting out of the cab by the pad, as the prompt shows.
- Replay: `node production/lane/playtest/playtest.mjs --replay replays/P06-cannot-get-out.json --dist DIST` (from the run folder; it plays the same presses at the same steps and stops here).

### F06. Frank cannot get back into the cab

on flat ground: on the pad, Frank could not get back into the cab (prompt: [A] Get in car two, by the driver's door).

![F06](pictures/P10-cannot-get-in.jpg)

- Where: around x 21, y 42 on the map (x east, y north, metres)
- How often: 2 times in 1 script (drive-out-and-in), first at logic step 295.
- What the player was doing: on flat ground: on foot beside the cab.
- Replay: `node production/lane/playtest/playtest.mjs --replay replays/P10-cannot-get-in.json --dist DIST` (from the run folder; it plays the same presses at the same steps and stops here).

### F07. Frank cannot get back into the cab

on a slope: on the keyboard, Frank could not get back into the cab (prompt: [E] Get in car two, by the driver's door).

![F07](pictures/P07-cannot-get-in.jpg)

- Where: around x 40, y 26 on the map (x east, y north, metres)
- How often: 1 time in 1 script (drive-owner-list), first at logic step 2183.
- What the player was doing: on a slope: on foot beside the cab.
- Replay: `node production/lane/playtest/playtest.mjs --replay replays/P07-cannot-get-in.json --dist DIST` (from the run folder; it plays the same presses at the same steps and stops here).

### F08. Frank cannot get back into the cab

on a slope of 7 in 100 (flags 3): on the keyboard, Frank could not get back into the cab (prompt: [E] Get in car two, by the driver's door).

![F08](pictures/P12-cannot-get-in.jpg)

- Where: around x 20, y 42 on the map (x east, y north, metres)
- How often: 1 time in 1 script (drive-out-and-in), first at logic step 978.
- What the player was doing: on a slope of 7 in 100 (flags 3): on foot beside the cab.
- Replay: `node production/lane/playtest/playtest.mjs --replay replays/P12-cannot-get-in.json --dist DIST` (from the run folder; it plays the same presses at the same steps and stops here).

### F09. Frank cannot get back into the cab

against the wall of the snooker hall: on the keyboard, Frank could not get back into the cab (prompt: [E] Get in car two, by the driver's door).

![F09](pictures/P14-cannot-get-in.jpg)

- Where: around x 21, y 28 on the map (x east, y north, metres)
- How often: 1 time in 1 script (drive-out-and-in), first at logic step 1607.
- What the player was doing: against the wall of the snooker hall: on foot beside the cab.
- Replay: `node production/lane/playtest/playtest.mjs --replay replays/P14-cannot-get-in.json --dist DIST` (from the run folder; it plays the same presses at the same steps and stops here).

### F10. Reset does not put him back at the start

Reset (Triangle) left the cab 45.4 m from the yard's start.

![F10](pictures/P08-reset-wrong.jpg)

- Where: around x 15, y 87 on the map (x east, y north, metres)
- How often: 1 time in 1 script (drive-basics-pad), first at logic step 1009.
- What the player was doing: pad: reset.
- Replay: `node production/lane/playtest/playtest.mjs --replay replays/P08-reset-wrong.json --dist DIST` (from the run folder; it plays the same presses at the same steps and stops here).

## Left to the judge

These checks from the owner's list need eyes; with --no-model their pictures are kept for the judge and for him:

- 17 Dec: a black slab under the cab's rear bumper (list line 15): "Is anything dark or slab-like hanging under the rear bumper, down to the ground? Describe what is under the rear bumper." ![look](keyframes/drive-owner-list-000.jpg)
- 17 Dec: grey placeholder boxes on the back seat (list line 16): "Look through the side windows at the seats. Is anything on or by the back seat a plain grey box or a placeholder rather than a real seat, cushion or object?" ![look](keyframes/drive-owner-list-001.jpg)
- the cab as a player walks round it (list line 17): "Look at the whole cab from the side. Is anything broken, floating, sunk, missing, or obviously a placeholder?" ![look](keyframes/drive-owner-list-002.jpg)

## The camera, measured

- in the cab at rest (list line 9), pad: turned 282 degrees (expected 298).
- in the cab while driving (list line 10), pad: turned 548 degrees (expected 596).
- in the cab while driving (list line 11), mouse: turned 37 degrees (expected any clear turn).
- in the cab at rest, pad: turned 272 degrees (expected 298).
- in the cab while driving, pad: turned 417 degrees (expected 450).
- in the cab, right stick up then down, pad: camera heights 1.81, 0.59, 3.52 m.
- in the cab at rest, mouse: turned 48 degrees (expected any clear turn).
- in the cab while driving, mouse: turned 49 degrees (expected any clear turn).
- on flat ground, on foot beside the cab, pad: turned 211 degrees (expected 223).

## Speed (measured here on a software renderer: shown, not judged)

- drive-owner-list: logic step median 0.2 ms, worst 4.2 ms (0 over 50 ms); drawn frame median 5.8 ms, 99th 13862.9 ms, worst 13862.9 ms.
- drive-basics-pad: logic step median 0.2 ms, worst 7.2 ms (0 over 50 ms); drawn frame median 5.6 ms, 99th 12830.4 ms, worst 12830.4 ms.
- drive-basics-keys: logic step median 0.2 ms, worst 4.3 ms (0 over 50 ms); drawn frame median 5.2 ms, 99th 18191.8 ms, worst 18191.8 ms.
- drive-camera: logic step median 0.2 ms, worst 3.8 ms (0 over 50 ms); drawn frame median 8.4 ms, 99th 18472.2 ms, worst 18472.2 ms.
- drive-out-and-in: logic step median 0.3 ms, worst 4.2 ms (0 over 50 ms); drawn frame median 5.1 ms, 99th 17142 ms, worst 17142 ms.
- drive-pause-save-mash: logic step median 0.1 ms, worst 4.2 ms (0 over 50 ms); drawn frame median 6.2 ms, 99th 15241.9 ms, worst 15241.9 ms.
- drive-edges: logic step median 0 ms, worst 8 ms (0 over 50 ms); drawn frame median 4.5 ms, 99th 912 ms, worst 14783.6 ms.

## What was played

- drive-owner-list (pad): 37 s of game time, 397 trips; notes: could not get out for an on-foot camera check; list line 18: no such view "scene-light".
- drive-basics-pad (pad): 17 s of game time, 87 trips.
- drive-basics-keys (keyboard): 14 s of game time, 54 trips.
- drive-camera (pad): 12 s of game time, 58 trips.
- drive-out-and-in (pad): 27 s of game time, 150 trips.
- drive-pause-save-mash (pad): 25 s of game time, 209 trips.
- drive-edges (pad): 739 s of game time, 3191 trips; notes: could not reach the run-up to the yard's north edge (best 58 m away from a way point); could not reach the run-up to the yard's west edge (best 16 m away from a way point); could not reach the run-up to the yard's east edge (best 88 m away from a way point); could not reach the run-up to the yard's east edge (best 95 m away from a way point); could not reach the run-up to a slope of 7 in 100 (flags 3) (best 85 m away from a way point); could not reach the run-up to a slope of 7 in 100 (flags 3) (best 92 m away from a way point); could not reach the run-up to a slope of 6 in 100 (flags 8) (best 76 m away from a way point); could not reach the run-up to a slope of 6 in 100 (flags 8) (best 115 m away from a way point); could not reach the run-up to a slope of 3 in 100 (the land) (best 95 m away from a way point); could not reach the run-up to a slope of 3 in 100 (the land) (best 102 m away from a way point); could not reach the run-up to ground 0.45 m above the yard (setts 68) (best 102 m away from a way point); could not reach the run-up to ground 0.45 m above the yard (setts 68) (best 109 m away from a way point); could not reach the run-up to ground 0.42 m above the yard (the land) (best 97 m away from a way point); could not reach the run-up to ground 0.42 m above the yard (the land) (best 105 m away from a way point); could not reach the run-up to the kerb of The Quay (best 86 m away from a way point); could not reach the run-up to the kerb of The Quay (best 92 m away from a way point); no clear straight run-up to the kerb of Quay Street from any side; could not reach the run-up to the kerb of Quay Street (best 152 m away from a way point); could not reach the run-up to the wall of the snooker hall (best 59 m away from a way point); could not reach the run-up to the wall of the snooker hall (best 59 m away from a way point); could not reach the run-up to the wall of the landing shelter (best 73 m away from a way point); could not reach the run-up to the wall of the landing shelter (best 73 m away from a way point); could not reach the run-up to the sea quay (west) (best 80 m away from a way point); could not reach the run-up to the sea quay (west) (best 80 m away from a way point); could not reach the run-up to a lamp post (lamp_quay_road_1) (best 81 m away from a way point); could not reach the run-up to a lamp post (lamp_quay_road_1) (best 81 m away from a way point); could not reach the run-up to a lamp post (lamp_quay_road_2) (best 82 m away from a way point); could not reach the run-up to a lamp post (lamp_quay_road_2) (best 82 m away from a way point).

Edges driven at (from the map data and the drawn ground): the yard's north edge [yard edge]; the yard's south edge [yard edge]; the yard's west edge [yard edge]; the yard's east edge [yard edge]; a slope of 7 in 100 (flags 3) [slope]; a slope of 6 in 100 (flags 8) [slope]; a slope of 3 in 100 (the land) [slope]; ground 0.45 m above the yard (setts 68) [rise]; ground 0.42 m above the yard (the land) [rise]; the kerb of The Quay [kerb]; the kerb of Quay Street [kerb]; the wall of the snooker hall [building]; the wall of the landing shelter [building]; the sea quay (west) [water edge]; a lamp post (lamp_quay_road_1) [thing]; a lamp post (lamp_quay_road_2) [thing].

Model layer: off.

Model cost for a run this long (estimate): 873 keyframes screened about US$10.72, up to 25 candidates judged about US$1.18, the verdict about US$0.04, free play about US$0.71 a minute; about US$14.07 in all with three minutes of free play (the layer stops itself at its budget).
