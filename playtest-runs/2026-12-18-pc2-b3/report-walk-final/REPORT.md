# The walking lab (Walking and camera): NOT YET

Build 24bbd48651a1, seed 1990, 2026-12-18 11:46 UTC. 12 checklist scripts played through the game's test door; 34294 logic steps (9.5 minutes of game time).

Why not yet: 6 machine-check faults. Each is below with one picture, where, how often, and how to replay it.

The model judge did not run (--no-model): how the game looks (placeholder parts, ugly or confusing pictures) is not judged in this report. The pictures it would judge are listed under "Left to the judge".

## Faults found by the machine checks

### F01. Frank's feet sink into the ground

Frank's feet are 0.16 m under the drawn ground (flags 9).

![F01](pictures/P20-frank-under-ground.jpg)

- Where: around x 59, y 6 on the map (x east, y north, metres)
- How often: 1 time in 1 script (walk-drill-turns), first at logic step 1076; worst 0.16 m.
- What the player was doing: Turns: the wall of Rinaldi's (wall).
- Replay: `node production/lane/playtest/playtest.mjs --replay replays/P20-frank-under-ground.json --dist DIST` (from the run folder; it plays the same presses at the same steps and stops here).

### F02. The camera goes inside a wall or building

the camera stands inside the building the snooker hall.

![F02](pictures/P14-camera-in-solid.jpg)

- Where: around x 23, y 7 on the map (x east, y north, metres)
- How often: 1 time in 1 script (walk-drill-pace), first at logic step 3122.
- What the player was doing: Pace: the door d_quay_2 (door).
- Replay: `node production/lane/playtest/playtest.mjs --replay replays/P14-camera-in-solid.json --dist DIST` (from the run folder; it plays the same presses at the same steps and stops here).

### F03. The screen names the wrong buttons

on the pad, the screen says "Driving yard - Reset [F4] / pad RB" (a keyboard key or an Xbox button, not the DualSense's).

- Where: on the screen, in 41 different texts
- Also the owner's list: line 6: Xbox trigger and bumper names; the DualSense says R2, L2, R1, L1.
- Every text: "Driving yard - Reset [F4] / pad RB" (321 times); "Pace: Walk slowly on the dry flags (hold Z and W) - Reset [R] / pad Y" (237 times; replay replays/P01-prompt-wrong-buttons.json); "Tight rooms: At the door: wait for the prompt, then press E to go in - Reset [R] / pad Y" (226 times; replay replays/P22-prompt-wrong-buttons.json); "A Go into Laverack's" (170 times; replay replays/P24-prompt-wrong-buttons.json); "Camera re-centre: Step right off the camera line: hold D - Reset [R] / pad Y" (126 times; replay replays/P51-prompt-wrong-buttons.json); "Turns: Turn right: hold D - Reset [R] / pad Y" (107 times; replay replays/P18-prompt-wrong-buttons.json); "Turns: Turn left: hold A - Reset [R] / pad Y" (102 times; replay replays/P16-prompt-wrong-buttons.json); "A Get out" (89 times); "Camera re-centre: Press H to re-centre - Reset [R] / pad Y" (76 times; replay replays/P53-prompt-wrong-buttons.json); "Camera re-centre: Turn left off the camera line while walking (hold W and A) - Reset [R] / pad Y" (70 times); "LB Pick which" (51 times; replay replays/P41-prompt-wrong-buttons.json); "A Go into Rita's" (38 times; replay replays/P33-prompt-wrong-buttons.json); "Tight rooms: Walk inside the tight room (hold W) - Reset [R] / pad Y" (36 times; replay replays/P31-prompt-wrong-buttons.json); "Doors and prompts: A person and two doors are in reach under one prompt, the person first: E talks to the person; Tab (p" (36 times; replay replays/P37-prompt-wrong-buttons.json); "A Go into Regent House" (30 times; replay replays/P07-prompt-wrong-buttons.json); "Pace: Turn right, re-centre (H), then walk down to the cobbles - Reset [R] / pad Y" (26 times; replay replays/P10-prompt-wrong-buttons.json); "A Leave Laverack's fish shop by the street door" (26 times; replay replays/P25-prompt-wrong-buttons.json); "A Get in car two, by the driver's door" (22 times); "A Go into the snooker hall" (19 times; replay replays/P12-prompt-wrong-buttons.json); "A Up the stair to The stair hall and stair to the flat / Through the door to The flat: bedroom (Tom's)" (18 times; replay replays/P47-prompt-wrong-buttons.json); "A Talk to the woman on the radio at Mickey's / Through the door to The stair hall and stair to the flat / Through the do" (15 times; replay replays/P40-prompt-wrong-buttons.json); "E Talk to the woman on the radio at Mickey's / Through the door to The stair hall and stair to the flat / Through the do" (11 times; replay replays/P35-prompt-wrong-buttons.json); "Tab Pick which" (11 times; replay replays/P36-prompt-wrong-buttons.json); "A Leave Rita's pawn: the shop by the street door" (10 times; replay replays/P34-prompt-wrong-buttons.json); "Camera re-centre: Turn right off the camera line while walking (hold W and D) - Reset [R] / pad Y" (9 times; replay replays/P59-prompt-wrong-buttons.json); "Pace: Walk on the dry flags (hold W) - Reset [R] / pad Y" (8 times; replay replays/P03-prompt-wrong-buttons.json); "Pace: Run now on the wet flags (hold Shift and W) - Reset [R] / pad Y" (8 times; replay replays/P08-prompt-wrong-buttons.json); "Tight rooms: Turn left inside the room (hold A) - Reset [R] / pad Y" (8 times; replay replays/P26-prompt-wrong-buttons.json); "Tight rooms: Press E to leave by the street door - Reset [R] / pad Y" (8 times; replay replays/P28-prompt-wrong-buttons.json); "A Knock at Ada's" (8 times; replay replays/P30-prompt-wrong-buttons.json); "A Through the door to Mickey's office, the front room / Up the stair to The flat: kitchen and landing (stair head)" (8 times; replay replays/P44-prompt-wrong-buttons.json); "Doors and prompts: In the stair hall the door and the stair are in reach together: Tab (pad LB) opens the pick: choose t" (8 times; replay replays/P45-prompt-wrong-buttons.json); "E Get out" (8 times); "A Leave the snooker hall by the street door" (7 times; replay replays/P13-prompt-wrong-buttons.json); "A Talk to Sheila Dunn (a word) / Through the door to The stair hall and stair to the flat / Through the door to Mickey's" (7 times; replay replays/P49-prompt-wrong-buttons.json); "Pace: Wet flags ahead: walk in (hold W) - Reset [R] / pad Y" (6 times; replay replays/P05-prompt-wrong-buttons.json); "A Leave Regent House: the hall by the street door" (6 times; replay replays/P15-prompt-wrong-buttons.json); "Camera re-centre: Press H to re-centre while walking - Reset [R] / pad Y" (6 times; replay replays/P55-prompt-wrong-buttons.json); "E Go into Laverack's" (3 times; replay replays/P21-prompt-wrong-buttons.json); "A Talk to Sheila Dunn / Through the door to The stair hall and stair to the flat / Through the door to Mickey's back roo" (3 times; replay replays/P50-prompt-wrong-buttons.json); "Camera re-centre: Walk on along the pavement again (hold W) - Reset [R] / pad Y" (2 times; replay replays/P57-prompt-wrong-buttons.json).
- How often: 1986 times in 10 scripts (feel-foot, feel-foot-analog, feel-cab, feel-cab-analog, walk-owner-list, walk-drill-pace, walk-drill-rooms, walk-drill-recentre, walk-drill-turns, walk-drill-doors), first at logic step 35.
- What the player was doing: getting to the Driving yard.

### F04. Words on screen lie over each other

words lie over other words: "ATalk to the woman on the radio at Micke" and "Pick which1Talk to the woman on the radi".

![F04](pictures/P42-words-overlap.jpg)

- Where: on the screen, in 2 different texts
- Every text: "ATalk to the woman on the radio at Mickey's / Through the do | Pick which1Talk to the woman on the radio at Mickey's2Throug" (11 times; replay replays/P42-words-overlap.json); "ETalk to the woman on the radio at Mickey's / Through the do | Pick which1Talk to the woman on the radio at Mickey's2Throug" (8 times; replay replays/P39-words-overlap.json).
- How often: 19 times in 1 script (walk-drill-doors), first at logic step 63.
- What the player was doing: Doors and prompts: done properly.
- Replay: `node production/lane/playtest/playtest.mjs --replay replays/P42-words-overlap.json --dist DIST` (from the run folder; it plays the same presses at the same steps and stops here).

### F05. The picture is too dark to see what to do

the picture stayed too dark to play for three drawn frames: 36% near black, mean brightness 33 of 255.

![F05](pictures/P48-too-dark.jpg)

- Where: on the screen
- How often: 1 time in 1 script (walk-drill-doors), first at logic step 184.
- What the player was doing: Doors and prompts: done properly.
- Replay: `node production/lane/playtest/playtest.mjs --replay replays/P48-too-dark.json --dist DIST` (from the run folder; it plays the same presses at the same steps and stops here).

### F06. A feel number is outside the band measured from the reference games

M10_hfov0_deg measured 62 deg, outside the band 75 to 83 measured from the reference games (GTA V chase camera, field of view across the frame at low speed in town; 5 frames by the two vanishing points (FEEL-REFS-2026-12-17.md, readings R1 to R5)).

- Where: the feel table, cab-camera
- How often: 1 time in 1 script (feel-cab), first at logic step 0.
- What the player was doing: cab-camera.

## Left to the judge

These checks from the owner's list need eyes; with --no-model their pictures are kept for the judge and for him:

- the player's own man, close up (list line 9): "Look at Frank close up. Is anything broken, sunk into the ground, floating, missing, or obviously a placeholder?" ![look](keyframes/walk-owner-list-002.jpg)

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

- on foot (list line 7), pad: turned 417 degrees (expected 450).
- on foot (list line 8), mouse: turned 144 degrees (expected any clear turn).
- on foot in Pace, pad: turned 436 degrees (expected 450).
- on foot in Pace, mouse: turned 86 degrees (expected any clear turn).
- on foot in Turns, pad: turned 440 degrees (expected 450).
- on foot in Turns, mouse: turned 99 degrees (expected any clear turn).
- on foot in Tight rooms, pad: turned 447 degrees (expected 450).
- on foot in Tight rooms, mouse: turned 90 degrees (expected any clear turn).
- on foot in Doors and prompts, pad: turned 464 degrees (expected 450).
- on foot in Doors and prompts, mouse: turned 99 degrees (expected any clear turn).
- on foot in Camera re-centre, pad: turned 442 degrees (expected 450).
- on foot in Camera re-centre, mouse: turned 87 degrees (expected any clear turn).

## Speed (measured here on a software renderer: shown, not judged)

- walk-owner-list: logic step median 0 ms, worst 2 ms (0 over 50 ms); drawn frame median 13 ms, 99th 14749 ms, worst 14749 ms.
- walk-pad-check: logic step median 0 ms, worst 1.3 ms (0 over 50 ms); drawn frame median 7.4 ms, 99th 5964.8 ms, worst 5964.8 ms.
- walk-drill-pace: logic step median 0 ms, worst 1.8 ms (0 over 50 ms); drawn frame median 12.1 ms, 99th 529.4 ms, worst 14679.1 ms.
- walk-drill-turns: logic step median 0 ms, worst 2.6 ms (0 over 50 ms); drawn frame median 11.4 ms, 99th 820.1 ms, worst 14726.3 ms.
- walk-drill-rooms: logic step median 0.1 ms, worst 2 ms (0 over 50 ms); drawn frame median 9.3 ms, 99th 1756.6 ms, worst 14614.2 ms.
- walk-drill-doors: logic step median 0 ms, worst 2.4 ms (0 over 50 ms); drawn frame median 5.7 ms, 99th 6077.4 ms, worst 6077.4 ms.
- walk-drill-recentre: logic step median 0 ms, worst 1.9 ms (0 over 50 ms); drawn frame median 10.4 ms, 99th 665.8 ms, worst 14775.2 ms.
- feel-foot: logic step median 0 ms, worst 2.7 ms (0 over 50 ms); drawn frame median 7.4 ms, 99th 6050.2 ms, worst 6050.2 ms.
- feel-foot-analog: logic step median 0 ms, worst 2.2 ms (0 over 50 ms); drawn frame median 7.3 ms, 99th 6049 ms, worst 6049 ms.
- feel-fists: logic step median 0 ms, worst 3 ms (0 over 50 ms); drawn frame median 9.4 ms, 99th 6101.7 ms, worst 6101.7 ms.
- feel-cab: logic step median 0.1 ms, worst 2.7 ms (0 over 50 ms); drawn frame median 6.9 ms, 99th 6560.1 ms, worst 6560.1 ms.
- feel-cab-analog: logic step median 0.2 ms, worst 2.3 ms (0 over 50 ms); drawn frame median 6.9 ms, 99th 4687.2 ms, worst 6084 ms.

## What was played

- walk-owner-list (pad): 4 s of game time, 43 trips; notes: list line 10: no such view "scene-light".
- walk-pad-check (pad): 2 s of game time, 0 trips.
- walk-drill-pace (pad): 92 s of game time, 839 trips; notes: Pace: could not reach a slope of 10 in 100 (floor) (best 6.9 m).
- walk-drill-turns (pad): 99 s of game time, 628 trips.
- walk-drill-rooms (pad): 94 s of game time, 1089 trips; notes: Tight rooms: could not reach a corner of Mickey's (best 8.4 m); Tight rooms: could not reach a slope of 5 in 100 (floor) (best 7.2 m).
- walk-drill-doors (pad): 11 s of game time, 327 trips.
- walk-drill-recentre (pad): 102 s of game time, 867 trips.
- feel-foot (keyboard): 24 s of game time, 123 trips.
- feel-foot-analog (pad): 26 s of game time, 147 trips.
- feel-fists (keyboard): 29 s of game time, 0 trips.
- feel-cab (keyboard): 28 s of game time, 146 trips.
- feel-cab-analog (pad): 60 s of game time, 345 trips.

Model layer: off.

Model cost for a run this long (estimate): 192 keyframes screened about US$2.35, up to 25 candidates judged about US$1.18, the verdict about US$0.04, free play about US$0.71 a minute; about US$5.7 in all with three minutes of free play (the layer stops itself at its budget).
