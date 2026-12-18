# The Driving yard: NOT YET

Build 1ce4410b2a41, seed 1990, 2026-12-17 17:55 UTC. 12 checklist scripts played through the game's test door; 44916 logic steps (12.5 minutes of game time).

Why not yet: 14 machine-check faults. Each is below with one picture, where, how often, and how to replay it.

The model judge did not run (--no-model): how the game looks (placeholder parts, ugly or confusing pictures) is not judged in this report. The pictures it would judge are listed under "Left to the judge".

## Faults found by the machine checks

### F01. The cab sinks into the ground

a wheel of the cab is 0.18 m under the drawn ground (the land).

![F01](pictures/P08-cab-under-ground.jpg)

- Where: 4 places; the worst around x 86, y 57 on the map (x east, y north, metres)
- Every place: around x 86, y 57 (17 steps, 1.85 m; on flat ground: on foot beside the cab; replay replays/P08-cab-under-ground.json); around x 82, y 39 (10 steps, 1.24 m; a slope of 3 in 100 (the land) (slope), at low speed from 45 degrees; replay replays/P19-cab-under-ground.json); around x 126, y 55 (14 steps, 0.18 m; the kerb of Quay Street (kerb), head-on at full throttle; replay replays/P24-cab-under-ground.json); around x 74, y 29 (6 steps, 0.16 m; ground 0.45 m above the yard (setts 68): backing away; replay replays/P20-cab-under-ground.json).
- How often: 47 times in 2 scripts (drive-owner-list, drive-edges), first at logic step 1393; worst 1.85 m.
- What the player was doing: on flat ground: on foot beside the cab.
- Replay: `node production/lane/playtest/playtest.mjs --replay replays/P08-cab-under-ground.json --dist DIST` (from the run folder; it plays the same presses at the same steps and stops here).

### F02. The cab floats above the ground

all four wheels of the cab are over 0.6 m above the drawn ground.

![F02](pictures/P28-cab-floating.jpg)

- Where: around x 127, y 52 on the map (x east, y north, metres)
- How often: 4 times in 1 script (drive-edges), first at logic step 19442.
- What the player was doing: the kerb of Quay Street (kerb), head-on at full throttle.
- Replay: `node production/lane/playtest/playtest.mjs --replay replays/P28-cab-floating.json --dist DIST` (from the run folder; it plays the same presses at the same steps and stops here).

### F03. The cab goes inside a wall or building

part of the cab stands inside the building the chandlery.

![F03](pictures/P25-cab-in-solid.jpg)

- Where: around x 127, y 50 on the map (x east, y north, metres)
- How often: 77 times in 1 script (drive-edges), first at logic step 19399.
- What the player was doing: the kerb of Quay Street (kerb), head-on at full throttle.
- Replay: `node production/lane/playtest/playtest.mjs --replay replays/P25-cab-in-solid.json --dist DIST` (from the run folder; it plays the same presses at the same steps and stops here).

### F04. A sudden jump up or down

the cab's drawn height jumped -3.06 m between two frames.

![F04](pictures/P30-height-jump.jpg)

- Where: 11 places; the worst on the screen
- Every place: on the screen (3 steps; the kerb of Quay Street (kerb), at low speed from 45 degrees; replay replays/P30-height-jump.json); on the screen (2 steps; the yard's east edge (yard edge), head-on at full throttle; replay replays/P16-height-jump.json); on the screen (2 steps; the yard's east edge (yard edge), at low speed from 45 degrees; replay replays/P17-height-jump.json); on the screen (2 steps; ground 0.42 m above the yard (the land) (rise), head-on at full throttle; replay replays/P21-height-jump.json); on the screen (2 steps; the kerb of Quay Street (kerb), head-on at full throttle; replay replays/P23-height-jump.json); on the screen (1 steps; list line 12: the right stick turns the camera all the way round on foot; replay replays/P05-height-jump.json); on the screen (1 steps; the yard's north edge (yard edge), at low speed from 45 degrees; replay replays/P15-height-jump.json); on the screen (1 steps; the yard's east edge: backing away; replay replays/P18-height-jump.json); on the screen (1 steps; ground 0.42 m above the yard (the land) (rise), at low speed from 45 degrees; replay replays/P22-height-jump.json); on the screen (1 steps; the kerb of Quay Street: backing away; replay replays/P29-height-jump.json); on the screen (1 steps; the wall of the snooker hall (building), head-on at full throttle; replay replays/P31-height-jump.json).
- How often: 17 times in 2 scripts (drive-edges, drive-owner-list), first at logic step 19750.
- What the player was doing: the kerb of Quay Street (kerb), at low speed from 45 degrees.
- Replay: `node production/lane/playtest/playtest.mjs --replay replays/P30-height-jump.json --dist DIST` (from the run folder; it plays the same presses at the same steps and stops here).

### F05. The camera jumps

the camera jumped 1.8 m in one step while Frank hardly moved.

![F05](pictures/P11-camera-jump.jpg)

- Where: 2 places; the worst around x 27, y 28 on the map (x east, y north, metres)
- Every place: around x 27, y 28 (4 steps; get out against the wall of the snooker hall; replay replays/P11-camera-jump.json); around x 127, y 52 (2 steps; the kerb of Quay Street (kerb), head-on at full throttle; replay replays/P26-camera-jump.json).
- How often: 6 times in 2 scripts (drive-out-and-in, drive-edges), first at logic step 2679.
- What the player was doing: get out against the wall of the snooker hall.
- Replay: `node production/lane/playtest/playtest.mjs --replay replays/P11-camera-jump.json --dist DIST` (from the run folder; it plays the same presses at the same steps and stops here).

### F06. The screen names the wrong buttons

on the pad, the screen says "Driving yard - Reset [F4] / pad RB" (a keyboard key or an Xbox button, not the DualSense's).

![F06](pictures/P02-prompt-wrong-buttons.jpg)

- Where: on the screen, in 5 different texts
- Also the owner's list: line 8: Xbox trigger and bumper names; the DualSense says R2, L2, R1, L1.
- Every text: "Driving yard - Reset [F4] / pad RB" (1997 times; replay replays/P02-prompt-wrong-buttons.json); "A Get out" (587 times; replay replays/P04-prompt-wrong-buttons.json); "A Get in car two, by the driver's door" (63 times; replay replays/P06-prompt-wrong-buttons.json); "Six drills in the driving study's car on the yard's hardstanding. Each fixes a repeatable start: Reset (F4, or pad RB) p" (28 times; replay replays/P12-prompt-wrong-buttons.json); "E Get out" (22 times; replay replays/P01-prompt-wrong-buttons.json).
- How often: 2697 times in 11 scripts (drive-owner-list, drive-basics-pad, drive-basics-keys, drive-camera, drive-out-and-in, drive-pause-save-mash, drive-edges, feel-foot, feel-foot-analog, feel-cab, feel-cab-analog), first at logic step 35.
- What the player was doing: list line 9: 17 Dec: the right stick did not move the camera in the cab.
- Replay: `node production/lane/playtest/playtest.mjs --replay replays/P02-prompt-wrong-buttons.json --dist DIST` (from the run folder; it plays the same presses at the same steps and stops here).

### F07. Words on screen lie over each other

words lie over other words: "AGet out" and "Driving yardSix drills in the driving st".

![F07](pictures/P13-words-overlap.jpg)

- Where: on the screen; the words "AGet out | Driving yardSix drills in the driving study's car on the yar"
- How often: 28 times in 1 script (drive-pause-save-mash), first at logic step 1103.
- What the player was doing: hold everything at once.
- Replay: `node production/lane/playtest/playtest.mjs --replay replays/P13-words-overlap.json --dist DIST` (from the run folder; it plays the same presses at the same steps and stops here).

### F08. The picture is too dark to see what to do

the picture stayed too dark to play for three drawn frames: 26% near black, mean brightness 25 of 255.

![F08](pictures/P09-too-dark.jpg)

- Where: on the screen
- How often: 4 times in 1 script (drive-owner-list), first at logic step 1519.
- What the player was doing: list line 14: getting out on a slope.
- Replay: `node production/lane/playtest/playtest.mjs --replay replays/P09-too-dark.json --dist DIST` (from the run folder; it plays the same presses at the same steps and stops here).

### F09. The picture is too dark to see what to do

the picture stayed too dark to play for three drawn frames: 23% near black, mean brightness 33 of 255.

![F09](pictures/P07-too-dark.jpg)

- Where: on the screen
- How often: 1 time in 1 script (drive-owner-list), first at logic step 890.
- What the player was doing: list line 12: the right stick turns the camera all the way round on foot.
- Replay: `node production/lane/playtest/playtest.mjs --replay replays/P07-too-dark.json --dist DIST` (from the run folder; it plays the same presses at the same steps and stops here).

### F10. The picture is too dark to see what to do

the picture stayed too dark to play for three drawn frames: 33% near black, mean brightness 38 of 255.

![F10](pictures/P27-too-dark.jpg)

- Where: on the screen
- How often: 1 time in 1 script (drive-edges), first at logic step 19438.
- What the player was doing: the kerb of Quay Street (kerb), head-on at full throttle.
- Replay: `node production/lane/playtest/playtest.mjs --replay replays/P27-too-dark.json --dist DIST` (from the run folder; it plays the same presses at the same steps and stops here).

### F11. Frank cannot get back into the cab

on a slope: on the keyboard, Frank could not get back into the cab (prompt: none).

![F11](pictures/P10-cannot-get-in.jpg)

- Where: around x 84, y 69 on the map (x east, y north, metres)
- How often: 1 time in 1 script (drive-owner-list), first at logic step 3494.
- What the player was doing: on a slope: on foot beside the cab.
- Replay: `node production/lane/playtest/playtest.mjs --replay replays/P10-cannot-get-in.json --dist DIST` (from the run folder; it plays the same presses at the same steps and stops here).

### F12. A feel number is outside the band measured from the reference games

W8_hfov_walk_deg measured 86.776 deg, outside the band 75 to 82 measured from the reference games (GTA V and RDR2 on-foot camera, field of view across the frame; 5 frames by the two vanishing points (readings R11 to R15)).

- Where: the feel table, walk
- How often: 1 time in 1 script (feel-foot), first at logic step 0.
- What the player was doing: walk.

### F13. A feel number is outside the band measured from the reference games

M10_behind_m measured 5.507 m, outside the band 5.8 to 7.1 measured from the reference games (GTA V chase camera, camera behind the car's centre, from the car's width on screen (Bravado Buffalo, about 1.905 m wide); 5 frames (readings R6 to R10)).

- Where: the feel table, cab-camera
- How often: 1 time in 1 script (feel-cab), first at logic step 0.
- What the player was doing: cab-camera.

### F14. A feel number is outside the band measured from the reference games

M10_hfov0_deg measured 62 deg, outside the band 75 to 83 measured from the reference games (GTA V chase camera, field of view across the frame at low speed in town; 5 frames by the two vanishing points (FEEL-REFS-2026-12-17.md, readings R1 to R5)).

- Where: the feel table, cab-camera
- How often: 1 time in 1 script (feel-cab), first at logic step 0.
- What the player was doing: cab-camera.

## Left to the judge

These checks from the owner's list need eyes; with --no-model their pictures are kept for the judge and for him:

- 17 Dec: a black slab under the cab's rear bumper (list line 15): "Is anything dark or slab-like hanging under the rear bumper, down to the ground? Describe what is under the rear bumper." ![look](keyframes/drive-owner-list-022.jpg)
- 17 Dec: grey placeholder boxes on the back seat (list line 16): "Look through the side windows at the seats. Is anything on or by the back seat a plain grey box or a placeholder rather than a real seat, cushion or object?" ![look](keyframes/drive-owner-list-023.jpg)
- the cab as a player walks round it (list line 17): "Look at the whole cab from the side. Is anything broken, floating, sunk, missing, or obviously a placeholder?" ![look](keyframes/drive-owner-list-024.jpg)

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
| W8_hfov_walk_deg | 86.776 | 75 to 82 deg | measured | outside | walk |
| W4_run_mps | 5.5 |  | no reference yet | no reference yet | run |
| W1_run_s | 0.133 |  | no reference yet | no reference yet | run |
| W2_run_stop_s | 0.133 |  | no reference yet | no reference yet | run |
| W7_cam_follow_tau_run_s | 0.103 |  | no reference yet | no reference yet | run |
| W8_hfov_run_deg | 86.776 |  | no reference yet | no reference yet | run |
| W3_turn180_s | 0.233 |  | no reference yet | no reference yet | turn |
| W3_face180_s | 0.3 |  | no reference yet | no reference yet | turn |
| A_walk_25_mps | 0 |  | no reference yet | no reference yet | walk by stick (left stick pushed 25% forward 2.5 s) |
| A_walk_50_mps | 0.9 |  | no reference yet | no reference yet | walk by stick (left stick pushed 50% forward 2.5 s) |
| A_walk_75_mps | 1.112 |  | no reference yet | no reference yet | walk by stick (left stick pushed 75% forward 2.5 s) |
| A_walk_100_mps | 1.6 |  | no reference yet | no reference yet | walk by stick (left stick pushed 100% forward 2.5 s) |
| A_walk_share_25 | 0 |  | no reference yet | no reference yet | walk by stick (speed at 25% stick over speed at full stick) |
| A_walk_share_50 | 0.563 |  | no reference yet | no reference yet | walk by stick (speed at 50% stick over speed at full stick) |
| A_walk_share_75 | 0.695 |  | no reference yet | no reference yet | walk by stick (speed at 75% stick over speed at full stick) |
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
| M10_behind_m | 5.507 | 5.8 to 7.1 m | measured | outside | cab-camera |
| M10_height_m | 1.81 | 1.65 to 2 m | measured | inside | cab-camera (camera height over the yard (level at 0.01 m)) |
| M10_lag_s | 0.162 | 0.1 to 0.25 s | estimate | inside | cab-camera |
| M10_hfov0_deg | 62 | 75 to 83 deg | measured | outside | cab-camera |
| M10_hfov30_deg | 68.486 | 76 to 86 deg | estimate | outside | cab-camera |
| A_steer_25_dps | 8.408 |  | no reference yet | no reference yet | steer by stick (left stick 25% right 1 s, coasting at about 8.4 m/s) |
| A_steer_50_dps | 39.255 |  | no reference yet | no reference yet | steer by stick (left stick 50% right 1 s, coasting at about 8.1 m/s) |
| A_steer_75_dps | 56.24 |  | no reference yet | no reference yet | steer by stick (left stick 75% right 1 s, coasting at about 7.7 m/s) |
| A_steer_100_dps | 59.927 |  | no reference yet | no reference yet | steer by stick (left stick 100% right 1 s, coasting at about 7.6 m/s) |
| A_steer_share_25 | 0.14 |  | no reference yet | no reference yet | steer by stick (turn rate at 25% stick over full stick) |
| A_steer_share_50 | 0.655 |  | no reference yet | no reference yet | steer by stick (turn rate at 50% stick over full stick) |
| A_steer_share_75 | 0.938 |  | no reference yet | no reference yet | steer by stick (turn rate at 75% stick over full stick) |
| A_thr_25_mps | 6.996 |  | no reference yet | no reference yet | throttle by R2 (R2 pressed 25% of its travel 2 s from rest: speed reached) |
| A_thr_50_mps | 6.996 |  | no reference yet | no reference yet | throttle by R2 (R2 pressed 50% of its travel 2 s from rest: speed reached) |
| A_thr_75_mps | 7.061 |  | no reference yet | no reference yet | throttle by R2 (R2 pressed 75% of its travel 2 s from rest: speed reached) |
| A_thr_100_mps | 7.061 |  | no reference yet | no reference yet | throttle by R2 (R2 pressed 100% of its travel 2 s from rest: speed reached) |
| A_thr_share_25 | 0.991 | 0.1 to 0.4 share | estimate | outside | throttle by R2 (speed after 2 s at 25% R2 over full R2) |
| A_thr_share_50 | 0.991 | 0.35 to 0.65 share | estimate | outside | throttle by R2 (speed after 2 s at 50% R2 over full R2) |
| A_thr_share_75 | 1 | 0.6 to 0.9 share | estimate | outside | throttle by R2 (speed after 2 s at 75% R2 over full R2) |
| A_brk_25_mps2 | 6.619 |  | no reference yet | no reference yet | brake by L2 (L2 pressed 25% 1 s from about 12.2 m/s: speed lost a second) |
| A_brk_50_mps2 | 6.619 |  | no reference yet | no reference yet | brake by L2 (L2 pressed 50% 1 s from about 12.2 m/s: speed lost a second) |
| A_brk_75_mps2 | 6.619 |  | no reference yet | no reference yet | brake by L2 (L2 pressed 75% 1 s from about 12.2 m/s: speed lost a second) |
| A_brk_100_mps2 | 6.619 |  | no reference yet | no reference yet | brake by L2 (L2 pressed 100% 1 s from about 12.2 m/s: speed lost a second) |
| A_brk_share_25 | 1 | 0.1 to 0.4 share | estimate | outside | brake by L2 (braking at 25% L2 over full L2) |
| A_brk_share_50 | 1 | 0.35 to 0.65 share | estimate | outside | brake by L2 (braking at 50% L2 over full L2) |
| A_brk_share_75 | 1 | 0.6 to 0.9 share | estimate | outside | brake by L2 (braking at 75% L2 over full L2) |

Outside a measured band (faults): W8_hfov_walk_deg 86.776 against 75 to 82; M10_behind_m 5.507 against 5.8 to 7.1; M10_hfov0_deg 62 against 75 to 83.

Outside an estimate (listed, not failed): W2_walk_stop_s 0.117 against 0.6 to 1.2; W6_cam_up_m 2.774 against 1.8 to 2.4; M5_yaw63_s 0.267 against 0.15 to 0.25; M10_hfov30_deg 68.486 against 76 to 86; A_thr_share_25 0.991 against 0.1 to 0.4; A_thr_share_50 0.991 against 0.35 to 0.65; A_thr_share_75 1 against 0.6 to 0.9; A_brk_share_25 1 against 0.1 to 0.4; A_brk_share_50 1 against 0.35 to 0.65; A_brk_share_75 1 against 0.6 to 0.9.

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
- in the cab while driving (list line 10), pad: turned 558 degrees (expected 596).
- in the cab while driving (list line 11), mouse: turned 37 degrees (expected any clear turn).
- on foot (list line 12), pad: turned 442 degrees (expected 450).
- on flat ground, on foot beside the cab, pad: turned 189 degrees (expected 223).
- in the cab at rest, pad: turned 272 degrees (expected 298).
- in the cab while driving, pad: turned 421 degrees (expected 450).
- in the cab, right stick up then down, pad: camera heights 1.81, 0.59, 3.52 m.
- in the cab at rest, mouse: turned 47 degrees (expected any clear turn).
- in the cab while driving, mouse: turned 50 degrees (expected any clear turn).
- on flat ground, on foot beside the cab, pad: turned 211 degrees (expected 223).

## Speed (measured here on a software renderer: shown, not judged)

- drive-owner-list: logic step median 0.1 ms, worst 10.7 ms (0 over 50 ms); drawn frame median 5.3 ms, 99th 11213.2 ms, worst 13336.7 ms.
- drive-basics-pad: logic step median 0.2 ms, worst 4.1 ms (0 over 50 ms); drawn frame median 5.9 ms, 99th 18869.3 ms, worst 18869.3 ms.
- drive-basics-keys: logic step median 0.2 ms, worst 4.2 ms (0 over 50 ms); drawn frame median 5.6 ms, 99th 18734.5 ms, worst 18734.5 ms.
- drive-camera: logic step median 0.3 ms, worst 4.5 ms (0 over 50 ms); drawn frame median 9.6 ms, 99th 26382.2 ms, worst 26382.2 ms.
- drive-out-and-in: logic step median 0.5 ms, worst 3.9 ms (0 over 50 ms); drawn frame median 6.3 ms, 99th 16445.3 ms, worst 17458.9 ms.
- drive-pause-save-mash: logic step median 0.2 ms, worst 4.3 ms (0 over 50 ms); drawn frame median 7.5 ms, 99th 26347.7 ms, worst 26347.7 ms.
- drive-edges: logic step median 0.4 ms, worst 4.4 ms (0 over 50 ms); drawn frame median 5.8 ms, 99th 1538.6 ms, worst 28486.4 ms.
- feel-foot: logic step median 0.1 ms, worst 3.9 ms (0 over 50 ms); drawn frame median 4.6 ms, 99th 19496.5 ms, worst 19496.5 ms.
- feel-foot-analog: logic step median 0.1 ms, worst 3.1 ms (0 over 50 ms); drawn frame median 5.5 ms, 99th 15802.5 ms, worst 15802.5 ms.
- feel-fists: logic step median 0.1 ms, worst 5.5 ms (0 over 50 ms); drawn frame median 6.7 ms, 99th 15261.4 ms, worst 15261.4 ms.
- feel-cab: logic step median 0.3 ms, worst 3.7 ms (0 over 50 ms); drawn frame median 5.1 ms, 99th 13587 ms, worst 13587 ms.
- feel-cab-analog: logic step median 0.3 ms, worst 3.2 ms (0 over 50 ms); drawn frame median 4 ms, 99th 8807 ms, worst 10698.2 ms.

## What was played

- drive-owner-list (pad): 59 s of game time, 415 trips; notes: list line 18: no such view "scene-light".
- drive-basics-pad (pad): 15 s of game time, 98 trips.
- drive-basics-keys (keyboard): 14 s of game time, 78 trips.
- drive-camera (pad): 12 s of game time, 76 trips.
- drive-out-and-in (pad): 47 s of game time, 273 trips.
- drive-pause-save-mash (pad): 25 s of game time, 286 trips.
- drive-edges (pad): 410 s of game time, 2905 trips; notes: could not reach the run-up to the yard's west edge (best 35 m away from a way point); could not reach the run-up to a slope of 7 in 100 (flags 3) (best 24 m away from a way point); could not reach the run-up to a slope of 7 in 100 (flags 3) (best 14 m away from a way point); could not reach the run-up to a slope of 6 in 100 (flags 8) (best 32 m away from a way point); could not reach the run-up to a slope of 6 in 100 (flags 8) (best 21 m away from a way point); could not reach the run-up to the kerb of The Quay (best 24 m away from a way point); could not reach the run-up to the kerb of The Quay (best 13 m away from a way point); could not reach the run-up to the wall of the landing shelter (best 22 m away from a way point); could not reach the run-up to the wall of the landing shelter (best 22 m away from a way point); could not reach the run-up to the sea quay (west) (best 13 m away from a way point); could not reach the run-up to the sea quay (west) (best 24 m away from a way point); could not reach the run-up to a lamp post (lamp_quay_road_1) (best 23 m away from a way point); could not reach the run-up to a lamp post (lamp_quay_road_1) (best 33 m away from a way point); could not reach the run-up to a lamp post (lamp_quay_road_2) (best 32 m away from a way point); could not reach the run-up to a lamp post (lamp_quay_road_2) (best 32 m away from a way point).
- feel-foot (keyboard): 24 s of game time, 125 trips.
- feel-foot-analog (pad): 26 s of game time, 159 trips.
- feel-fists (keyboard): 29 s of game time, 0 trips.
- feel-cab (keyboard): 28 s of game time, 146 trips.
- feel-cab-analog (pad): 60 s of game time, 347 trips.

Edges driven at (from the map data and the drawn ground): the yard's north edge [yard edge]; the yard's south edge [yard edge]; the yard's west edge [yard edge]; the yard's east edge [yard edge]; a slope of 7 in 100 (flags 3) [slope]; a slope of 6 in 100 (flags 8) [slope]; a slope of 3 in 100 (the land) [slope]; ground 0.45 m above the yard (setts 68) [rise]; ground 0.42 m above the yard (the land) [rise]; the kerb of The Quay [kerb]; the kerb of Quay Street [kerb]; the wall of the snooker hall [building]; the wall of the landing shelter [building]; the sea quay (west) [water edge]; a lamp post (lamp_quay_road_1) [thing]; a lamp post (lamp_quay_road_2) [thing].

Model layer: off.

Model cost for a run this long (estimate): 253 keyframes screened about US$3.13, up to 25 candidates judged about US$1.18, the verdict about US$0.04, free play about US$0.71 a minute; about US$6.48 in all with three minutes of free play (the layer stops itself at its budget).
