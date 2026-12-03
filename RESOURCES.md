# AI Engineering Resources

## Knowledge

### Mental model of LLMs (Stage 1)
- [Video: "Large Language Models explained briefly" by 3Blue1Brown](https://www.youtube.com/watch?v=LPZh9BOjkQs)
  Short, visual, no maths needed. Use for: the very first "what is an LLM / next-word prediction" intuition.
- [Video: "[1hr Talk] Intro to Large Language Models" by Andrej Karpathy](https://www.youtube.com/watch?v=zjkBMFhNj_g)
  The standard non-technical intro from a founding member of OpenAI. Use for: the bigger picture (training vs. using, what models can and can't do). Watch in 15-minute chunks.
- [Docs: Anthropic Glossary](https://platform.claude.com/docs/en/about-claude/glossary)
  Primary-source definitions of tokens, LLM, temperature, context window and more. Use for: checking any term.
- [Docs: Using the Messages API (Anthropic)](https://platform.claude.com/docs/en/build-with-claude/working-with-messages)
  States that the API is stateless and shows the multi-turn `messages` shape. Use for: first API calls, chat history.
- [Docs: Context windows (Anthropic)](https://platform.claude.com/docs/en/build-with-claude/context-windows)
  What counts toward the context window and how big it is. Use for: tokens, context limits, and the "context engineering" episodes.

### Building LLM apps & agents (Stages 2–4)
- [Repo: 12-Factor Agents by Dex Horthy (HumanLayer)](https://github.com/humanlayer/12-factor-agents)
  Principles for reliable LLM apps, written by one of the show's hosts, with TypeScript examples. Use for: the backbone of every agent episode.
- [Article: "Building effective agents" (Anthropic, Dec 2024)](https://www.anthropic.com/engineering/building-effective-agents)
  Workflows vs. agents; prompt chaining, routing, orchestrator-workers. The page notes its tooling section is dated, but the patterns still hold. Use for: Stage 4 vocabulary.
- [Docs: BAML](https://docs.boundaryml.com/)
  The prompting DSL used in most episode folders. Note: the site documents BAML v0 ("legacy DSL"); a separate BAML v1 is in public beta. Check which version an episode uses. Use for: structured output, Stage 2+.

### OpenRouter (the learner's API provider)
- [Docs: OpenRouter Quickstart](https://openrouter.ai/docs/quickstart)
  Official getting-started page. Note: it leads with `responses.send`; the lessons use `chat.send` (chat completions). Use for: setup and model IDs.
- [Repo: OpenRouter TypeScript SDK](https://github.com/OpenRouterTeam/typescript-sdk) · [Repo: OpenRouter Python SDK](https://github.com/OpenRouterTeam/python-sdk)
  Official SDK READMEs and USAGE.md. The docs site's SDK pages block automated fetches, and these READMEs show only streaming chat. For non-streaming field names, check the installed SDK's type definitions. Use for: SDK usage.
- [Docs: OpenRouter FAQ](https://openrouter.ai/docs/faq.md)
  Free models (`:free`, `openrouter/free`, 50 requests/day). Use for: pricing and limits questions.

### Python (alongside)
- [Docs: The Python Tutorial (python.org)](https://docs.python.org/3/tutorial/)
  Official tutorial, aimed at programmers who are new to Python. Use for: Python syntax when you meet it in episode code.

### The show itself
- [YouTube playlist: AI That Works](https://www.youtube.com/playlist?list=PLi60mUelRAbFqfgymVfZttlkIyt0XHZjt)
  Every episode. Use reference/roadmap.html to decide which one to watch when, not date order.

## Wisdom (Communities)
- [BoundaryML Discord](https://boundaryml.com/discord)
  The show's own community, with the hosts and practitioners. Use for: questions about episodes, BAML, and agent design.
- Live sessions: Tuesdays 10 AM PST on Zoom ([lu.ma/baml](https://lu.ma/baml))
  Use for: asking questions live once you're in Stage 3+.

## Gaps
- A trusted external Python-for-JS-developers bridge. For now reference/js-to-python.html (our own) covers it, grown lesson by lesson.
