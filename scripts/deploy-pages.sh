#!/usr/bin/env bash
# Publish the prototype to GitHub Pages.
#
# The build is one self-contained HTML file, so "deploy" means: put app/dist/index.html
# on an orphan gh-pages branch as index.html, and push. No CI, no toolchain on GitHub's
# side — nothing that can fail independently of this script.
#
# Deliberately NOT prototype.html: pack.mjs strips the doctype from that one for Claude
# Artifact, and a fragment served over HTTP renders in quirks mode, which breaks the
# 414x896 frame scaling. dist/index.html is the same bundle as a complete document.
#
# Usage: ./scripts/deploy-pages.sh
set -euo pipefail

ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
BRANCH=gh-pages
WORKTREE="$ROOT/.gh-pages"

cd "$ROOT"

if ! git rev-parse --git-dir >/dev/null 2>&1; then
  echo "error: not a git repository — run 'git init' first" >&2
  exit 1
fi
if ! git remote get-url origin >/dev/null 2>&1; then
  echo "error: no 'origin' remote — add one with 'git remote add origin <url>'" >&2
  exit 1
fi

echo "==> building"
npm --prefix app run build

SRC="$ROOT/app/dist/index.html"
[ -f "$SRC" ] || { echo "error: $SRC missing after build" >&2; exit 1; }

# The full document, not the Artifact fragment. Cheap guard against pack.mjs changing.
head -c 64 "$SRC" | grep -qi '<!doctype html>' \
  || { echo "error: $SRC is not a complete HTML document" >&2; exit 1; }

echo "==> preparing $BRANCH worktree"
rm -rf "$WORKTREE"
git worktree prune
if git show-ref --verify --quiet "refs/heads/$BRANCH"; then
  git worktree add "$WORKTREE" "$BRANCH" >/dev/null
else
  git worktree add --detach "$WORKTREE" >/dev/null
  git -C "$WORKTREE" checkout --orphan "$BRANCH" >/dev/null 2>&1
  git -C "$WORKTREE" rm -rf . >/dev/null 2>&1 || true
fi

# Keep only what we publish, so a renamed file never lingers from an older deploy.
find "$WORKTREE" -mindepth 1 -maxdepth 1 ! -name .git -exec rm -rf {} +

cp "$SRC" "$WORKTREE/index.html"
touch "$WORKTREE/.nojekyll"   # stop Jekyll from reprocessing the output

echo "==> committing"
git -C "$WORKTREE" add -A
if git -C "$WORKTREE" diff --cached --quiet; then
  echo "no changes to publish"
else
  git -C "$WORKTREE" commit -q -m "Deploy prototype $(date -u '+%Y-%m-%d %H:%M UTC')"
fi

echo "==> pushing"
git -C "$WORKTREE" push -u origin "$BRANCH"

rm -rf "$WORKTREE"
git worktree prune

URL="$(git remote get-url origin \
  | sed -E 's#^git@github\.com:#https://github.com/#; s#\.git$##')"
echo
echo "pushed to $BRANCH."
echo "If Pages isn't on yet: $URL/settings/pages -> Source: Deploy from a branch -> gh-pages / (root)"
