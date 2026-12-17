# The Driving yard: NOT YET

Build dbcf9c758fbb, seed 1990, 2026-12-17 08:23 UTC. 7 checklist scripts played through the game's test door; 34821 logic steps (9.7 minutes of game time).

Why not yet: 39 machine-check faults. Each is below with one picture, where, how often, and how to replay it.

The model judge did not run (--no-model): how the game looks (placeholder parts, ugly or confusing pictures) is not judged in this report. The pictures it would judge are listed under "Left to the judge".

## Faults found by the machine checks

### F01. The cab sinks into the ground

a wheel of the cab is 0.15 m under the drawn ground (the land).

![F01](pictures/P11-cab-under-ground.jpg)

- Where: around x 87, y 62 on the map (x east, y north, metres)
- How often: 1306 times in 2 scripts (drive-owner-list, drive-edges), first at logic step 651; worst 2.50 m.
- What the player was doing: list line 11: 17 Dec: the mouse on the keyboard must turn the camera round the car too.
- Replay: `node production/lane/playtest/playtest.mjs --replay replays/P11-cab-under-ground.json --dist DIST` (from the run folder; it plays the same presses at the same steps and stops here).

### F02. The cab sinks into the ground

a wheel of the cab is 0.16 m under the drawn ground (the land).

![F02](pictures/P38-cab-under-ground.jpg)

- Where: around x 80, y 35 on the map (x east, y north, metres)
- How often: 702 times in 1 script (drive-edges), first at logic step 11534; worst 1.93 m.
- What the player was doing: a slope of 3 in 100 (the land) (slope), head-on at full throttle.
- Replay: `node production/lane/playtest/playtest.mjs --replay replays/P38-cab-under-ground.json --dist DIST` (from the run folder; it plays the same presses at the same steps and stops here).

### F03. The cab sinks into the ground

a wheel of the cab is 0.45 m under the drawn ground (the land).

![F03](pictures/P27-cab-under-ground.jpg)

- Where: around x 29, y 147 on the map (x east, y north, metres)
- How often: 341 times in 1 script (drive-edges), first at logic step 711; worst 1.08 m.
- What the player was doing: the yard's north edge (yard edge), head-on at full throttle.
- Replay: `node production/lane/playtest/playtest.mjs --replay replays/P27-cab-under-ground.json --dist DIST` (from the run folder; it plays the same presses at the same steps and stops here).

### F04. The cab sinks into the ground

a wheel of the cab is 0.15 m under the drawn ground (the land).

![F04](pictures/P26-cab-under-ground.jpg)

- Where: around x 34, y 130 on the map (x east, y north, metres)
- How often: 339 times in 1 script (drive-edges), first at logic step 681; worst 0.44 m.
- What the player was doing: the yard's north edge (yard edge), head-on at full throttle.
- Replay: `node production/lane/playtest/playtest.mjs --replay replays/P26-cab-under-ground.json --dist DIST` (from the run folder; it plays the same presses at the same steps and stops here).

### F05. The cab sinks into the ground

a wheel of the cab is 0.54 m under the drawn ground (the land).

![F05](pictures/P32-cab-under-ground.jpg)

- Where: around x -79, y 64 on the map (x east, y north, metres)
- How often: 327 times in 1 script (drive-edges), first at logic step 4864; worst 0.57 m.
- What the player was doing: the yard's west edge (yard edge), head-on at full throttle.
- Replay: `node production/lane/playtest/playtest.mjs --replay replays/P32-cab-under-ground.json --dist DIST` (from the run folder; it plays the same presses at the same steps and stops here).

### F06. The cab sinks into the ground

a wheel of the cab is 2.50 m under the drawn ground (the land).

![F06](pictures/P35-cab-under-ground.jpg)

- Where: around x 94, y 120 on the map (x east, y north, metres)
- How often: 124 times in 1 script (drive-edges), first at logic step 6928; worst 2.50 m.
- What the player was doing: the yard's east edge (yard edge), head-on at full throttle.
- Replay: `node production/lane/playtest/playtest.mjs --replay replays/P35-cab-under-ground.json --dist DIST` (from the run folder; it plays the same presses at the same steps and stops here).

### F07. The cab sinks into the ground

a wheel of the cab is 0.59 m under the drawn ground (the land).

![F07](pictures/P29-cab-under-ground.jpg)

- Where: around x -58, y 83 on the map (x east, y north, metres)
- How often: 114 times in 1 script (drive-edges), first at logic step 4737; worst 0.62 m.
- What the player was doing: the yard's west edge (yard edge), head-on at full throttle.
- Replay: `node production/lane/playtest/playtest.mjs --replay replays/P29-cab-under-ground.json --dist DIST` (from the run folder; it plays the same presses at the same steps and stops here).

### F08. The cab sinks into the ground

a wheel of the cab is 0.17 m under the drawn ground (the land).

![F08](pictures/P34-cab-under-ground.jpg)

- Where: around x 89, y 83 on the map (x east, y north, metres)
- How often: 109 times in 1 script (drive-edges), first at logic step 6786; worst 2.50 m.
- What the player was doing: the yard's east edge (yard edge), head-on at full throttle.
- Replay: `node production/lane/playtest/playtest.mjs --replay replays/P34-cab-under-ground.json --dist DIST` (from the run folder; it plays the same presses at the same steps and stops here).

### F09. The cab sinks into the ground

a wheel of the cab is 0.82 m under the drawn ground (the land).

![F09](pictures/P37-cab-under-ground.jpg)

- Where: around x 61, y 144 on the map (x east, y north, metres)
- How often: 103 times in 1 script (drive-edges), first at logic step 7074; worst 0.96 m.
- What the player was doing: the yard's east edge (yard edge), head-on at full throttle.
- Replay: `node production/lane/playtest/playtest.mjs --replay replays/P37-cab-under-ground.json --dist DIST` (from the run folder; it plays the same presses at the same steps and stops here).

### F10. The cab sinks into the ground

a wheel of the cab is 0.16 m under the drawn ground (the land).

![F10](pictures/P28-cab-under-ground.jpg)

- Where: around x -37, y 84 on the map (x east, y north, metres)
- How often: 67 times in 1 script (drive-edges), first at logic step 4673; worst 0.59 m.
- What the player was doing: the yard's west edge (yard edge), head-on at full throttle.
- Replay: `node production/lane/playtest/playtest.mjs --replay replays/P28-cab-under-ground.json --dist DIST` (from the run folder; it plays the same presses at the same steps and stops here).

### F11. The cab sinks into the ground

a wheel of the cab is 1.06 m under the drawn ground (the land).

![F11](pictures/P36-cab-under-ground.jpg)

- Where: around x 81, y 138 on the map (x east, y north, metres)
- How often: 29 times in 1 script (drive-edges), first at logic step 7048; worst 1.06 m.
- What the player was doing: the yard's east edge (yard edge), head-on at full throttle.
- Replay: `node production/lane/playtest/playtest.mjs --replay replays/P36-cab-under-ground.json --dist DIST` (from the run folder; it plays the same presses at the same steps and stops here).

### F12. The cab sinks into the ground

a wheel of the cab is 0.57 m under the drawn ground (the land).

![F12](pictures/P33-cab-under-ground.jpg)

- Where: around x -76, y 77 on the map (x east, y north, metres)
- How often: 22 times in 1 script (drive-edges), first at logic step 5181; worst 0.59 m.
- What the player was doing: the yard's west edge: backing away.
- Replay: `node production/lane/playtest/playtest.mjs --replay replays/P33-cab-under-ground.json --dist DIST` (from the run folder; it plays the same presses at the same steps and stops here).

### F13. The cab sinks into the ground

a wheel of the cab is 0.57 m under the drawn ground (the land).

![F13](pictures/P31-cab-under-ground.jpg)

- Where: around x -73, y 72 on the map (x east, y north, metres)
- How often: 21 times in 1 script (drive-edges), first at logic step 4845; worst 0.57 m.
- What the player was doing: the yard's west edge (yard edge), head-on at full throttle.
- Replay: `node production/lane/playtest/playtest.mjs --replay replays/P31-cab-under-ground.json --dist DIST` (from the run folder; it plays the same presses at the same steps and stops here).

### F14. The camera jumps

the camera jumped 4.1 m between two frames.

![F14](pictures/P30-camera-jump.jpg)

- Where: on the screen
- How often: 3 times in 1 script (drive-edges), first at logic step 4763.
- What the player was doing: the yard's west edge (yard edge), head-on at full throttle.
- Replay: `node production/lane/playtest/playtest.mjs --replay replays/P30-camera-jump.json --dist DIST` (from the run folder; it plays the same presses at the same steps and stops here).

### F15. The camera goes inside a wall or building

the camera stands inside the building the smoke house.

![F15](pictures/P40-camera-in-solid.jpg)

- Where: around x 8, y 21 on the map (x east, y north, metres)
- How often: 7 times in 1 script (drive-edges), first at logic step 22476.
- What the player was doing: the wall of the landing shelter (building), tail first at low speed.
- Replay: `node production/lane/playtest/playtest.mjs --replay replays/P40-camera-in-solid.json --dist DIST` (from the run folder; it plays the same presses at the same steps and stops here).

### F16. The camera goes inside a wall or building

the camera stands inside the building the snooker hall.

![F16](pictures/P39-camera-in-solid.jpg)

- Where: around x 23, y 22 on the map (x east, y north, metres)
- How often: 6 times in 1 script (drive-edges), first at logic step 20189.
- What the player was doing: the wall of the snooker hall (building), tail first at low speed.
- Replay: `node production/lane/playtest/playtest.mjs --replay replays/P39-camera-in-solid.json --dist DIST` (from the run folder; it plays the same presses at the same steps and stops here).

### F17. The camera does not answer the right stick

in the cab at rest (list line 9): the right stick held 2 s turned the camera 0 degrees round the cab (the game's own look rate gives about 298).

![F17](pictures/P08-camera-ignores-stick.jpg)

- Where: around x 23, y 42 on the map (x east, y north, metres)
- How often: 1 time in 1 script (drive-owner-list), first at logic step 161.
- What the player was doing: list line 9: 17 Dec: the right stick did not move the camera in the cab.
- Replay: `node production/lane/playtest/playtest.mjs --replay replays/P08-camera-ignores-stick.json --dist DIST` (from the run folder; it plays the same presses at the same steps and stops here).

### F18. The camera does not answer the right stick

in the cab while driving (list line 10): the right stick held 4 s turned the camera 9 degrees round the cab (the game's own look rate gives about 596).

![F18](pictures/P09-camera-ignores-stick.jpg)

- Where: around x 58, y 68 on the map (x east, y north, metres)
- How often: 1 time in 1 script (drive-owner-list), first at logic step 492.
- What the player was doing: list line 10: 17 Dec: he expects a full 360 degree orbit round the car with the right stick.
- Replay: `node production/lane/playtest/playtest.mjs --replay replays/P09-camera-ignores-stick.json --dist DIST` (from the run folder; it plays the same presses at the same steps and stops here).

### F19. The camera does not answer the right stick

in the cab at rest: the right stick held 2 s turned the camera 0 degrees round the cab (the game's own look rate gives about 298).

![F19](pictures/P17-camera-ignores-stick.jpg)

- Where: around x 23, y 42 on the map (x east, y north, metres)
- How often: 1 time in 1 script (drive-camera), first at logic step 155.
- What the player was doing: camera: right stick at rest in the cab.
- Replay: `node production/lane/playtest/playtest.mjs --replay replays/P17-camera-ignores-stick.json --dist DIST` (from the run folder; it plays the same presses at the same steps and stops here).

### F20. The camera does not answer the right stick

in the cab while driving: the right stick held 3 s turned the camera 10 degrees round the cab (the game's own look rate gives about 447).

![F20](pictures/P18-camera-ignores-stick.jpg)

- Where: around x 43, y 66 on the map (x east, y north, metres)
- How often: 1 time in 1 script (drive-camera), first at logic step 426.
- What the player was doing: camera: right stick while driving, all the way round.
- Replay: `node production/lane/playtest/playtest.mjs --replay replays/P18-camera-ignores-stick.json --dist DIST` (from the run folder; it plays the same presses at the same steps and stops here).

### F21. The camera does not answer the right stick

in the cab: the right stick up and down did not raise or lower the camera at all.

![F21](pictures/P20-camera-ignores-stick.jpg)

- Where: around x 58, y 71 on the map (x east, y north, metres)
- How often: 1 time in 1 script (drive-camera), first at logic step 638.
- What the player was doing: camera: right stick up and down.
- Replay: `node production/lane/playtest/playtest.mjs --replay replays/P20-camera-ignores-stick.json --dist DIST` (from the run folder; it plays the same presses at the same steps and stops here).

### F22. The camera does not answer the mouse

in the cab at rest: dragging the mouse 700 pixels turned the camera 0 degrees.

![F22](pictures/P21-camera-ignores-mouse.jpg)

- Where: around x 59, y 71 on the map (x east, y north, metres)
- How often: 2 times in 1 script (drive-camera), first at logic step 645.
- What the player was doing: camera: the mouse in the cab.
- Replay: `node production/lane/playtest/playtest.mjs --replay replays/P21-camera-ignores-mouse.json --dist DIST` (from the run folder; it plays the same presses at the same steps and stops here).

### F23. The camera does not answer the mouse

in the cab while driving (list line 11): dragging the mouse 700 pixels turned the camera 1 degrees.

![F23](pictures/P12-camera-ignores-mouse.jpg)

- Where: around x 81, y 66 on the map (x east, y north, metres)
- How often: 1 time in 1 script (drive-owner-list), first at logic step 681.
- What the player was doing: list line 11: 17 Dec: the mouse on the keyboard must turn the camera round the car too.
- Replay: `node production/lane/playtest/playtest.mjs --replay replays/P12-camera-ignores-mouse.json --dist DIST` (from the run folder; it plays the same presses at the same steps and stops here).

### F24. The camera cannot go all the way round

in the cab while driving (list line 10): holding the right stick for 4 s never took the camera all the way round (9 of 360 degrees).

![F24](pictures/P10-camera-no-full-turn.jpg)

- Where: around x 58, y 68 on the map (x east, y north, metres)
- How often: 1 time in 1 script (drive-owner-list), first at logic step 493.
- What the player was doing: list line 10: 17 Dec: he expects a full 360 degree orbit round the car with the right stick.
- Replay: `node production/lane/playtest/playtest.mjs --replay replays/P10-camera-no-full-turn.json --dist DIST` (from the run folder; it plays the same presses at the same steps and stops here).

### F25. The camera cannot go all the way round

in the cab while driving: holding the right stick for 3 s never took the camera all the way round (10 of 360 degrees).

![F25](pictures/P19-camera-no-full-turn.jpg)

- Where: around x 43, y 66 on the map (x east, y north, metres)
- How often: 1 time in 1 script (drive-camera), first at logic step 427.
- What the player was doing: camera: right stick while driving, all the way round.
- Replay: `node production/lane/playtest/playtest.mjs --replay replays/P19-camera-no-full-turn.json --dist DIST` (from the run folder; it plays the same presses at the same steps and stops here).

### F26. The screen names the wrong buttons

on the pad, the screen says "Driving yard - Reset [R] / pad Y" (a keyboard key or an Xbox button, not the DualSense's).

![F26](pictures/P05-prompt-wrong-buttons.jpg)

- Where: on the screen; the words "Driving yard - Reset [R] / pad Y"
- Also the owner's list: line 7: 17 Dec.
- How often: 234 times in 7 scripts (drive-owner-list, drive-basics-pad, drive-basics-keys, drive-camera, drive-out-and-in, drive-pause-save-mash, drive-edges), first at logic step 34.
- What the player was doing: list line 9: 17 Dec: the right stick did not move the camera in the cab.
- Replay: `node production/lane/playtest/playtest.mjs --replay replays/P05-prompt-wrong-buttons.json --dist DIST` (from the run folder; it plays the same presses at the same steps and stops here).

### F27. The screen names the wrong buttons

on the pad, the screen says "A Get out" (a keyboard key or an Xbox button, not the DualSense's).

![F27](pictures/P07-prompt-wrong-buttons.jpg)

- Where: on the screen; the words "A Get out"
- How often: 67 times in 6 scripts (drive-owner-list, drive-basics-pad, drive-camera, drive-out-and-in, drive-pause-save-mash, drive-edges), first at logic step 50.
- What the player was doing: list line 9: 17 Dec: the right stick did not move the camera in the cab.
- Replay: `node production/lane/playtest/playtest.mjs --replay replays/P07-prompt-wrong-buttons.json --dist DIST` (from the run folder; it plays the same presses at the same steps and stops here).

### F28. The screen names the wrong buttons

on the pad, the screen says "E Get out" (a keyboard key or an Xbox button, not the DualSense's).

![F28](pictures/P04-prompt-wrong-buttons.jpg)

- Where: on the screen; the words "E Get out"
- How often: 6 times in 6 scripts (drive-owner-list, drive-basics-pad, drive-camera, drive-out-and-in, drive-pause-save-mash, drive-edges), first at logic step 34.
- What the player was doing: list line 9: 17 Dec: the right stick did not move the camera in the cab.
- Replay: `node production/lane/playtest/playtest.mjs --replay replays/P04-prompt-wrong-buttons.json --dist DIST` (from the run folder; it plays the same presses at the same steps and stops here).

### F29. The screen names the wrong buttons

on the pad, the screen says "A Get in car two, by the driver's door" (a keyboard key or an Xbox button, not the DualSense's).

![F29](pictures/P25-prompt-wrong-buttons.jpg)

- Where: on the screen; the words "A Get in car two, by the driver's door"
- How often: 1 time in 1 script (drive-pause-save-mash), first at logic step 855.
- What the player was doing: mash every button.
- Replay: `node production/lane/playtest/playtest.mjs --replay replays/P25-prompt-wrong-buttons.json --dist DIST` (from the run folder; it plays the same presses at the same steps and stops here).

### F30. Plain boxes inside the cab (placeholder parts)

6 plain boxes (eight corners, no shape) stand inside the cab where a player sees them through the windows: 0.42 x 0.2 x 1.39 m; 0.12 x 0.6 x 0.48 m; 0.09 x 0.16 x 0.24 m; 0.12 x 0.6 x 0.48 m; 0.09 x 0.16 x 0.24 m; 0.12 x 0.5 x 1.29 m.

![F30](pictures/P22-placeholder-boxes.jpg)

- Where: on the screen; the words "plain boxes inside the cab"
- How often: 3 times in 3 scripts (drive-out-and-in, drive-pause-save-mash, drive-edges), first at logic step 34.
- What the player was doing: get out on flat ground (pad).
- Replay: `node production/lane/playtest/playtest.mjs --replay replays/P22-placeholder-boxes.json --dist DIST` (from the run folder; it plays the same presses at the same steps and stops here).

### F31. Plain boxes inside the cab (placeholder parts)

6 plain boxes (eight corners, no shape) stand inside the cab where a player sees them through the windows: 0.42 x 0.2 x 1.39 m; 0.12 x 0.6 x 0.48 m; 0.09 x 0.16 x 0.24 m; 0.12 x 0.6 x 0.48 m; 0.09 x 0.16 x 0.24 m; 0.12 x 0.5 x 1.29 m.

![F31](pictures/P01-placeholder-boxes.jpg)

- Where: on the screen
- How often: 1 time in 1 script (drive-owner-list), first at logic step 34.
- What the player was doing: list line 9: 17 Dec: the right stick did not move the camera in the cab.
- Replay: `node production/lane/playtest/playtest.mjs --replay replays/P01-placeholder-boxes.json --dist DIST` (from the run folder; it plays the same presses at the same steps and stops here).

### F32. Plain boxes inside the cab (placeholder parts)

6 plain boxes (eight corners, no shape) stand inside the cab where a player sees them through the windows: 0.42 x 0.2 x 1.39 m; 0.12 x 0.6 x 0.48 m; 0.09 x 0.16 x 0.24 m; 0.12 x 0.6 x 0.48 m; 0.09 x 0.16 x 0.24 m; 0.12 x 0.5 x 1.29 m.

![F32](pictures/P14-placeholder-boxes.jpg)

- Where: on the screen
- How often: 1 time in 1 script (drive-basics-pad), first at logic step 34.
- What the player was doing: pad: throttle, steer, brake, reverse, handbrake.
- Replay: `node production/lane/playtest/playtest.mjs --replay replays/P14-placeholder-boxes.json --dist DIST` (from the run folder; it plays the same presses at the same steps and stops here).

### F33. Plain boxes inside the cab (placeholder parts)

6 plain boxes (eight corners, no shape) stand inside the cab where a player sees them through the windows: 0.42 x 0.2 x 1.39 m; 0.12 x 0.6 x 0.48 m; 0.09 x 0.16 x 0.24 m; 0.12 x 0.6 x 0.48 m; 0.09 x 0.16 x 0.24 m; 0.12 x 0.5 x 1.29 m.

![F33](pictures/P15-placeholder-boxes.jpg)

- Where: on the screen
- How often: 1 time in 1 script (drive-basics-keys), first at logic step 24.
- What the player was doing: keys: W A S D, Space.
- Replay: `node production/lane/playtest/playtest.mjs --replay replays/P15-placeholder-boxes.json --dist DIST` (from the run folder; it plays the same presses at the same steps and stops here).

### F34. Plain boxes inside the cab (placeholder parts)

6 plain boxes (eight corners, no shape) stand inside the cab where a player sees them through the windows: 0.42 x 0.2 x 1.39 m; 0.12 x 0.6 x 0.48 m; 0.09 x 0.16 x 0.24 m; 0.12 x 0.6 x 0.48 m; 0.09 x 0.16 x 0.24 m; 0.12 x 0.5 x 1.29 m.

![F34](pictures/P16-placeholder-boxes.jpg)

- Where: on the screen
- How often: 1 time in 1 script (drive-camera), first at logic step 34.
- What the player was doing: camera: right stick at rest in the cab.
- Replay: `node production/lane/playtest/playtest.mjs --replay replays/P16-placeholder-boxes.json --dist DIST` (from the run folder; it plays the same presses at the same steps and stops here).

### F35. A flat black slab on the cab (placeholder part)

flat near-black faces of 1.25 m2 in all stand low at the cab's rear, down to 0.19 m above the ground (a slab under the bumper, not a shaped part).

![F35](pictures/P02-placeholder-slab.jpg)

- Where: on the screen; the words "the slab at the cab's rear"
- How often: 7 times in 7 scripts (drive-owner-list, drive-basics-pad, drive-basics-keys, drive-camera, drive-out-and-in, drive-pause-save-mash, drive-edges), first at logic step 34.
- What the player was doing: list line 9: 17 Dec: the right stick did not move the camera in the cab.
- Replay: `node production/lane/playtest/playtest.mjs --replay replays/P02-placeholder-slab.json --dist DIST` (from the run folder; it plays the same presses at the same steps and stops here).

### F36. A flat black slab on the cab (placeholder part)

flat near-black faces of 0.63 m2 in all stand low at the cab's front, down to 0.19 m above the ground (a slab under the bumper, not a shaped part).

![F36](pictures/P03-placeholder-slab.jpg)

- Where: on the screen; the words "the slab at the cab's front"
- How often: 7 times in 7 scripts (drive-owner-list, drive-basics-pad, drive-basics-keys, drive-camera, drive-out-and-in, drive-pause-save-mash, drive-edges), first at logic step 34.
- What the player was doing: list line 9: 17 Dec: the right stick did not move the camera in the cab.
- Replay: `node production/lane/playtest/playtest.mjs --replay replays/P03-placeholder-slab.json --dist DIST` (from the run folder; it plays the same presses at the same steps and stops here).

### F37. Frank cannot get out of the cab

on flat ground: on the pad (the prompt shows "[A] Get out"), pressing Cross, where the prompt's Xbox "A" sits on a DualSense; then Triangle, the DualSense's usual get-out button (it moved the cab instead: a Reset?) did not get Frank out of the cab.

![F37](pictures/P13-cannot-get-out.jpg)

- Where: around x 23, y 42 on the map (x east, y north, metres)
- How often: 1 time in 1 script (drive-owner-list), first at logic step 996.
- What the player was doing: list line 13: getting out of the cab by the pad, as the prompt shows.
- Replay: `node production/lane/playtest/playtest.mjs --replay replays/P13-cannot-get-out.json --dist DIST` (from the run folder; it plays the same presses at the same steps and stops here).

### F38. Frank cannot get out of the cab

on flat ground: on the pad (the prompt shows "[E] Get out"), pressing Triangle, the DualSense's usual get-out button did not get Frank out of the cab.

![F38](pictures/P23-cannot-get-out.jpg)

- Where: around x 23, y 42 on the map (x east, y north, metres)
- How often: 1 time in 1 script (drive-out-and-in), first at logic step 111.
- What the player was doing: get out on flat ground (pad).
- Replay: `node production/lane/playtest/playtest.mjs --replay replays/P23-cannot-get-out.json --dist DIST` (from the run folder; it plays the same presses at the same steps and stops here).

### F39. Frank cannot get out of the cab

on flat ground: on the keyboard (the prompt shows "[A] Get out"), pressing the key the prompt shows (A) did not get Frank out of the cab.

![F39](pictures/P24-cannot-get-out.jpg)

- Where: around x 23, y 42 on the map (x east, y north, metres)
- How often: 1 time in 1 script (drive-out-and-in), first at logic step 184.
- What the player was doing: get out on flat ground (keys).
- Replay: `node production/lane/playtest/playtest.mjs --replay replays/P24-cannot-get-out.json --dist DIST` (from the run folder; it plays the same presses at the same steps and stops here).

## Left to the judge

These checks from the owner's list need eyes; with --no-model their pictures are kept for the judge and for him:

- 17 Dec: a black slab under the cab's rear bumper (list line 15): "Is anything dark or slab-like hanging under the rear bumper, down to the ground? Describe what is under the rear bumper." ![look](keyframes/drive-owner-list-000.jpg)
- 17 Dec: grey placeholder boxes on the back seat (list line 16): "Look through the side windows at the seats. Is anything on or by the back seat a plain grey box or a placeholder rather than a real seat, cushion or object?" ![look](keyframes/drive-owner-list-001.jpg)
- the cab as a player walks round it (list line 17): "Look at the whole cab from the side. Is anything broken, floating, sunk, missing, or obviously a placeholder?" ![look](keyframes/drive-owner-list-002.jpg)

## The camera, measured

- in the cab at rest (list line 9), pad: turned 0 degrees (expected 298).
- in the cab while driving (list line 10), pad: turned 9 degrees (expected 596).
- in the cab while driving (list line 11), mouse: turned 1 degrees (expected any clear turn).
- in the cab at rest, pad: turned 0 degrees (expected 298).
- in the cab while driving, pad: turned 10 degrees (expected 447).
- in the cab, right stick up then down, pad: camera heights 1.8, 1.8, 1.8 m.
- in the cab at rest, mouse: turned 0 degrees (expected any clear turn).
- in the cab while driving, mouse: turned 0 degrees (expected any clear turn).

## Speed (measured here on a software renderer: shown, not judged)

- drive-owner-list: logic step median 0.1 ms, worst 34.4 ms (0 over 50 ms); drawn frame median 88.4 ms, 99th 1708.6 ms, worst 1708.6 ms.
- drive-basics-pad: logic step median 0.2 ms, worst 9.8 ms (0 over 50 ms); drawn frame median 621.8 ms, 99th 1479.4 ms, worst 1479.4 ms.
- drive-basics-keys: logic step median 0.2 ms, worst 10.4 ms (0 over 50 ms); drawn frame median 515.6 ms, 99th 1493.7 ms, worst 1493.7 ms.
- drive-camera: logic step median 0.2 ms, worst 13.9 ms (0 over 50 ms); drawn frame median 496.4 ms, 99th 2681.6 ms, worst 2681.6 ms.
- drive-out-and-in: logic step median 0.3 ms, worst 10.6 ms (0 over 50 ms); drawn frame median 809 ms, 99th 1682.9 ms, worst 1682.9 ms.
- drive-pause-save-mash: logic step median 0.1 ms, worst 7.8 ms (0 over 50 ms); drawn frame median 572.6 ms, 99th 2596.5 ms, worst 2596.5 ms.
- drive-edges: logic step median 0.1 ms, worst 14.2 ms (0 over 50 ms); drawn frame median 687.6 ms, 99th 1446.6 ms, worst 1638.1 ms.

## What was played

- drive-owner-list (pad): 27 s of game time, 348 trips; notes: could not get out for an on-foot camera check.
- drive-basics-pad (pad): 17 s of game time, 22 trips.
- drive-basics-keys (keyboard): 14 s of game time, 15 trips.
- drive-camera (pad): 12 s of game time, 31 trips.
- drive-out-and-in (pad): 47 s of game time, 45 trips.
- drive-pause-save-mash (pad): 23 s of game time, 20 trips.
- drive-edges (pad): 440 s of game time, 3715 trips; notes: could not reach the run-up to a slope of 7 in 100 (flags 3) (best 26 m away); could not reach the run-up to the kerb of The Quay (best 26 m away); could not reach the run-up to the kerb of Quay Street (best 15 m away); could not reach the run-up to the sea quay (west) (best 13 m away); could not reach the run-up to the sea quay (west) (best 13 m away).

Edges driven at (from the map data and the drawn ground): the yard's north edge [yard edge]; the yard's south edge [yard edge]; the yard's west edge [yard edge]; the yard's east edge [yard edge]; a slope of 7 in 100 (flags 3) [slope]; a slope of 6 in 100 (flags 8) [slope]; a slope of 3 in 100 (the land) [slope]; ground 0.45 m above the yard (setts 68) [rise]; ground 0.42 m above the yard (the land) [rise]; the kerb of The Quay [kerb]; the kerb of Quay Street [kerb]; the wall of the snooker hall [building]; the wall of the landing shelter [building]; the sea quay (west) [water edge]; a lamp post (lamp_quay_road_1) [thing]; a lamp post (lamp_quay_road_2) [thing].

Model layer: off.

Model cost for a run this long (estimate): 583 keyframes screened about US$7.15, up to 25 candidates judged about US$1.18, the verdict about US$0.04, free play about US$0.71 a minute; about US$10.5 in all with three minutes of free play (the layer stops itself at its budget).
