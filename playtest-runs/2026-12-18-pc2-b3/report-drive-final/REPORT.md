# The Driving yard: NOT YET

Build 24bbd48651a1, seed 1990, 2026-12-18 13:04 UTC. 12 checklist scripts played through the game's test door; 39950 logic steps (11.1 minutes of game time).

Why not yet: 7 machine-check faults. Each is below with one picture, where, how often, and how to replay it.

The model judge did not run (--no-model): how the game looks (placeholder parts, ugly or confusing pictures) is not judged in this report. The pictures it would judge are listed under "Left to the judge".

## Faults found by the machine checks

### F01. A sudden jump up or down

the cab's drawn height jumped -0.74 m between two frames.

![F01](pictures/P10-height-jump.jpg)

- Where: on the screen
- How often: 1 time in 1 script (drive-edges), first at logic step 1037.
- What the player was doing: the yard's north edge (yard edge), at low speed from 45 degrees.
- Replay: `node production/lane/playtest/playtest.mjs --replay replays/P10-height-jump.json --dist DIST` (from the run folder; it plays the same presses at the same steps and stops here).

### F02. The camera jumps

the camera jumped 1.6 m in one step while the cab hardly moved.

![F02](pictures/P12-camera-jump.jpg)

- Where: around x 28, y 27 on the map (x east, y north, metres)
- How often: 4 times in 1 script (drive-edges), first at logic step 2560.
- What the player was doing: the yard's south edge (yard edge), head-on at full throttle.
- Replay: `node production/lane/playtest/playtest.mjs --replay replays/P12-camera-jump.json --dist DIST` (from the run folder; it plays the same presses at the same steps and stops here).

### F03. The screen names the wrong buttons

on the pad, the screen says "Driving yard - Reset [F4] / pad RB" (a keyboard key or an Xbox button, not the DualSense's).

![F03](pictures/P02-prompt-wrong-buttons.jpg)

- Where: on the screen, in 5 different texts
- Also the owner's list: line 8: Xbox trigger and bumper names; the DualSense says R2, L2, R1, L1.
- Every text: "Driving yard - Reset [F4] / pad RB" (1705 times; replay replays/P02-prompt-wrong-buttons.json); "A Get out" (518 times; replay replays/P04-prompt-wrong-buttons.json); "A Get in car two, by the driver's door" (51 times; replay replays/P05-prompt-wrong-buttons.json); "Six drills in the driving study's car on the yard's hardstanding. Each fixes a repeatable start: Reset (F4, or pad RB) p" (28 times; replay replays/P07-prompt-wrong-buttons.json); "E Get out" (22 times; replay replays/P01-prompt-wrong-buttons.json).
- How often: 2324 times in 11 scripts (drive-owner-list, drive-basics-pad, drive-basics-keys, drive-camera, drive-out-and-in, drive-pause-save-mash, drive-edges, feel-foot, feel-foot-analog, feel-cab, feel-cab-analog), first at logic step 35.
- What the player was doing: list line 9: 17 Dec: the right stick did not move the camera in the cab.
- Replay: `node production/lane/playtest/playtest.mjs --replay replays/P02-prompt-wrong-buttons.json --dist DIST` (from the run folder; it plays the same presses at the same steps and stops here).

### F04. Words on screen lie over each other

words lie over other words: "AGet out" and "Driving yardSix drills in the driving st".

![F04](pictures/P08-words-overlap.jpg)

- Where: on the screen; the words "AGet out | Driving yardSix drills in the driving study's car on the yar"
- How often: 28 times in 1 script (drive-pause-save-mash), first at logic step 1103.
- What the player was doing: hold everything at once.
- Replay: `node production/lane/playtest/playtest.mjs --replay replays/P08-words-overlap.json --dist DIST` (from the run folder; it plays the same presses at the same steps and stops here).

### F05. The picture is too dark to see what to do

the picture stayed too dark to play for three drawn frames: 3% near black, mean brightness 36 of 255.

![F05](pictures/P11-too-dark.jpg)

- Where: on the screen
- How often: 1 time in 1 script (drive-edges), first at logic step 2550.
- What the player was doing: the yard's south edge (yard edge), head-on at full throttle.
- Replay: `node production/lane/playtest/playtest.mjs --replay replays/P11-too-dark.json --dist DIST` (from the run folder; it plays the same presses at the same steps and stops here).

### F06. Frank cannot get back into the cab

on a slope: on the keyboard, Frank could not get back into the cab (prompt: none).

![F06](pictures/P06-cannot-get-in.jpg)

- Where: around x 70, y 72 on the map (x east, y north, metres)
- How often: 1 time in 1 script (drive-owner-list), first at logic step 3420.
- What the player was doing: on a slope: on foot beside the cab.
- Replay: `node production/lane/playtest/playtest.mjs --replay replays/P06-cannot-get-in.json --dist DIST` (from the run folder; it plays the same presses at the same steps and stops here).

### F07. A feel number is outside the band measured from the reference games

M10_hfov0_deg measured 62 deg, outside the band 75 to 83 measured from the reference games (GTA V chase camera, field of view across the frame at low speed in town; 5 frames by the two vanishing points (FEEL-REFS-2026-12-17.md, readings R1 to R5)).

- Where: the feel table, cab-camera
- How often: 1 time in 1 script (feel-cab), first at logic step 0.
- What the player was doing: cab-camera.

## Left to the judge

These checks from the owner's list need eyes; with --no-model their pictures are kept for the judge and for him:

- 17 Dec: a black slab under the cab's rear bumper (list line 15): "Is anything dark or slab-like hanging under the rear bumper, down to the ground? Describe what is under the rear bumper." ![look](keyframes/drive-owner-list-021.jpg)
- 17 Dec: grey placeholder boxes on the back seat (list line 16): "Look through the side windows at the seats. Is anything on or by the back seat a plain grey box or a placeholder rather than a real seat, cushion or object?" ![look](keyframes/drive-owner-list-022.jpg)
- the cab as a player walks round it (list line 17): "Look at the whole cab from the side. Is anything broken, floating, sunk, missing, or obviously a placeholder?" ![look](keyframes/drive-owner-list-023.jpg)

## Feel in numbers

Measured from the game's own logic steps (60 a second) through the test door: speeds from positions step to step, the camera from where it is drawn. The measures are feel_numbers.py's. Each band says how it stands: measured (our own reading of the reference games' footage; outside it is a fault), estimate (the driving and melee sheets' bands and the brief's; outside it is listed, not failed) or no reference yet.

| Number | Value | Band | Standing | Verdict | Drill |
|---|---|---|---|---|---|
| W4_walk_mps | 1.6 | 1.4 to 2.2 m/s | estimate | inside | walk |
| W1_walk_s | 0.117 |  | no reference yet | no reference yet | walk |
| W2_walk_stop_s | 0.117 | 0.6 to 1.2 s | estimate | outside | walk |
| W5_cam_flat_m | 5.245 |  | no reference yet | no reference yet | walk |
| W5_cam_straight_m | 5.398 | 4.2 to 5.6 m | estimate | inside | walk |
| W6_cam_up_m | 2.774 | 1.8 to 2.4 m | estimate | outside | walk |
| W7_cam_follow_tau_walk_s | 0.103 |  | no reference yet | no reference yet | walk |
| W8_hfov_walk_deg | 79.317 | 75 to 82 deg | measured | inside | walk |
| W4_run_mps | 5.5 |  | no reference yet | no reference yet | run |
| W1_run_s | 0.133 |  | no reference yet | no reference yet | run |
| W2_run_stop_s | 0.133 |  | no reference yet | no reference yet | run |
| W7_cam_follow_tau_run_s | 0.103 |  | no reference yet | no reference yet | run |
| W8_hfov_run_deg | 79.317 |  | no reference yet | no reference yet | run |
| W3_turn180_s | 0.233 |  | no reference yet | no reference yet | turn |
| W3_face180_s | 0.3 |  | no reference yet | no reference yet | turn |
| A_walk_25_mps | 0.9 |  | no reference yet | no reference yet | walk by stick (left stick pushed 25% forward 2.5 s) |
| A_walk_50_mps | 0.9 |  | no reference yet | no reference yet | walk by stick (left stick pushed 50% forward 2.5 s) |
| A_walk_75_mps | 1.173 |  | no reference yet | no reference yet | walk by stick (left stick pushed 75% forward 2.5 s) |
| A_walk_100_mps | 1.6 |  | no reference yet | no reference yet | walk by stick (left stick pushed 100% forward 2.5 s) |
| A_walk_share_25 | 0.563 |  | no reference yet | no reference yet | walk by stick (speed at 25% stick over speed at full stick) |
| A_walk_share_50 | 0.563 |  | no reference yet | no reference yet | walk by stick (speed at 50% stick over speed at full stick) |
| A_walk_share_75 | 0.733 |  | no reference yet | no reference yet | walk by stick (speed at 75% stick over speed at full stick) |
| A_camturn_25_dps | 12.717 |  | no reference yet | no reference yet | camera by stick (right stick 25% to the right 1 s) |
| A_camturn_50_dps | 58.134 |  | no reference yet | no reference yet | camera by stick (right stick 50% to the right 1 s) |
| A_camturn_75_dps | 103.552 |  | no reference yet | no reference yet | camera by stick (right stick 75% to the right 1 s) |
| A_camturn_100_dps | 148.969 |  | no reference yet | no reference yet | camera by stick (right stick 100% to the right 1 s) |
| A_camturn_share_25 | 0.085 |  | no reference yet | no reference yet | camera by stick (turn rate at 25% over full stick) |
| A_camturn_share_50 | 0.39 |  | no reference yet | no reference yet | camera by stick (turn rate at 50% over full stick) |
| A_camturn_share_75 | 0.695 |  | no reference yet | no reference yet | camera by stick (turn rate at 75% over full stick) |
| C1_jab_s | 0.033 | 0 to 0.1 s | estimate | inside | fists-jab |
| C2_jab_contact_s | 0.267 | 0.25 to 0.4 s | estimate | inside | fists-jab |
| C2_jab_recover_s | 0.317 | 0.2 to 0.4 s | estimate | inside | fists-jab |
| C3_jab_stop_s | 0.05 | 0.025 to 0.05 s | estimate | inside | fists-jab |
| C4_jab_react_s | 0.6 | 0.5 to 0.7 s | estimate | inside | fists-jab |
| C1_heavy_s | 0.017 | 0 to 0.1 s | estimate | inside | fists-heavy |
| C2_heavy_contact_s | 0.683 | 0.63 to 0.85 s | estimate | inside | fists-heavy |
| C2_heavy_recover_s | 0.483 | 0.35 to 0.5 s | estimate | inside | fists-heavy |
| C3_heavy_stop_s | 0.1 | 0.06 to 0.12 s | estimate | inside | fists-heavy |
| C4_heavy_react_s | 1.133 | 0.9 to 1.3 s | estimate | inside | fists-heavy |
| C10_cam_m | 4.274 | 3.5 to 5 m | estimate | inside | fists-heavy |
| C10_foe_in_frame | 1 | 0.95 to 1 share | estimate | inside | fists-heavy |
| C10_feet_in_frame | 1 | 0.9 to 1 share | estimate | inside | fists-heavy |
| M5_yaw63_s | 0.267 | 0.15 to 0.25 s | estimate | outside | cab-steer-keys |
| M5_centre_s | 0.567 | 0.4 to 0.9 s | estimate | inside | cab-steer-keys |
| M5_yaw63_stick_s | 0.2 |  | no reference yet | no reference yet | cab-steer-stick |
| M5_centre_stick_s | 0.267 |  | no reference yet | no reference yet | cab-steer-stick |
| M10_behind_m | 6.007 | 5.8 to 7.1 m | measured | inside | cab-camera |
| M10_height_m | 1.81 | 1.65 to 2 m | measured | inside | cab-camera (camera height over the yard (level at 0.01 m)) |
| M10_lag_s | 0.162 | 0.1 to 0.25 s | estimate | inside | cab-camera |
| M10_hfov0_deg | 62 | 75 to 83 deg | measured | outside | cab-camera |
| M10_hfov30_deg | 68.661 | 76 to 86 deg | estimate | outside | cab-camera |
| A_steer_25_dps | 8.293 |  | no reference yet | no reference yet | steer by stick (left stick 25% right 1 s, coasting at about 8.7 m/s) |
| A_steer_50_dps | 38.583 |  | no reference yet | no reference yet | steer by stick (left stick 50% right 1 s, coasting at about 8.4 m/s) |
| A_steer_75_dps | 54.726 |  | no reference yet | no reference yet | steer by stick (left stick 75% right 1 s, coasting at about 8.1 m/s) |
| A_steer_100_dps | 57.222 |  | no reference yet | no reference yet | steer by stick (left stick 100% right 1 s, coasting at about 8.0 m/s) |
| A_steer_share_25 | 0.145 |  | no reference yet | no reference yet | steer by stick (turn rate at 25% stick over full stick) |
| A_steer_share_50 | 0.674 |  | no reference yet | no reference yet | steer by stick (turn rate at 50% stick over full stick) |
| A_steer_share_75 | 0.956 |  | no reference yet | no reference yet | steer by stick (turn rate at 75% stick over full stick) |
| A_thr_25_mps | 0.073 |  | no reference yet | no reference yet | throttle by R2 (R2 pressed 25% of its travel 2 s from rest: speed reached) |
| A_thr_50_mps | 2.108 |  | no reference yet | no reference yet | throttle by R2 (R2 pressed 50% of its travel 2 s from rest: speed reached) |
| A_thr_75_mps | 4.82 |  | no reference yet | no reference yet | throttle by R2 (R2 pressed 75% of its travel 2 s from rest: speed reached) |
| A_thr_100_mps | 7.374 |  | no reference yet | no reference yet | throttle by R2 (R2 pressed 100% of its travel 2 s from rest: speed reached) |
| A_thr_share_25 | 0.01 | 0.1 to 0.4 share | estimate | outside | throttle by R2 (speed after 2 s at 25% R2 over full R2) |
| A_thr_share_50 | 0.286 | 0.35 to 0.65 share | estimate | outside | throttle by R2 (speed after 2 s at 50% R2 over full R2) |
| A_thr_share_75 | 0.654 | 0.6 to 0.9 share | estimate | inside | throttle by R2 (speed after 2 s at 75% R2 over full R2) |
| A_brk_25_mps2 | 1.437 |  | no reference yet | no reference yet | brake by L2 (L2 pressed 25% 1 s from about 12.2 m/s: speed lost a second) |
| A_brk_50_mps2 | 3.908 |  | no reference yet | no reference yet | brake by L2 (L2 pressed 50% 1 s from about 12.2 m/s: speed lost a second) |
| A_brk_75_mps2 | 6.045 |  | no reference yet | no reference yet | brake by L2 (L2 pressed 75% 1 s from about 12.2 m/s: speed lost a second) |
| A_brk_100_mps2 | 7.784 |  | no reference yet | no reference yet | brake by L2 (L2 pressed 100% 1 s from about 12.2 m/s: speed lost a second) |
| A_brk_share_25 | 0.185 | 0.1 to 0.4 share | estimate | inside | brake by L2 (braking at 25% L2 over full L2) |
| A_brk_share_50 | 0.502 | 0.35 to 0.65 share | estimate | inside | brake by L2 (braking at 50% L2 over full L2) |
| A_brk_share_75 | 0.777 | 0.6 to 0.9 share | estimate | inside | brake by L2 (braking at 75% L2 over full L2) |

Outside a measured band (faults): M10_hfov0_deg 62 against 75 to 83.

Outside an estimate (listed, not failed): W2_walk_stop_s 0.117 against 0.6 to 1.2; W6_cam_up_m 2.774 against 1.8 to 2.4; M5_yaw63_s 0.267 against 0.15 to 0.25; M10_hfov30_deg 68.661 against 76 to 86; A_thr_share_25 0.01 against 0.1 to 0.4; A_thr_share_50 0.286 against 0.35 to 0.65.

How each was played:

- walk: still 0.5 s, hold W 3 s, let go 1.5 s (302 steps recorded).
- run: still 0.5 s, hold Shift and W 4 s, let go of W 1.5 s (362 steps recorded).
- turn: hold Shift and W 1.5 s, then S instead of W (between the same two steps) 2.5 s (241 steps recorded).
- walk by stick: left stick forward at 25, 50, 75 and 100% of its travel, 2.5 s each (speed over the last 1.5 s) (600 steps recorded).
- camera by stick: right stick at 25, 50, 75 and 100% to the right, 1 s each (rate over the last two thirds) (240 steps recorded).
- fists-jab: test setup: a new week's street (Frank as it starts him, carrying what it gives him); one man of the crowd put 1.0 m in front of him, made to stand still, the fight set on at the striking rung; 1 s still, tap J, 2.5 s (212 steps recorded).
- fists-heavy: test setup: a new week's street (Frank as it starts him, carrying what it gives him); one man of the crowd put 1.0 m in front of him, made to stand still, the fight set on at the striking rung; 1 s still, tap U, 2.5 s (211 steps recorded).
- cab-steer-keys: test setup: Reset to the yard's start, the throttle held to about 9 m/s, then let go (coasting): 0.5 s straight, hold D 1 s, let go 1.5 s (speed at the turn 9.6 m/s) (181 steps recorded).
- cab-steer-stick: test setup: Reset to the yard's start, the throttle held to about 9 m/s, then let go (coasting): 0.5 s straight, left stick full right 1 s, let go 1.5 s (speed at the turn 9.6 m/s) (181 steps recorded).
- cab-camera: Reset to the yard's start, still 2 s, then W held straight up the yard (80 m) and braked at its end; at speed means 12.1 to 16.8 m/s (148 steps there) (616 steps recorded).
- steer by stick: Reset, R2 held to about 8 m/s, let go, then the left stick right at 25, 50, 75 and 100% for 1 s (rate over its last two thirds) (240 steps recorded).
- throttle by R2: Reset, then R2 at 25, 50, 75 and 100% of its travel for 2 s from rest (the speed reached) (480 steps recorded).
- brake by L2: Reset, R2 full to about 12 m/s, let go, then L2 at 25, 50, 75 and 100% for 1 s (speed lost) (480 steps recorded).

## The camera, measured

- in the cab at rest (list line 9), pad: turned 282 degrees (expected 298).
- in the cab while driving (list line 10), pad: turned 559 degrees (expected 596).
- in the cab while driving (list line 11), mouse: turned 51 degrees (expected any clear turn).
- on foot (list line 12), pad: turned 439 degrees (expected 450).
- on flat ground, on foot beside the cab, pad: turned 145 degrees (expected 223).
- in the cab at rest, pad: turned 272 degrees (expected 298).
- in the cab while driving, pad: turned 422 degrees (expected 450).
- in the cab, right stick up then down, pad: camera heights 1.81, 0.51, 3.67 m.
- in the cab at rest, mouse: turned 50 degrees (expected any clear turn).
- in the cab while driving, mouse: turned 46 degrees (expected any clear turn).
- on flat ground, on foot beside the cab, pad: turned 211 degrees (expected 223).

## Speed (measured here on a software renderer: shown, not judged)

- drive-owner-list: logic step median 0 ms, worst 3.4 ms (0 over 50 ms); drawn frame median 6.7 ms, 99th 4787.4 ms, worst 6308.2 ms.
- drive-basics-pad: logic step median 0.1 ms, worst 2.4 ms (0 over 50 ms); drawn frame median 6.8 ms, 99th 5814.5 ms, worst 5814.5 ms.
- drive-basics-keys: logic step median 0.1 ms, worst 2.4 ms (0 over 50 ms); drawn frame median 8.3 ms, 99th 6376.6 ms, worst 6376.6 ms.
- drive-camera: logic step median 0.1 ms, worst 4 ms (0 over 50 ms); drawn frame median 10.2 ms, 99th 6561.2 ms, worst 6561.2 ms.
- drive-out-and-in: logic step median 0.4 ms, worst 3 ms (0 over 50 ms); drawn frame median 7.5 ms, 99th 6517.5 ms, worst 6517.5 ms.
- drive-pause-save-mash: logic step median 0.1 ms, worst 3.3 ms (0 over 50 ms); drawn frame median 9.7 ms, 99th 6736.7 ms, worst 6736.7 ms.
- drive-edges: logic step median 0.2 ms, worst 4.5 ms (0 over 50 ms); drawn frame median 9.4 ms, 99th 453.5 ms, worst 6924.8 ms.
- feel-foot: logic step median 0 ms, worst 5.2 ms (0 over 50 ms); drawn frame median 8.8 ms, 99th 8267.3 ms, worst 8267.3 ms.
- feel-foot-analog: logic step median 0 ms, worst 3.9 ms (0 over 50 ms); drawn frame median 10.2 ms, 99th 8614.3 ms, worst 8614.3 ms.
- feel-fists: logic step median 0.1 ms, worst 4.1 ms (0 over 50 ms); drawn frame median 13 ms, 99th 8951.9 ms, worst 8951.9 ms.
- feel-cab: logic step median 0.2 ms, worst 3.6 ms (0 over 50 ms); drawn frame median 8.6 ms, 99th 7452.1 ms, worst 7452.1 ms.
- feel-cab-analog: logic step median 0.2 ms, worst 3.2 ms (0 over 50 ms); drawn frame median 8.6 ms, 99th 7082.3 ms, worst 8198.8 ms.

## What was played

- drive-owner-list (pad): 57 s of game time, 381 trips; notes: list line 18: no such view "scene-light".
- drive-basics-pad (pad): 16 s of game time, 103 trips.
- drive-basics-keys (keyboard): 14 s of game time, 74 trips.
- drive-camera (pad): 12 s of game time, 80 trips.
- drive-out-and-in (pad): 48 s of game time, 253 trips.
- drive-pause-save-mash (pad): 25 s of game time, 288 trips.
- drive-edges (pad): 326 s of game time, 2135 trips; notes: could not reach the run-up to the yard's west edge (best 35 m away from a way point); could not reach the run-up to a slope of 7 in 100 (the land) (best 24 m away from a way point); could not reach the run-up to a slope of 7 in 100 (the land) (best 25 m away from a way point); could not reach the run-up to the kerb of The Quay (best 24 m away from a way point); could not reach the run-up to the kerb of The Quay (best 13 m away from a way point); could not reach the run-up to the kerb of Quay Street (best 46 m away from a way point); could not reach the run-up to the kerb of Quay Street (best 50 m away from a way point); could not reach the run-up to the wall of the landing shelter (best 21 m away from a way point); could not reach the run-up to the wall of the landing shelter (best 33 m away from a way point); could not reach the run-up to the sea quay (west) (best 13 m away from a way point); could not reach the run-up to the sea quay (west) (best 24 m away from a way point); could not reach the run-up to a lamp post (lamp_quay_road_1) (best 22 m away from a way point); could not reach the run-up to a lamp post (lamp_quay_road_1) (best 23 m away from a way point); could not reach the run-up to a lamp post (lamp_quay_road_2) (best 32 m away from a way point); could not reach the run-up to a lamp post (lamp_quay_road_2) (best 32 m away from a way point).
- feel-foot (keyboard): 24 s of game time, 129 trips.
- feel-foot-analog (pad): 26 s of game time, 149 trips.
- feel-fists (keyboard): 29 s of game time, 0 trips.
- feel-cab (keyboard): 28 s of game time, 146 trips.
- feel-cab-analog (pad): 60 s of game time, 354 trips.

Edges driven at (from the map data and the drawn ground): the yard's north edge [yard edge]; the yard's south edge [yard edge]; the yard's west edge [yard edge]; the yard's east edge [yard edge]; a slope of 4 in 100 (floor) [slope]; a slope of 3 in 100 (the land) [slope]; a slope of 7 in 100 (the land) [slope]; ground 0.49 m above the yard (the land) [rise]; ground 0.44 m above the yard (the land) [rise]; the kerb of The Quay [kerb]; the kerb of Quay Street [kerb]; the wall of the snooker hall [building]; the wall of the landing shelter [building]; the sea quay (west) [water edge]; a lamp post (lamp_quay_road_1) [thing]; a lamp post (lamp_quay_road_2) [thing].

Model layer: off.

Model cost for a run this long (estimate): 225 keyframes screened about US$2.79, up to 25 candidates judged about US$1.18, the verdict about US$0.04, free play about US$0.71 a minute; about US$6.14 in all with three minutes of free play (the layer stops itself at its budget).
