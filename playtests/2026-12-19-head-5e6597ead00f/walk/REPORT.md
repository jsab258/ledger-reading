# The walking lab (Walking and camera): NOT YET

Build 5e6597ead00f, seed 1990, 2026-12-19 06:29 UTC. 12 checklist scripts played through the game's test door; 33497 logic steps (9.3 minutes of game time).

Why not yet: 5 machine-check faults. Each is below with one picture, where, how often, and how to replay it.

The model judge did not run (--no-model): how the game looks (placeholder parts, ugly or confusing pictures) is not judged in this report. The pictures it would judge are listed under "Left to the judge".

## Faults found by the machine checks

### F01. The screen names the wrong buttons

on the pad, the screen says "Pace: Walk slowly on the dry flags (hold Z and W) - Reset [R] / pad Y" (a keyboard key or an Xbox button, not the DualSense's).

![F01](pictures/P01-prompt-wrong-buttons.jpg)

- Where: on the screen, in 38 different texts
- Also the owner's list: line 4: 17 Dec.
- Every text: "Pace: Walk slowly on the dry flags (hold Z and W) - Reset [R] / pad Y" (355 times; replay replays/P01-prompt-wrong-buttons.json); "Driving yard - Reset [F4] / pad RB" (338 times); "LB Pick which" (273 times; replay replays/P25-prompt-wrong-buttons.json); "Tight rooms: Walk inside the tight room (hold W) - Reset [R] / pad Y" (196 times; replay replays/P26-prompt-wrong-buttons.json); "A Talk to Sheila Dunn / Leave Mickey's office, the front room by the street door" (195 times; replay replays/P32-prompt-wrong-buttons.json); "Camera re-centre: Press H to re-centre - Reset [R] / pad Y" (195 times; replay replays/P50-prompt-wrong-buttons.json); "Tight rooms: At the door: wait for the prompt, then press E to go in - Reset [R] / pad Y" (155 times; replay replays/P21-prompt-wrong-buttons.json); "Turns: Turn left: hold A - Reset [R] / pad Y" (140 times; replay replays/P15-prompt-wrong-buttons.json); "A Go into Mickey's" (124 times; replay replays/P23-prompt-wrong-buttons.json); "Turns: Turn right: hold D - Reset [R] / pad Y" (122 times; replay replays/P17-prompt-wrong-buttons.json); "Camera re-centre: Step right off the camera line: hold D - Reset [R] / pad Y" (103 times; replay replays/P48-prompt-wrong-buttons.json); "A Get out" (88 times); "A Go into Regent House" (34 times; replay replays/P07-prompt-wrong-buttons.json); "Doors and prompts: A person and two doors are in reach under one prompt, the person first: E talks to the person; Tab (p" (34 times; replay replays/P38-prompt-wrong-buttons.json); "A Talk to Sheila Dunn (a word) / Leave Mickey's office, the front room by the street door" (31 times; replay replays/P24-prompt-wrong-buttons.json); "A Go into the snooker hall" (30 times; replay replays/P12-prompt-wrong-buttons.json); "Camera re-centre: Press H to re-centre while walking - Reset [R] / pad Y" (29 times; replay replays/P52-prompt-wrong-buttons.json); "Pace: Turn right, re-centre (H), then walk down to the cobbles - Reset [R] / pad Y" (26 times; replay replays/P10-prompt-wrong-buttons.json); "A Get in car two, by the driver's door" (25 times); "A Through the door to Mickey's office, the front room / The stair to the flat: locked" (24 times; replay replays/P43-prompt-wrong-buttons.json); "A Leave Regent House: the hall by the street door" (18 times; replay replays/P14-prompt-wrong-buttons.json); "A Leave the snooker hall by the street door" (16 times; replay replays/P13-prompt-wrong-buttons.json); "Tight rooms: Turn left inside the room (hold A) - Reset [R] / pad Y" (16 times; replay replays/P29-prompt-wrong-buttons.json); "A Talk to Sheila Dunn (a word) / Through the door to The stair hall and stair to the flat / Through the door to Mickey's" (12 times; replay replays/P47-prompt-wrong-buttons.json); "E Talk to the woman on the radio at Mickey's / Through the door to The stair hall and stair to the flat / Through the do" (11 times; replay replays/P36-prompt-wrong-buttons.json); "Tab Pick which" (11 times; replay replays/P37-prompt-wrong-buttons.json); "A Talk to the woman on the radio at Mickey's / Through the door to The stair hall and stair to the flat / Through the do" (11 times; replay replays/P41-prompt-wrong-buttons.json); "Doors and prompts: In the stair hall the door and the stair are in reach together: Tab (pad LB) opens the pick: choose t" (10 times; replay replays/P44-prompt-wrong-buttons.json); "Camera re-centre: Turn right off the camera line while walking (hold W and D) - Reset [R] / pad Y" (9 times; replay replays/P56-prompt-wrong-buttons.json); "Pace: Walk on the dry flags (hold W) - Reset [R] / pad Y" (8 times; replay replays/P03-prompt-wrong-buttons.json); "Pace: Run now on the wet flags (hold Shift and W) - Reset [R] / pad Y" (8 times; replay replays/P08-prompt-wrong-buttons.json); "E Get out" (8 times); "Pace: Wet flags ahead: walk in (hold W) - Reset [R] / pad Y" (6 times; replay replays/P05-prompt-wrong-buttons.json); "A Ada's: locked" (6 times; replay replays/P31-prompt-wrong-buttons.json); "Camera re-centre: Turn left off the camera line while walking (hold W and A) - Reset [R] / pad Y" (5 times; replay replays/P60-prompt-wrong-buttons.json); "E Go into Mickey's" (4 times; replay replays/P20-prompt-wrong-buttons.json); "Camera re-centre: Walk on along the pavement (hold W) - Reset [R] / pad Y" (4 times; replay replays/P58-prompt-wrong-buttons.json); "Camera re-centre: Walk on along the pavement again (hold W) - Reset [R] / pad Y" (2 times; replay replays/P54-prompt-wrong-buttons.json).
- How often: 2682 times in 10 scripts (walk-owner-list, walk-drill-pace, feel-foot, feel-foot-analog, feel-cab, feel-cab-analog, walk-drill-rooms, walk-drill-doors, walk-drill-recentre, walk-drill-turns), first at logic step 49.
- What the player was doing: list line 7: the right stick turns the camera all the way round on foot.
- Replay: `node production/lane/playtest/playtest.mjs --replay replays/P01-prompt-wrong-buttons.json --dist DIST` (from the run folder; it plays the same presses at the same steps and stops here).

### F02. The screen shows words the owner ruled out

17 Dec, his play: dots between words ("MERIDIAN · ON THE HUMBER · OCTOBER 1990") are an AI tell; never anywhere on screen: the screen says "FROM THE LEDGER · F2 UNFOLDS".

![F02](pictures/P35-list-never-say.jpg)

- Where: on the screen; the words "FROM THE LEDGER · F2 UNFOLDS"
- How often: 179 times in 1 script (walk-drill-rooms), first at logic step 2688.
- What the player was doing: Tight rooms: the door d_qs_1 (door).
- Replay: `node production/lane/playtest/playtest.mjs --replay replays/P35-list-never-say.json --dist DIST` (from the run folder; it plays the same presses at the same steps and stops here).

### F03. Words on screen lie over each other

words lie over other words: "ATalk to Sheila Dunn / Leave Mickey's of" and "Sheila DunnA note, once: when you talk f".

![F03](pictures/P33-words-overlap.jpg)

- Where: on the screen, in 5 different texts
- Every text: "ATalk to Sheila Dunn / Leave Mickey's office, the front room | Sheila DunnA note, once: when you talk freely, the town answ" (179 times; replay replays/P33-words-overlap.json); "LBPick which | Sheila DunnA note, once: when you talk freely, the town answ" (179 times; replay replays/P34-words-overlap.json); "AThrough the door to Mickey's office, the front room / The s | Pick which1Through the door to Mickey's office, the front ro" (10 times; replay replays/P45-words-overlap.json); "ETalk to the woman on the radio at Mickey's / Through the do | Pick which1Talk to the woman on the radio at Mickey's2Throug" (8 times; replay replays/P40-words-overlap.json); "ATalk to the woman on the radio at Mickey's / Through the do | Pick which1Talk to the woman on the radio at Mickey's2Throug" (7 times; replay replays/P42-words-overlap.json).
- How often: 383 times in 2 scripts (walk-drill-rooms, walk-drill-doors), first at logic step 2688.
- What the player was doing: Tight rooms: the door d_qs_1 (door).
- Replay: `node production/lane/playtest/playtest.mjs --replay replays/P33-words-overlap.json --dist DIST` (from the run folder; it plays the same presses at the same steps and stops here).

### F04. The game's page crashed

the game's page crashed (page.evaluate: Target crashed ) while the player was Turns: the door d_qs_2_yardgate (door); seen on the software renderer, so replay it on a real graphics card before blaming the game.

- Where: on the screen
- How often: 1 time in 1 script (walk-drill-turns), first at logic step 5086.
- What the player was doing: Turns: the door d_qs_2_yardgate (door).
- Replay: `node production/lane/playtest/playtest.mjs --replay replays/P19-tester-error.json --dist DIST` (from the run folder; it plays the same presses at the same steps and stops here).

### F05. The game's page crashed

the game's page crashed (page.evaluate: Target crashed ) while the player was Camera re-centre: the door d_qs_6_yardgate (door); seen on the software renderer, so replay it on a real graphics card before blaming the game.

- Where: on the screen
- How often: 1 time in 1 script (walk-drill-recentre), first at logic step 5315.
- What the player was doing: Camera re-centre: the door d_qs_6_yardgate (door).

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
| W6_cam_up_m | 2.784 | 1.8 to 2.4 m | estimate | outside | walk |
| W7_cam_follow_tau_walk_s | 0.103 |  | no reference yet | no reference yet | walk |
| W8_hfov_walk_deg | 78.996 | 75 to 82 deg | measured | inside | walk |
| W4_run_mps | 5.5 |  | no reference yet | no reference yet | run |
| W1_run_s | 0.133 |  | no reference yet | no reference yet | run |
| W2_run_stop_s | 0.133 |  | no reference yet | no reference yet | run |
| W7_cam_follow_tau_run_s | 0.103 |  | no reference yet | no reference yet | run |
| W8_hfov_run_deg | 78.996 |  | no reference yet | no reference yet | run |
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
| C1_jab_s | 0.033 |  | no reference yet | no reference yet | fists-jab |
| C2_jab_contact_s | 0.267 |  | no reference yet | no reference yet | fists-jab |
| C2_jab_recover_s | 0.317 |  | no reference yet | no reference yet | fists-jab |
| C3_jab_stop_s | 0.05 |  | no reference yet | no reference yet | fists-jab |
| C4_jab_react_s | 0.6 |  | no reference yet | no reference yet | fists-jab |
| C1_heavy_s | 0.017 |  | no reference yet | no reference yet | fists-heavy |
| C2_heavy_contact_s | 0.683 |  | no reference yet | no reference yet | fists-heavy |
| C2_heavy_recover_s | 0.483 |  | no reference yet | no reference yet | fists-heavy |
| C3_heavy_stop_s | 0.1 |  | no reference yet | no reference yet | fists-heavy |
| C4_heavy_react_s | 1.133 |  | no reference yet | no reference yet | fists-heavy |
| C10_cam_m | 4.274 |  | no reference yet | no reference yet | fists-heavy |
| C10_foe_in_frame | 1 |  | no reference yet | no reference yet | fists-heavy |
| C10_feet_in_frame | 1 |  | no reference yet | no reference yet | fists-heavy |
| M5_yaw63_s | 0.267 |  | no reference yet | no reference yet | cab-steer-keys |
| M5_centre_s | 0.567 |  | no reference yet | no reference yet | cab-steer-keys |
| M5_yaw63_stick_s | 0.2 |  | no reference yet | no reference yet | cab-steer-stick |
| M5_centre_stick_s | 0.267 |  | no reference yet | no reference yet | cab-steer-stick |
| M10_behind_m | 6.007 | 5.8 to 7.1 m | measured | inside | cab-camera |
| M10_height_m | 1.81 | 1.65 to 2 m | measured | inside | cab-camera (camera height over the yard (level at 0.01 m)) |
| M10_lag_s | 0.162 |  | no reference yet | no reference yet | cab-camera |
| M10_hfov0_deg | 78 | 75 to 83 deg | measured | inside | cab-camera |
| M10_hfov30_deg | 84.822 | 76 to 86 deg | estimate | inside | cab-camera |
| A_steer_25_dps | 8.293 |  | no reference yet | no reference yet | steer by stick (left stick 25% right 1 s, coasting at about 8.7 m/s) |
| A_steer_50_dps | 38.583 |  | no reference yet | no reference yet | steer by stick (left stick 50% right 1 s, coasting at about 8.4 m/s) |
| A_steer_75_dps | 54.726 |  | no reference yet | no reference yet | steer by stick (left stick 75% right 1 s, coasting at about 8.1 m/s) |
| A_steer_100_dps | 57.222 |  | no reference yet | no reference yet | steer by stick (left stick 100% right 1 s, coasting at about 8.0 m/s) |
| A_steer_share_25 | 0.145 |  | no reference yet | no reference yet | steer by stick (turn rate at 25% stick over full stick) |
| A_steer_share_50 | 0.674 |  | no reference yet | no reference yet | steer by stick (turn rate at 50% stick over full stick) |
| A_steer_share_75 | 0.956 |  | no reference yet | no reference yet | steer by stick (turn rate at 75% stick over full stick) |
| A_thr_25_mps | 1.322 |  | no reference yet | no reference yet | throttle by R2 (R2 pressed 25% of its travel 2 s from rest: speed reached) |
| A_thr_50_mps | 3.693 |  | no reference yet | no reference yet | throttle by R2 (R2 pressed 50% of its travel 2 s from rest: speed reached) |
| A_thr_75_mps | 5.772 |  | no reference yet | no reference yet | throttle by R2 (R2 pressed 75% of its travel 2 s from rest: speed reached) |
| A_thr_100_mps | 7.374 |  | no reference yet | no reference yet | throttle by R2 (R2 pressed 100% of its travel 2 s from rest: speed reached) |
| A_thr_share_25 | 0.179 | 0.1 to 0.4 share | estimate | inside | throttle by R2 (speed after 2 s at 25% R2 over full R2) |
| A_thr_share_50 | 0.501 | 0.35 to 0.65 share | estimate | inside | throttle by R2 (speed after 2 s at 50% R2 over full R2) |
| A_thr_share_75 | 0.783 | 0.6 to 0.9 share | estimate | inside | throttle by R2 (speed after 2 s at 75% R2 over full R2) |
| A_brk_25_mps2 | 1.437 |  | no reference yet | no reference yet | brake by L2 (L2 pressed 25% 1 s from about 12.2 m/s: speed lost a second) |
| A_brk_50_mps2 | 3.908 |  | no reference yet | no reference yet | brake by L2 (L2 pressed 50% 1 s from about 12.2 m/s: speed lost a second) |
| A_brk_75_mps2 | 6.045 |  | no reference yet | no reference yet | brake by L2 (L2 pressed 75% 1 s from about 12.2 m/s: speed lost a second) |
| A_brk_100_mps2 | 7.784 |  | no reference yet | no reference yet | brake by L2 (L2 pressed 100% 1 s from about 12.2 m/s: speed lost a second) |
| A_brk_share_25 | 0.185 | 0.1 to 0.4 share | estimate | inside | brake by L2 (braking at 25% L2 over full L2) |
| A_brk_share_50 | 0.502 | 0.35 to 0.65 share | estimate | inside | brake by L2 (braking at 50% L2 over full L2) |
| A_brk_share_75 | 0.777 | 0.6 to 0.9 share | estimate | inside | brake by L2 (braking at 75% L2 over full L2) |

Outside an estimate (listed, not failed): W2_walk_stop_s 0.117 against 0.6 to 1.2; W6_cam_up_m 2.784 against 1.8 to 2.4.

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
- on foot (list line 8), mouse: turned 53 degrees (expected any clear turn).
- on foot in Pace, pad: turned 436 degrees (expected 450).
- on foot in Pace, mouse: turned 35 degrees (expected any clear turn).
- on foot in Turns, pad: turned 440 degrees (expected 450).
- on foot in Turns, mouse: turned 21 degrees (expected any clear turn).
- on foot in Tight rooms, pad: turned 455 degrees (expected 450).
- on foot in Tight rooms, mouse: turned 33 degrees (expected any clear turn).
- on foot in Doors and prompts, pad: turned 409 degrees (expected 450).
- on foot in Doors and prompts, mouse: turned 43 degrees (expected any clear turn).
- on foot in Camera re-centre, pad: turned 442 degrees (expected 450).
- on foot in Camera re-centre, mouse: turned 36 degrees (expected any clear turn).

## Speed (measured here on a software renderer: shown, not judged)

- walk-owner-list: logic step median 0.1 ms, worst 43 ms (0 over 50 ms); drawn frame median 30.9 ms, 99th 3165.8 ms, worst 3165.8 ms.
- walk-pad-check: logic step median 0.1 ms, worst 4.9 ms (0 over 50 ms); drawn frame median 12.1 ms, 99th 1710.6 ms, worst 1710.6 ms.
- walk-drill-pace: logic step median 0.1 ms, worst 30.3 ms (0 over 50 ms); drawn frame median 49 ms, 99th 2384.5 ms, worst 4811.4 ms.
- walk-drill-turns: logic step median undefined ms, worst undefined ms (undefined over 50 ms); drawn frame median undefined ms, 99th undefined ms, worst undefined ms.
- walk-drill-rooms: logic step median 0 ms, worst 25.6 ms (0 over 50 ms); drawn frame median 13.9 ms, 99th 1949.8 ms, worst 5133 ms.
- walk-drill-doors: logic step median 0.1 ms, worst 12.6 ms (0 over 50 ms); drawn frame median 8.4 ms, 99th 1658.9 ms, worst 1658.9 ms.
- walk-drill-recentre: logic step median undefined ms, worst undefined ms (undefined over 50 ms); drawn frame median undefined ms, 99th undefined ms, worst undefined ms.
- feel-foot: logic step median 0.1 ms, worst 10.4 ms (0 over 50 ms); drawn frame median 13.5 ms, 99th 1835.6 ms, worst 1835.6 ms.
- feel-foot-analog: logic step median 0.1 ms, worst 10.7 ms (0 over 50 ms); drawn frame median 11 ms, 99th 1731.5 ms, worst 1731.5 ms.
- feel-fists: logic step median 0.1 ms, worst 8.8 ms (0 over 50 ms); drawn frame median 15.8 ms, 99th 1649.1 ms, worst 1649.1 ms.
- feel-cab: logic step median 0.3 ms, worst 8.4 ms (0 over 50 ms); drawn frame median 13 ms, 99th 1661.4 ms, worst 1661.4 ms.
- feel-cab-analog: logic step median 0.3 ms, worst 8.5 ms (0 over 50 ms); drawn frame median 10.8 ms, 99th 1288.3 ms, worst 1577.4 ms.

## What was played

- walk-owner-list (pad): 4 s of game time, 50 trips; notes: list line 10: no such view "scene-light".
- walk-pad-check (pad): 2 s of game time, 0 trips.
- walk-drill-pace (pad): 93 s of game time, 1219 trips; notes: Pace: could not reach a slope of 10 in 100 (floor) (best 7.0 m).
- walk-drill-turns (pad): 85 s of game time, 786 trips; the script broke: page.evaluate: Target crashed; notes: Turns: could not reach the wall of Ada's (best 8.2 m); Turns: could not reach a corner of Ada's (best 8.2 m); Turns: could not reach the door d_qs_4_yardgate (best 9.8 m).
- walk-drill-rooms (pad): 108 s of game time, 2450 trips; notes: Tight rooms: could not reach a corner of Mickey's (best 8.5 m); Tight rooms: could not reach the door d_qs_1_back (best 7.2 m); Tight rooms: could not reach the kerb of Quay Street (best 4.6 m); Tight rooms: could not reach a slope of 6 in 100 (asphalt 44) (best 4.1 m); Tight rooms: could not reach a slope of 5 in 100 (floor) (best 5.9 m).
- walk-drill-doors (pad): 11 s of game time, 320 trips.
- walk-drill-recentre (pad): 89 s of game time, 1041 trips; the script broke: page.evaluate: Target crashed; notes: Camera re-centre: could not reach the wall of 6 Quay Street (best 12.7 m); Camera re-centre: could not reach a corner of Ada's (best 8.2 m); Camera re-centre: could not reach a corner of 4 Quay Street (best 12.7 m); Camera re-centre: could not reach the door d_qs_4_yardgate (best 10.0 m).
- feel-foot (keyboard): 24 s of game time, 135 trips.
- feel-foot-analog (pad): 26 s of game time, 158 trips.
- feel-fists (keyboard): 29 s of game time, 0 trips.
- feel-cab (keyboard): 28 s of game time, 148 trips.
- feel-cab-analog (pad): 60 s of game time, 356 trips.

Model layer: off.

Model cost for a run this long (estimate): 187 keyframes screened about US$2.3, up to 25 candidates judged about US$1.18, the verdict about US$0.04, free play about US$0.71 a minute; about US$5.65 in all with three minutes of free play (the layer stops itself at its budget).
