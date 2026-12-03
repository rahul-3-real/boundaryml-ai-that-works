# Corrected: Node doesn't load .env; Bun does

Asked where `process.env.OPENROUTER_API_KEY` comes from in their `chat.js`, they answered that "in node, the .env is loaded using process.env". In fact `process.env` only holds the environment variables the process started with. Their code worked because they run it with **Bun**, which loads `.env` automatically. Plain Node needs `node --env-file=.env` (or the key exported in the shell). Re-tested in the Lesson 3 warm-up.

Also from the same check: they read Python well. They correctly explained `["key"]` vs. dot access, `[-1]`, and `result.usage?.promptTokens` as the JS twin of `x if x else None`. They didn't say whether `history + [...]` mutates `history` (it doesn't), so probe that again.
