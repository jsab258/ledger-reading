# The walking lab (Walking and camera): NOT YET

Build 1ce4410b2a41, seed 1990, 2026-12-17 17:55 UTC. 12 checklist scripts played through the game's test door; 34712 logic steps (9.6 minutes of game time).

Why not yet: 9 machine-check faults. Each is below with one picture, where, how often, and how to replay it.

The model judge did not run (--no-model): how the game looks (placeholder parts, ugly or confusing pictures) is not judged in this report. The pictures it would judge are listed under "Left to the judge".

## Faults found by the machine checks

### F01. The camera jumps

the camera jumped 1.7 m in one step while Frank hardly moved.

![F01](pictures/P47-camera-jump.jpg)

- Where: around x 132, y 12 on the map (x east, y north, metres)
- How often: 1 time in 1 script (walk-drill-doors), first at logic step 130.
- What the player was doing: Doors and prompts: done properly.
- Replay: `node production/lane/playtest/playtest.mjs --replay replays/P47-camera-jump.json --dist DIST` (from the run folder; it plays the same presses at the same steps and stops here).

### F02. The screen names the wrong buttons

on the pad, the screen says "Driving yard - Reset [F4] / pad RB" (a keyboard key or an Xbox button, not the DualSense's).

- Where: on the screen, in 41 different texts
- Also the owner's list: line 6: Xbox trigger and bumper names; the DualSense says R2, L2, R1, L1.
- Every text: "Driving yard - Reset [F4] / pad RB" (333 times); "Pace: Walk slowly on the dry flags (hold Z and W) - Reset [R] / pad Y" (232 times; replay replays/P01-prompt-wrong-buttons.json); "Tight rooms: At the door: wait for the prompt, then press E to go in - Reset [R] / pad Y" (228 times; replay replays/P22-prompt-wrong-buttons.json); "A Go into Laverack's" (142 times; replay replays/P24-prompt-wrong-buttons.json); "Turns: Turn right: hold D - Reset [R] / pad Y" (137 times; replay replays/P19-prompt-wrong-buttons.json); "Camera re-centre: Step right off the camera line: hold D - Reset [R] / pad Y" (122 times; replay replays/P51-prompt-wrong-buttons.json); "Camera re-centre: Press H to re-centre - Reset [R] / pad Y" (122 times; replay replays/P53-prompt-wrong-buttons.json); "Turns: Turn left: hold A - Reset [R] / pad Y" (116 times; replay replays/P17-prompt-wrong-buttons.json); "A Get out" (87 times); "LB Pick which" (52 times; replay replays/P41-prompt-wrong-buttons.json); "Tight rooms: Walk inside the tight room (hold W) - Reset [R] / pad Y" (40 times; replay replays/P30-prompt-wrong-buttons.json); "A Go into Rita's" (40 times; replay replays/P32-prompt-wrong-buttons.json); "Camera re-centre: Turn left off the camera line while walking (hold W and A) - Reset [R] / pad Y" (40 times); "Doors and prompts: A person and two doors are in reach under one prompt, the person first: E talks to the person; Tab (p" (37 times; replay replays/P37-prompt-wrong-buttons.json); "A Get in car two, by the driver's door" (33 times); "A Go into Regent House" (30 times; replay replays/P07-prompt-wrong-buttons.json); "Pace: Turn right, re-centre (H), then walk down to the cobbles - Reset [R] / pad Y" (26 times; replay replays/P10-prompt-wrong-buttons.json); "A Go into the snooker hall" (25 times; replay replays/P12-prompt-wrong-buttons.json); "A Leave Laverack's fish shop by the street door" (23 times; replay replays/P25-prompt-wrong-buttons.json); "A Up the stair to The stair hall and stair to the flat / Through the door to The flat: bedroom (Tom's)" (18 times; replay replays/P48-prompt-wrong-buttons.json); "A Talk to the woman on the radio at Mickey's / Through the door to The stair hall and stair to the flat / Through the do" (15 times; replay replays/P40-prompt-wrong-buttons.json); "A Leave Rita's pawn: the shop by the street door" (11 times; replay replays/P33-prompt-wrong-buttons.json); "E Talk to the woman on the radio at Mickey's / Through the door to The stair hall and stair to the flat / Through the do" (11 times; replay replays/P35-prompt-wrong-buttons.json); "Tab Pick which" (11 times; replay replays/P36-prompt-wrong-buttons.json); "Camera re-centre: Turn right off the camera line while walking (hold W and D) - Reset [R] / pad Y" (9 times; replay replays/P59-prompt-wrong-buttons.json); "Pace: Walk on the dry flags (hold W) - Reset [R] / pad Y" (8 times; replay replays/P03-prompt-wrong-buttons.json); "Pace: Run now on the wet flags (hold Shift and W) - Reset [R] / pad Y" (8 times; replay replays/P08-prompt-wrong-buttons.json); "A Leave the snooker hall by the street door" (8 times; replay replays/P13-prompt-wrong-buttons.json); "A Leave Regent House: the hall by the street door" (8 times; replay replays/P15-prompt-wrong-buttons.json); "Tight rooms: Turn left inside the room (hold A) - Reset [R] / pad Y" (8 times; replay replays/P26-prompt-wrong-buttons.json); "A Through the door to Mickey's office, the front room / Up the stair to The flat: kitchen and landing (stair head)" (8 times; replay replays/P44-prompt-wrong-buttons.json); "Doors and prompts: In the stair hall the door and the stair are in reach together: Tab (pad LB) opens the pick: choose t" (8 times; replay replays/P45-prompt-wrong-buttons.json); "E Get out" (8 times); "Pace: Wet flags ahead: walk in (hold W) - Reset [R] / pad Y" (6 times; replay replays/P05-prompt-wrong-buttons.json); "A Talk to Sheila Dunn (a word) / Through the door to The stair hall and stair to the flat / Through the door to Mickey's" (6 times; replay replays/P50-prompt-wrong-buttons.json); "Camera re-centre: Press H to re-centre while walking - Reset [R] / pad Y" (6 times; replay replays/P55-prompt-wrong-buttons.json); "A Talk to the woman on the radio at Mickey's (a word) / Through the door to The stair hall and stair to the flat / Throu" (5 times; replay replays/P49-prompt-wrong-buttons.json); "E Go into Laverack's" (4 times; replay replays/P21-prompt-wrong-buttons.json); "Tight rooms: Press E to leave by the street door - Reset [R] / pad Y" (3 times; replay replays/P28-prompt-wrong-buttons.json); "Camera re-centre: Walk on along the pavement again (hold W) - Reset [R] / pad Y" (2 times; replay replays/P57-prompt-wrong-buttons.json); "Camera re-centre: Walk on along the pavement (hold W) - Reset [R] / pad Y" (2 times).
- How often: 2038 times in 10 scripts (feel-foot, feel-foot-analog, feel-cab, feel-cab-analog, walk-owner-list, walk-drill-pace, walk-drill-rooms, walk-drill-turns, walk-drill-recentre, walk-drill-doors), first at logic step 35.
- What the player was doing: getting to the Driving yard.

### F03. Words on screen lie over each other

words lie over other words: "ATalk to the woman on the radio at Micke" and "Pick which1Talk to the woman on the radi".

![F03](pictures/P42-words-overlap.jpg)

- Where: on the screen, in 2 different texts
- Every text: "ATalk to the woman on the radio at Mickey's / Through the do | Pick which1Talk to the woman on the radio at Mickey's2Throug" (11 times; replay replays/P42-words-overlap.json); "ETalk to the woman on the radio at Mickey's / Through the do | Pick which1Talk to the woman on the radio at Mickey's2Throug" (8 times; replay replays/P39-words-overlap.json).
- How often: 19 times in 1 script (walk-drill-doors), first at logic step 63.
- What the player was doing: Doors and prompts: done properly.
- Replay: `node production/lane/playtest/playtest.mjs --replay replays/P42-words-overlap.json --dist DIST` (from the run folder; it plays the same presses at the same steps and stops here).

### F04. The picture is too dark to see what to do

the picture stayed too dark to play for three drawn frames: 66% near black, mean brightness 20 of 255.

![F04](pictures/P14-too-dark.jpg)

- Where: on the screen
- How often: 1 time in 1 script (walk-drill-pace), first at logic step 3075.
- What the player was doing: Pace: the door d_quay_2 (door).
- Replay: `node production/lane/playtest/playtest.mjs --replay replays/P14-too-dark.json --dist DIST` (from the run folder; it plays the same presses at the same steps and stops here).

### F05. The picture is too dark to see what to do

the picture stayed too dark to play for three drawn frames: 35% near black, mean brightness 30 of 255.

![F05](pictures/P16-too-dark.jpg)

- Where: on the screen
- How often: 1 time in 1 script (walk-drill-pace), first at logic step 3818.
- What the player was doing: Pace: the door d_quay_3 (door).
- Replay: `node production/lane/playtest/playtest.mjs --replay replays/P16-too-dark.json --dist DIST` (from the run folder; it plays the same presses at the same steps and stops here).

### F06. The picture is too dark to see what to do

the picture stayed too dark to play for three drawn frames: 25% near black, mean brightness 37 of 255.

![F06](pictures/P34-too-dark.jpg)

- Where: on the screen
- How often: 1 time in 1 script (walk-drill-rooms), first at logic step 3874.
- What the player was doing: Tight rooms: the door d_qs_5 (door).
- Replay: `node production/lane/playtest/playtest.mjs --replay replays/P34-too-dark.json --dist DIST` (from the run folder; it plays the same presses at the same steps and stops here).

### F07. A feel number is outside the band measured from the reference games

W8_hfov_walk_deg measured 86.776 deg, outside the band 75 to 82 measured from the reference games (GTA V and RDR2 on-foot camera, field of view across the frame; 5 frames by the two vanishing points (readings R11 to R15)).

- Where: the feel table, walk
- How often: 1 time in 1 script (feel-foot), first at logic step 0.
- What the player was doing: walk.

### F08. A feel number is outside the band measured from the reference games

M10_behind_m measured 5.507 m, outside the band 5.8 to 7.1 measured from the reference games (GTA V chase camera, camera behind the car's centre, from the car's width on screen (Bravado Buffalo, about 1.905 m wide); 5 frames (readings R6 to R10)).

- Where: the feel table, cab-camera
- How often: 1 time in 1 script (feel-cab), first at logic step 0.
- What the player was doing: cab-camera.

### F09. A feel number is outside the band measured from the reference games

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

- on foot (list line 7), pad: turned 437 degrees (expected 450).
- on foot (list line 8), mouse: turned 126 degrees (expected any clear turn).
- on foot in Pace, pad: turned 436 degrees (expected 450).
- on foot in Pace, mouse: turned 86 degrees (expected any clear turn).
- on foot in Turns, pad: turned 438 degrees (expected 450).
- on foot in Turns, mouse: turned 86 degrees (expected any clear turn).
- on foot in Tight rooms, pad: turned 443 degrees (expected 450).
- on foot in Tight rooms, mouse: turned 92 degrees (expected any clear turn).
- on foot in Doors and prompts, pad: turned 440 degrees (expected 450).
- on foot in Doors and prompts, mouse: turned 90 degrees (expected any clear turn).
- on foot in Camera re-centre, pad: turned 438 degrees (expected 450).
- on foot in Camera re-centre, mouse: turned 86 degrees (expected any clear turn).

## Speed (measured here on a software renderer: shown, not judged)

- walk-owner-list: logic step median 0.1 ms, worst 4 ms (0 over 50 ms); drawn frame median 6.5 ms, 99th 48501.3 ms, worst 48501.3 ms.
- walk-pad-check: logic step median 0.1 ms, worst 2.2 ms (0 over 50 ms); drawn frame median 5.7 ms, 99th 19433.3 ms, worst 19433.3 ms.
- walk-drill-pace: logic step median 0.1 ms, worst 6.1 ms (0 over 50 ms); drawn frame median 9.1 ms, 99th 2008.1 ms, worst 48474.6 ms.
- walk-drill-turns: logic step median 0.1 ms, worst 4.1 ms (0 over 50 ms); drawn frame median 9.8 ms, 99th 4683.8 ms, worst 63759.1 ms.
- walk-drill-rooms: logic step median 0.1 ms, worst 5 ms (0 over 50 ms); drawn frame median 8.4 ms, 99th 3432.2 ms, worst 77514.5 ms.
- walk-drill-doors: logic step median 0 ms, worst 3.4 ms (0 over 50 ms); drawn frame median 3.5 ms, 99th 39571.4 ms, worst 39571.4 ms.
- walk-drill-recentre: logic step median 0.1 ms, worst 3.6 ms (0 over 50 ms); drawn frame median 8.7 ms, 99th 1625.8 ms, worst 37444 ms.
- feel-foot: logic step median 0.1 ms, worst 4.2 ms (0 over 50 ms); drawn frame median 4.9 ms, 99th 20058.1 ms, worst 20058.1 ms.
- feel-foot-analog: logic step median 0.1 ms, worst 3.9 ms (0 over 50 ms); drawn frame median 5.3 ms, 99th 16180.1 ms, worst 16180.1 ms.
- feel-fists: logic step median 0.1 ms, worst 5.7 ms (0 over 50 ms); drawn frame median 7 ms, 99th 18183.6 ms, worst 18183.6 ms.
- feel-cab: logic step median 0.3 ms, worst 4.7 ms (0 over 50 ms); drawn frame median 4.3 ms, 99th 17733.6 ms, worst 17733.6 ms.
- feel-cab-analog: logic step median 0.3 ms, worst 3.6 ms (0 over 50 ms); drawn frame median 4.1 ms, 99th 10534 ms, worst 15946.9 ms.

## What was played

- walk-owner-list (pad): 4 s of game time, 43 trips; notes: list line 10: no such view "scene-light".
- walk-pad-check (pad): 2 s of game time, 0 trips.
- walk-drill-pace (pad): 86 s of game time, 834 trips.
- walk-drill-turns (pad): 112 s of game time, 759 trips; notes: Turns: could not reach the wall of Rinaldi's (best 17.1 m); Turns: could not reach a corner of Rinaldi's (best 17.1 m).
- walk-drill-rooms (pad): 93 s of game time, 1058 trips; notes: Tight rooms: could not reach a corner of Mickey's (best 8.4 m); Tight rooms: could not reach a slope of 5 in 100 (dressing mark) (best 7.0 m).
- walk-drill-doors (pad): 11 s of game time, 333 trips.
- walk-drill-recentre (pad): 103 s of game time, 909 trips.
- feel-foot (keyboard): 24 s of game time, 131 trips.
- feel-foot-analog (pad): 26 s of game time, 162 trips.
- feel-fists (keyboard): 29 s of game time, 0 trips.
- feel-cab (keyboard): 28 s of game time, 155 trips.
- feel-cab-analog (pad): 60 s of game time, 346 trips.

Model layer: off.

Model cost for a run this long (estimate): 194 keyframes screened about US$2.4, up to 25 candidates judged about US$1.18, the verdict about US$0.04, free play about US$0.71 a minute; about US$5.75 in all with three minutes of free play (the layer stops itself at its budget).
