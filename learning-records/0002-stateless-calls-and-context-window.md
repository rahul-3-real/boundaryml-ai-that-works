# Understands stateless calls and token cost; corrected two context-window misconceptions

Evidence: in their Lesson 1 explanation they correctly said the whole history is re-sent on every request, that every token counts, and that cost grows with chat length. They also held two misconceptions, now corrected with docs: (1) "the context window increases", when in fact the window is a fixed size per model and what grows is how much of it is used; (2) "the API drops the oldest messages automatically when the limit is exceeded", when in fact the API returns an error and trimming is the app's job (or opt-in server-side compaction). Their instinct that long chats make answers worse is right, but the cause is *context rot*, not dropped messages.

Also: they knew the logic of `chatTurn` but needed the hint for the syntax (spread for immutable updates, async/await). They also found the 3Blue1Brown video only partly understandable.

**Implications:** Concept-level understanding of stateless calls is solid enough to move on to a real API call (Lesson 2). Give syntax scaffolding (a worked example of the pattern) before asking for code from scratch, then fade it. Re-test "fixed window vs. usage" and "who trims context" in the warm-up retrieval. Keep model internals out of scope; teach the LLM as a black box (text in → next tokens out).
