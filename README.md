# LEDGER reading material (private)

Private reading material for LEDGER's builders, Fable's, Opus's and Flash's alike. Never public, never copied into the game or into jsab258/ledger.

- saltline/saltline.html: the source of Saltline (https://claude.ai/artifact/2UXyB49DrVHFfhTMdNDFTA), someone else's page, saved 16 Dec 2026 (version 1794338335-9e18, 1,423,413 bytes). Data to learn from: its methods, never its code. Kept here because reading that page from an unattended session can wait for an approval nobody can give (the lost night of 15 to 16 Dec 2026); his pick 2A of 16 Dec 09:52.
- ready-start/art/: the 13 picture and rig files of the game's ready-made start (the same files the build's step 0 reads from the prototype's page, https://claude.ai/artifact/XYNhFAFNxTtNQN9yYjYh3A), so a session outside the cloud build (the second account's, 17 Dec 2026) can build the game with `node build.mjs --ready-start DIR` without the Artifact tool: DIR holds art/ (these files) and wasm/one-sim.wasm (from the game repo's harness/ready-start/). Checked against harness/ready-start.json by tools/lane/build/ready_start.py.
- playtest-runs/2026-12-17/: the AI playtester's first runs (machine layer, build dbcf9c758fbb, through B2): the Driving yard and the walking lab, each REPORT.md, faults.json, replays/ (exact presses to reproduce each fault) and pictures/. Inputs for the B1 and B2 fixes.
