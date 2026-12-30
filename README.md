# Ears: GPT-6.3 Astra listens for the voice job

Branch `ears` of a private repository. The voice job on the PC puts a question here, a small cloud session (environment "ledger", where the OpenAI key is attached) asks Astra and puts the answer beside it.

- `ask.py` (PC side): `python ask.py order NAME --who "..." --words "..." A.mp3 B.mp3 C.mp3 D.mp3` or `pair`, `room`. It pushes the question, waits, prints the answer.
- `serve.py` (cloud side): answers what lies in `ask/`, writes `answer/NAME.json`, keeps `spent.json`. It stops at the cap.
- `STOP`: the file that ends the cloud side.
- Clips: mp3, 96 kbit/s mono is enough, at most 30 seconds each. Only our own voices and recordings that are free (public domain, CC0, CC BY). Never a clip out of a film, a game or a broadcast.

What is known about this ear (30 December, against the owner's 22 answers): 10.5 of 16 picks like him; a real reader against our voice 6 of 6; steady 20 of 23 when the order is turned; hears for 58 what he calls a bit too young; weak where two voices of ours lie close; says "none" when it is asked to be strict. Rita, round 4, new to both: he took the clip that Astra had first by its mean place, both said "still not right".
