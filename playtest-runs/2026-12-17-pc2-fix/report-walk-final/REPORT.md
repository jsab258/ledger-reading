# The walking lab (Walking and camera): NOT YET

Build 5244d69ba917, seed 1990, 2026-12-17 12:56 UTC. 7 checklist scripts played through the game's test door; 29619 logic steps (8.2 minutes of game time).

Why not yet: 6 machine-check faults. Each is below with one picture, where, how often, and how to replay it.

The model judge did not run (--no-model): how the game looks (placeholder parts, ugly or confusing pictures) is not judged in this report. The pictures it would judge are listed under "Left to the judge".

## Faults found by the machine checks

### F01. The screen names the wrong buttons

on the pad, the screen says "Tight rooms: At the door: wait for the prompt, then press E to go in - Reset [R] / pad Y" (a keyboard key or an Xbox button, not the DualSense's).

![F01](pictures/P22-prompt-wrong-buttons.jpg)

- Where: on the screen, in 32 different texts
- Also the owner's list: line 4: 17 Dec.
- Every text: "Tight rooms: At the door: wait for the prompt, then press E to go in - Reset [R] / pad Y" (167 times; replay replays/P22-prompt-wrong-buttons.json); "Pace: Walk slowly on the dry flags (hold Z and W) - Reset [R] / pad Y" (161 times; replay replays/P01-prompt-wrong-buttons.json); "Doors and prompts: A person and two doors are in reach under one prompt, the person first: E talks to the person; Tab (p" (132 times; replay replays/P36-prompt-wrong-buttons.json); "Turns: Turn right: hold D - Reset [R] / pad Y" (107 times; replay replays/P19-prompt-wrong-buttons.json); "Tight rooms: Turn left inside the room (hold A) - Reset [R] / pad Y" (106 times; replay replays/P28-prompt-wrong-buttons.json); "A Talk to Sheila Dunn (a word)" (100 times; replay replays/P42-prompt-wrong-buttons.json); "A Go into Laverack's" (94 times; replay replays/P24-prompt-wrong-buttons.json); "Camera re-centre: Step right off the camera line: hold D - Reset [R] / pad Y" (91 times; replay replays/P45-prompt-wrong-buttons.json); "Turns: Turn left: hold A - Reset [R] / pad Y" (85 times; replay replays/P17-prompt-wrong-buttons.json); "Camera re-centre: Press H to re-centre - Reset [R] / pad Y" (82 times; replay replays/P47-prompt-wrong-buttons.json); "LB Pick which" (31 times; replay replays/P39-prompt-wrong-buttons.json); "Camera re-centre: Turn left off the camera line while walking (hold W and A) - Reset [R] / pad Y" (31 times; replay replays/P53-prompt-wrong-buttons.json); "A Go into Rita's" (28 times; replay replays/P31-prompt-wrong-buttons.json); "Tight rooms: Walk inside the tight room (hold W) - Reset [R] / pad Y" (24 times; replay replays/P26-prompt-wrong-buttons.json); "A Go into Regent House" (20 times; replay replays/P07-prompt-wrong-buttons.json); "Pace: Turn right, re-centre (H), then walk down to the cobbles - Reset [R] / pad Y" (20 times; replay replays/P10-prompt-wrong-buttons.json); "A Talk to the woman on the radio at Mickey's / Through the door to The stair hall and stair to the flat / Through the do" (19 times; replay replays/P38-prompt-wrong-buttons.json); "A Leave Laverack's fish shop by the street door" (17 times; replay replays/P25-prompt-wrong-buttons.json); "A Go into the snooker hall" (16 times; replay replays/P12-prompt-wrong-buttons.json); "Pace: Run now on the wet flags (hold Shift and W) - Reset [R] / pad Y" (8 times; replay replays/P08-prompt-wrong-buttons.json); "A Leave Rita's pawn: the shop by the street door" (8 times; replay replays/P32-prompt-wrong-buttons.json); "Pace: Walk on the dry flags (hold W) - Reset [R] / pad Y" (6 times; replay replays/P03-prompt-wrong-buttons.json); "Pace: Wet flags ahead: walk in (hold W) - Reset [R] / pad Y" (6 times; replay replays/P05-prompt-wrong-buttons.json); "A Leave the snooker hall by the street door" (6 times; replay replays/P13-prompt-wrong-buttons.json); "A Leave Regent House: the hall by the street door" (6 times; replay replays/P15-prompt-wrong-buttons.json); "A Talk to Sheila Dunn (a word) / Through the door to The stair hall and stair to the flat / Through the door to Mickey's" (6 times; replay replays/P41-prompt-wrong-buttons.json); "A Talk to the woman on the radio at Mickey's (a word) / Through the door to The stair hall and stair to the flat / Throu" (6 times; replay replays/P44-prompt-wrong-buttons.json); "Camera re-centre: Press H to re-centre while walking - Reset [R] / pad Y" (6 times; replay replays/P49-prompt-wrong-buttons.json); "Camera re-centre: Turn right off the camera line while walking (hold W and D) - Reset [R] / pad Y" (6 times; replay replays/P51-prompt-wrong-buttons.json); "E Go into Laverack's" (2 times; replay replays/P21-prompt-wrong-buttons.json); "E Talk to the woman on the radio at Mickey's / Through the door to The stair hall and stair to the flat / Through the do" (1 times; replay replays/P34-prompt-wrong-buttons.json); "Tab Pick which" (1 times; replay replays/P35-prompt-wrong-buttons.json).
- How often: 1399 times in 6 scripts (walk-drill-rooms, walk-owner-list, walk-drill-pace, walk-drill-doors, walk-drill-turns, walk-drill-recentre), first at logic step 52.
- What the player was doing: Tight rooms: done properly.
- Replay: `node production/lane/playtest/playtest.mjs --replay replays/P22-prompt-wrong-buttons.json --dist DIST` (from the run folder; it plays the same presses at the same steps and stops here).

### F02. The picture is too dark to see what to do

the picture stayed too dark to play for three drawn frames: 65% near black, mean brightness 20 of 255.

![F02](pictures/P14-too-dark.jpg)

- Where: on the screen
- How often: 1 time in 1 script (walk-drill-pace), first at logic step 3051.
- What the player was doing: Pace: the door d_quay_2 (door).
- Replay: `node production/lane/playtest/playtest.mjs --replay replays/P14-too-dark.json --dist DIST` (from the run folder; it plays the same presses at the same steps and stops here).

### F03. The picture is too dark to see what to do

the picture stayed too dark to play for three drawn frames: 35% near black, mean brightness 30 of 255.

![F03](pictures/P16-too-dark.jpg)

- Where: on the screen
- How often: 1 time in 1 script (walk-drill-pace), first at logic step 3788.
- What the player was doing: Pace: the door d_quay_3 (door).
- Replay: `node production/lane/playtest/playtest.mjs --replay replays/P16-too-dark.json --dist DIST` (from the run folder; it plays the same presses at the same steps and stops here).

### F04. The picture is too dark to see what to do

the picture stayed too dark to play for three drawn frames: 26% near black, mean brightness 35 of 255.

![F04](pictures/P33-too-dark.jpg)

- Where: on the screen
- How often: 1 time in 1 script (walk-drill-rooms), first at logic step 6354.
- What the player was doing: Tight rooms: the door d_qs_5 (door).
- Replay: `node production/lane/playtest/playtest.mjs --replay replays/P33-too-dark.json --dist DIST` (from the run folder; it plays the same presses at the same steps and stops here).

### F05. A drill cannot be completed by following its cues

Tight rooms: followed every cue on the pad for 45 s and the drill never said complete (stuck at goal 3: "Turn left inside the room (hold A)").

![F05](pictures/P30-drill-not-done.jpg)

- Where: around x 130, y 16 on the map (x east, y north, metres)
- How often: 1 time in 1 script (walk-drill-rooms), first at logic step 2766.
- What the player was doing: Tight rooms: done properly.
- Replay: `node production/lane/playtest/playtest.mjs --replay replays/P30-drill-not-done.json --dist DIST` (from the run folder; it plays the same presses at the same steps and stops here).

### F06. A drill cannot be completed by following its cues

Doors and prompts: followed every cue on the pad for 45 s and the drill never said complete (stuck at goal 1: "A person and two doors are in reach under one prompt, the person first: E talks to the person; Tab (pad LB) opens the pick: choose the stair door").

![F06](pictures/P43-drill-not-done.jpg)

- Where: around x 128, y 12 on the map (x east, y north, metres)
- How often: 1 time in 1 script (walk-drill-doors), first at logic step 2773.
- What the player was doing: Doors and prompts: done properly.
- Replay: `node production/lane/playtest/playtest.mjs --replay replays/P43-drill-not-done.json --dist DIST` (from the run folder; it plays the same presses at the same steps and stops here).

## Left to the judge

These checks from the owner's list need eyes; with --no-model their pictures are kept for the judge and for him:

- the player's own man, close up (list line 9): "Look at Frank close up. Is anything broken, sunk into the ground, floating, missing, or obviously a placeholder?" ![look](keyframes/walk-owner-list-000.jpg)

## The camera, measured

- on foot (list line 7), pad: turned 434 degrees (expected 450).
- on foot (list line 8), mouse: turned 127 degrees (expected any clear turn).
- on foot in Pace, pad: turned 434 degrees (expected 450).
- on foot in Pace, mouse: turned 86 degrees (expected any clear turn).
- on foot in Turns, pad: turned 435 degrees (expected 450).
- on foot in Turns, mouse: turned 86 degrees (expected any clear turn).
- on foot in Tight rooms, pad: turned 427 degrees (expected 450).
- on foot in Tight rooms, mouse: turned 25 degrees (expected any clear turn).
- on foot in Doors and prompts, pad: turned 437 degrees (expected 450).
- on foot in Doors and prompts, mouse: turned 88 degrees (expected any clear turn).
- on foot in Camera re-centre, pad: turned 435 degrees (expected 450).
- on foot in Camera re-centre, mouse: turned 86 degrees (expected any clear turn).

## Speed (measured here on a software renderer: shown, not judged)

- walk-owner-list: logic step median 0.1 ms, worst 3.6 ms (0 over 50 ms); drawn frame median 6.6 ms, 99th 38646.2 ms, worst 38646.2 ms.
- walk-pad-check: logic step median 0 ms, worst 1.8 ms (0 over 50 ms); drawn frame median 5.2 ms, 99th 16576.6 ms, worst 16576.6 ms.
- walk-drill-pace: logic step median 0.1 ms, worst 7.8 ms (0 over 50 ms); drawn frame median 8 ms, 99th 12800.5 ms, worst 44667.7 ms.
- walk-drill-turns: logic step median 0 ms, worst 4.9 ms (0 over 50 ms); drawn frame median 5.9 ms, 99th 13113.7 ms, worst 45872 ms.
- walk-drill-rooms: logic step median 0.1 ms, worst 5 ms (0 over 50 ms); drawn frame median 5.6 ms, 99th 13010.3 ms, worst 40665.7 ms.
- walk-drill-doors: logic step median 0 ms, worst 3.7 ms (0 over 50 ms); drawn frame median 3.8 ms, 99th 24821.1 ms, worst 24821.1 ms.
- walk-drill-recentre: logic step median 0.1 ms, worst 4.2 ms (0 over 50 ms); drawn frame median 7.4 ms, 99th 22391.9 ms, worst 55927 ms.

## What was played

- walk-owner-list (pad): 4 s of game time, 37 trips; notes: list line 10: no such view "scene-light".
- walk-pad-check (pad): 2 s of game time, 0 trips.
- walk-drill-pace (pad): 85 s of game time, 586 trips.
- walk-drill-turns (pad): 111 s of game time, 576 trips; notes: Turns: could not reach the wall of Rinaldi's (best 17.1 m); Turns: could not reach a corner of Rinaldi's (best 17.1 m).
- walk-drill-rooms (pad): 135 s of game time, 1042 trips; notes: Tight rooms: could not reach a corner of Mickey's (best 8.4 m); Tight rooms: could not reach a slope of 5 in 100 (dressing mark) (best 7.0 m).
- walk-drill-doors (pad): 54 s of game time, 592 trips.
- walk-drill-recentre (pad): 102 s of game time, 648 trips.

Model layer: off.

Model cost for a run this long (estimate): 495 keyframes screened about US$6.07, up to 25 candidates judged about US$1.18, the verdict about US$0.04, free play about US$0.71 a minute; about US$9.42 in all with three minutes of free play (the layer stops itself at its budget).
