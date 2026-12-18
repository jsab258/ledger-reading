# The Driving yard's six drills (B3): NOT YET

Build 24bbd48651a1, seed 1990, 2026-12-18 13:39 UTC. 13 checklist scripts played through the game's test door; 13691 logic steps (3.8 minutes of game time).

Why not yet: 2 machine-check faults. Each is below with one picture, where, how often, and how to replay it.

The model judge did not run (--no-model): how the game looks (placeholder parts, ugly or confusing pictures) is not judged in this report. The pictures it would judge are listed under "Left to the judge".

## Faults found by the machine checks

### F01. The screen names the wrong buttons

on the pad, the screen says "Driving yard - Reset [F4] / pad RB" (a keyboard key or an Xbox button, not the DualSense's).

![F01](pictures/P33-prompt-wrong-buttons.jpg)

- Where: on the screen, in 20 different texts
- Also the owner's list: line 8: Xbox trigger and bumper names; the DualSense says R2, L2, R1, L1.
- Every text: "Driving yard - Reset [F4] / pad RB" (359 times; replay replays/P33-prompt-wrong-buttons.json); "A Get out" (162 times; replay replays/P04-prompt-wrong-buttons.json); "E Get out" (47 times; replay replays/P01-prompt-wrong-buttons.json); "A Get in car two, by the driver's door" (43 times; replay replays/P24-prompt-wrong-buttons.json); "Corners: Accelerate: hold W - Reset [F4] / pad RB" (28 times; replay replays/P02-prompt-wrong-buttons.json); "Corners: Turn right: hold W and D - Reset [F4] / pad RB" (24 times; replay replays/P05-prompt-wrong-buttons.json); "Wet and dry: Damp road: drive on (hold W) - Reset [F4] / pad RB" (21 times; replay replays/P13-prompt-wrong-buttons.json); "Chase: Drive off, the police car behind: hold W - Reset [F4] / pad RB" (21 times; replay replays/P17-prompt-wrong-buttons.json); "Quay edge: Drive toward the quay edge: hold W - Reset [F4] / pad RB" (20 times; replay replays/P29-prompt-wrong-buttons.json); "Fare stop: Get in: press E at the door - Reset [F4] / pad RB" (19 times; replay replays/P22-prompt-wrong-buttons.json); "Handbrake: Accelerate: hold W - Reset [F4] / pad RB" (18 times; replay replays/P09-prompt-wrong-buttons.json); "Fare stop: Drive off: hold W - Reset [F4] / pad RB" (12 times; replay replays/P25-prompt-wrong-buttons.json); "Fare stop: Stop, then get out: hold S, then press F - Reset [F4] / pad RB" (11 times; replay replays/P27-prompt-wrong-buttons.json); "Wet and dry: Wet road: drive on (hold W) - Reset [F4] / pad RB" (10 times; replay replays/P15-prompt-wrong-buttons.json); "Chase: Keep ahead: hold W - Reset [F4] / pad RB" (10 times; replay replays/P19-prompt-wrong-buttons.json); "Corners: Turn left: hold W and A - Reset [F4] / pad RB" (9 times; replay replays/P07-prompt-wrong-buttons.json); "Quay edge: Brake before the water: hold S - Reset [F4] / pad RB" (8 times; replay replays/P31-prompt-wrong-buttons.json); "Handbrake: Handbrake turn: hold Space and D - Reset [F4] / pad RB" (7 times; replay replays/P11-prompt-wrong-buttons.json); "E Get in car two, by the driver's door" (6 times; replay replays/P21-prompt-wrong-buttons.json); "A Get in the parked car" (6 times; replay replays/P35-prompt-wrong-buttons.json).
- How often: 841 times in 12 scripts (b3-take-a-parked-car, feel-foot, feel-foot-analog, feel-cab, feel-cab-analog, b3-corners, b3-handbrake, b3-wet-and-dry, b3-chase, b3-fare-stop, b3-quay-edge, b3-engine-heard), first at logic step 35.
- What the player was doing: the yard: out of the cab.
- Replay: `node production/lane/playtest/playtest.mjs --replay replays/P33-prompt-wrong-buttons.json --dist DIST` (from the run folder; it plays the same presses at the same steps and stops here).

### F02. A feel number is outside the band measured from the reference games

M10_hfov0_deg measured 62 deg, outside the band 75 to 83 measured from the reference games (GTA V chase camera, field of view across the frame at low speed in town; 5 frames by the two vanishing points (FEEL-REFS-2026-12-17.md, readings R1 to R5)).

- Where: the feel table, cab-camera
- How often: 1 time in 1 script (feel-cab), first at logic step 0.
- What the player was doing: cab-camera.

## Feel in numbers

Measured from the game's own logic steps (60 a second) through the test door: speeds from positions step to step, the camera from where it is drawn. The measures are feel_numbers.py's. Each band says how it stands: measured (our own reading of the reference games' footage; outside it is a fault), estimate (the driving and melee sheets' bands and the brief's; outside it is listed, not failed) or no reference yet.

| Number | Value | Band | Standing | Verdict | Drill |
|---|---|---|---|---|---|
| SND_engine_rise_first_gear_share | 5.81 |  | no reference yet | no reference yet | engine heard (the engine note's climb in first gear on R2 held, over its start) |
| SND_gear_change_drop_share | 0.021 | 0.15 to 0.25 share | estimate | outside | engine heard (the engine note's drop at a gear change, the middle of the changes) |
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

Outside an estimate (listed, not failed): SND_gear_change_drop_share 0.021 against 0.15 to 0.25; W2_walk_stop_s 0.117 against 0.6 to 1.2; W6_cam_up_m 2.774 against 1.8 to 2.4; M5_yaw63_s 0.267 against 0.15 to 0.25; M10_hfov30_deg 68.661 against 76 to 86; A_thr_share_25 0.01 against 0.1 to 0.4; A_thr_share_50 0.286 against 0.35 to 0.65.

How each was played:

- engine heard: Corners' start, R2 held from rest up the yard, braked at its end; the note the game sets on car_engine read each logic step, the gear changes from the drive log (513 steps recorded).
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

## The engine, heard

R2 held from rest: 3 gear changes; the note climbed 581% in first gear; silent on 0 of 393 steps; at each change: into 2, dip heard, note down 2%; into 3, dip heard, note down 1%; into 2, dip heard, note down 4%. Read from what the game sends its mix (the frequency it sets on car_engine, each car_gear_dip it starts), each logic step.

## The camera, measured


## Speed (measured here on a software renderer: shown, not judged)

- b3-corners: logic step median 0.2 ms, worst 3.8 ms (0 over 50 ms); drawn frame median 7.8 ms, 99th 8414.8 ms, worst 8414.8 ms.
- b3-handbrake: logic step median 0.3 ms, worst 3.3 ms (0 over 50 ms); drawn frame median 5.9 ms, 99th 7028.4 ms, worst 7028.4 ms.
- b3-wet-and-dry: logic step median 0.2 ms, worst 2.5 ms (0 over 50 ms); drawn frame median 7.7 ms, 99th 6808.1 ms, worst 6808.1 ms.
- b3-chase: logic step median 0.2 ms, worst 3.1 ms (0 over 50 ms); drawn frame median 5.4 ms, 99th 6998.3 ms, worst 6998.3 ms.
- b3-fare-stop: logic step median 0.2 ms, worst 3.4 ms (0 over 50 ms); drawn frame median 6.1 ms, 99th 7646 ms, worst 7646 ms.
- b3-quay-edge: logic step median 0.3 ms, worst 2.9 ms (0 over 50 ms); drawn frame median 5.4 ms, 99th 7129.6 ms, worst 7129.6 ms.
- b3-take-a-parked-car: logic step median 0.1 ms, worst 3.9 ms (0 over 50 ms); drawn frame median 7.9 ms, 99th 6999.7 ms, worst 6999.7 ms.
- b3-engine-heard: logic step median 0.2 ms, worst 2.8 ms (0 over 50 ms); drawn frame median 9.3 ms, 99th 7437.9 ms, worst 7437.9 ms.
- feel-foot: logic step median 0 ms, worst 4.9 ms (0 over 50 ms); drawn frame median 7.3 ms, 99th 6912.2 ms, worst 6912.2 ms.
- feel-foot-analog: logic step median 0 ms, worst 4 ms (0 over 50 ms); drawn frame median 6.8 ms, 99th 8580.2 ms, worst 8580.2 ms.
- feel-fists: logic step median 0.1 ms, worst 5.2 ms (0 over 50 ms); drawn frame median 10.3 ms, 99th 7694 ms, worst 7694 ms.
- feel-cab: logic step median 0.2 ms, worst 2.4 ms (0 over 50 ms); drawn frame median 5.8 ms, 99th 6780.1 ms, worst 6780.1 ms.
- feel-cab-analog: logic step median 0.2 ms, worst 2.6 ms (0 over 50 ms); drawn frame median 5.2 ms, 99th 5925.2 ms, worst 6715.9 ms.

## What was played

- b3-corners (pad): 6 s of game time, 135 trips; notes: Corners: complete in 4.5 s by its cues on the pad.
- b3-handbrake (pad): 5 s of game time, 81 trips; notes: Handbrake: complete in 3.5 s by its cues on the pad.
- b3-wet-and-dry (pad): 7 s of game time, 108 trips; notes: Wet and dry: complete in 4.5 s by its cues on the pad; Wet and dry: 245 moving rows, 121 at wetness 0.4 and 124 at 1.0; 0 off the grip rule.
- b3-chase (pad): 7 s of game time, 108 trips; notes: Chase: complete in 4.5 s by its cues on the pad; Chase: the police car came within 12.2 m of the cab.
- b3-fare-stop (pad): 9 s of game time, 164 trips; notes: Fare stop: complete in 6.7 s by its cues on the pad.
- b3-quay-edge (pad): 6 s of game time, 103 trips; notes: Quay edge: complete in 4.2 s by its cues on the pad.
- b3-take-a-parked-car (pad): 12 s of game time, 98 trips; notes: took the saloon (open); seated in yard_parked_open; it moved 10.0 m on 2 s of R2.
- b3-engine-heard (pad): 9 s of game time, 69 trips; notes: engine: 3 gear changes; the note climbed 581% in first gear; drops at the changes 2%, 1%, 4%; dips heard 3 of 3.
- feel-foot (keyboard): 24 s of game time, 123 trips.
- feel-foot-analog (pad): 26 s of game time, 147 trips.
- feel-fists (keyboard): 29 s of game time, 0 trips.
- feel-cab (keyboard): 28 s of game time, 148 trips.
- feel-cab-analog (pad): 60 s of game time, 345 trips.

Edges driven at (from the map data and the drawn ground): the yard's north edge [yard edge]; the yard's south edge [yard edge]; the yard's west edge [yard edge]; the yard's east edge [yard edge]; a slope of 4 in 100 (floor) [slope]; a slope of 3 in 100 (the land) [slope]; a slope of 7 in 100 (the land) [slope]; ground 0.49 m above the yard (the land) [rise]; ground 0.44 m above the yard (the land) [rise]; the kerb of The Quay [kerb]; the kerb of Quay Street [kerb]; the wall of the snooker hall [building]; the wall of the landing shelter [building]; the sea quay (west) [water edge]; a lamp post (lamp_quay_road_1) [thing]; a lamp post (lamp_quay_road_2) [thing].

Model layer: off.

Model cost for a run this long (estimate): 76 keyframes screened about US$0.93, up to 25 candidates judged about US$1.18, the verdict about US$0.04, free play about US$0.71 a minute; about US$4.28 in all with three minutes of free play (the layer stops itself at its budget).
