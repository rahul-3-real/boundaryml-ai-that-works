# Concepts solid; the learner chose understanding code over writing it

Evidence: they completed Lesson 2 and got all quiz questions right on the first try in both lessons. Their working code is in `my-work/02-first-call/` (bun + uv versions, using DeepSeek via OpenRouter, keys in git-ignored `.env` files loaded by Bun and by `python-dotenv`). The Python was written by an LLM. The JS was assembled with Lesson 1 as a syntax reference. They said: "I have understood the concept, the problem is in syntax, mostly … mostly I'll write code using a LLM, so I think we should focus on learning the topics, but understanding the code is very important."

**Implications:**
- Stop asking for code from memory. The skill to train is **reading LLM-written code**: predicting output, explaining lines, spotting bugs, and judging whether code does what was asked. This matches the show's "No Vibes Allowed" theme and Stage 5.
- First-try quiz scores suggest the quizzes measure fluency. Make them harder: scenario and code-reading questions, with distractors that are plausible bugs.
- Use their own LLM-written code as reading material when possible.
- Known Python-reading gaps to watch: dict access `d["k"]` vs. attribute access `obj.k`, `list + [x]` as the non-mutating spread, negative indexing `[-1]`, `def`, f-strings.
