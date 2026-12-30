# Can GPT-6.3 Astra stand in for the owner's ear? (30 December 2026, his "Go" of 17:00)

He has answered 22 questions about voices in three rounds (28, 29, 30 December). Astra gets the same clips and the same questions, blind, each in two orders. If it hears like him, it sorts out the weak voices before he listens; the last word stays his.

- `items.json`, `clips/`: what Astra gets. `key.json`: his picks and what each clip is; only `score.py` reads it.
- `python3 ../astra-trial-2026-12-21/tools/check_openai.py`, then `python3 astra_ears.py`, then `python3 score.py`.
- Money: his prepaid credit, about US$3.23 left; this test stops itself at US$0.95. No top-up.

Marks, fixed before the first question: picks like him 11 or more of 16 (by chance about 5); his pick among its first two 7 or more of 8; the same answer in both orders four fifths; age 4 or more of 6. First and second met: a sieve. Only the first: a second opinion, no sieve. First missed: dropped.

STAND, 30 December, 17:05: NOT RUN. OpenAI refused the first question: "You have no credits remaining" (HTTP 429, credit_balance_exhausted). SPEND.json had US$3.23 left by our own count, so our count or the use of the key was wrong. Cost of this try: nothing. The material works with any model that hears sound: only ask() in astra_ears.py changes. No top-up is asked for (his word of 21 December).

GEMINI, 30 December, 17:12 to 17:22, in the owner's Chrome (Helium, thinking High, temporary chats, free; Neon and Carbon are locked in his plan): gemini/RESULT.md. Picks like him 7.5 of 16 (mark 11): MISSED. His pick among its first two 7.5 of 8 (chance about 5): met. The same answer when the order is turned round 10 of 17 (mark 14): missed. Ages 2.5 of 6: missed. It cannot tell the real reader from our voice (3 of 6). By the marks: no stand-in for his ear. What it can do: throw out the worst. Difference to the plan for Astra: one file a question with beeps, five or six questions a message.

ASTRA, SECOND GO, 30 December, 18:05: he has put US$10 on the account ("Topped up the openai account w 10 dollars. Lets do the test again w astra", 18:00). Same clips, questions, marks and cap. One change, fixed before the first question: Gemini thought on High, so Astra thinks on high too if the whole stays under the cap (five questions first, to see the price); if not, medium, and that is then said beside the result. Astra still has the easier form (every clip a file of its own, one question a message): the comparison leans towards Astra, not against it.

ASTRA, RESULT, 30 December, 18:05 (RESULT.md): all 46 asked on high, US$0.33. Picks like him 10.5 of 16 (mark 11): MISSED by half a point, so by the rule no stand-in and no sieve. Against Gemini 7.5. His pick among its first two 6 of 8 (Gemini 7.5). The same answer in both orders 20 of 23, on Gemini's 17 questions 15 (Gemini 10). Ages 2.5 of 6, never more than one step from his (both take a voice for 58 that he calls a bit too young). Seen afterwards, not a mark: real reader against our voice 6 of 6 turns (Gemini 3 of 6); new voice against today's 7 of 8 (Gemini 4 of 8); it misses where two of our own voices lie close together (small and big model, six questions, 3 right), and it never says "none", although he did once.
The clean check: rita4/ (voices nobody had judged yet), asked before he has answered.
