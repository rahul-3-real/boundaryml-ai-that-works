# Repo setup & routine

This is a personal learning copy of https://github.com/ai-that-works/ai-that-works.

## Remotes & branches

| Name | Points to | Rule |
|---|---|---|
| `upstream` | `ai-that-works/ai-that-works` | **Fetch only. Never push.** (push URL is set to `DISABLED`) |
| `origin` | `rahul-3-real/boundaryml-ai-that-works` (public) | All pushes go here |
| `main` branch | Exact mirror of `upstream/main` + `.github/workflows/sync-upstream.yml` | Never commit my own code here |
| `my-work` branch | `main` + my own code/notes | All my work happens here |

A GitHub Action (`.github/workflows/sync-upstream.yml`) merges `upstream/main` into `origin/main` daily at 06:00 UTC.

## Customizations on `my-work`

- All `.vscode/` folders are deleted (root and inside episode folders). Don't bring them back.
- This `CLAUDE.md` exists only on `my-work`.

## "Commit and push" routine

When I say **"commit and push"** (or similar), do ALL of the following without asking, in order:

1. **Be on `my-work`.** If currently on another branch with uncommitted changes, carry them over (`git stash` → `git switch my-work` → `git stash pop`). Never commit my code to `main`.
2. **Commit my changes** (skip if nothing changed):
   ```bash
   git add -A
   git commit -m "<short, descriptive message based on the actual diff>"
   ```
3. **Fetch everything:**
   ```bash
   git fetch origin
   git fetch upstream
   ```
4. **Update `main`** (mirror of upstream + sync workflow):
   ```bash
   git switch main
   git merge --ff-only origin/main        # pick up the daily Action's sync commits
   git merge --no-edit upstream/main      # catch anything newer than the last Action run
   git push origin main
   ```
5. **Bring updates into `my-work`:**
   ```bash
   git switch my-work
   git pull --no-edit origin my-work      # in case it was changed elsewhere
   git merge --no-edit main
   ```
   Resolving conflicts:
   - `.vscode/...` modify/delete conflict → keep it deleted (`git rm` the file).
   - `CLAUDE.md` → keep my version (`git checkout --ours CLAUDE.md`).
   - Anything else → keep both sides' intent; my own files win in my own folders. If it's genuinely unclear, stop and ask me.
6. **Re-delete any `.vscode` folders** that upstream added:
   ```bash
   git ls-files | grep -E '(^|/)\.vscode/' | xargs -r git rm -q
   find . -name .vscode -type d -not -path './.git/*' -exec rm -rf {} +
   git commit -m "Remove .vscode settings" || true
   ```
7. **Push my work:**
   ```bash
   git push origin my-work
   ```
8. **Report** briefly: what I committed, how many new upstream commits/episodes came in (list new episode folders, if any), and that both branches are pushed.

**Never** push to `upstream`, force-push, or rewrite history on `main` or `my-work`.

## Where to put my own code

Put my own code in new files or folders (e.g. `my-work/<episode-folder>/`) instead of editing upstream's files, so merges stay conflict-free.
