#!/usr/bin/env bash
set -euo pipefail

# Install commit-normalize as a git commit-msg hook in a target repo.
#
# Usage:
#   ./install.sh /path/to/repo

SCRIPT_DIR="$(cd "$(dirname "$0")" && pwd)"
CLI="$SCRIPT_DIR/src/cli.js"

if [ $# -lt 1 ]; then
  echo "Usage: $0 <path-to-git-repo>"
  exit 1
fi

REPO="$1"
HOOKS_DIR="$REPO/.git/hooks"

if [ ! -d "$REPO/.git" ]; then
  echo "Error: $REPO is not a git repository (no .git directory)."
  exit 1
fi

if [ ! -f "$CLI" ]; then
  echo "Error: Cannot find cli.js at $CLI"
  exit 1
fi

mkdir -p "$HOOKS_DIR"

HOOK_FILE="$HOOKS_DIR/commit-msg"

# If a commit-msg hook already exists, back it up.
if [ -f "$HOOK_FILE" ] && [ ! -L "$HOOK_FILE" ]; then
  BACKUP="$HOOK_FILE.backup.$(date +%s)"
  echo "Backing up existing commit-msg hook to $BACKUP"
  cp "$HOOK_FILE" "$BACKUP"
fi

# Write a hook script that resolves the CLI path via a symlink at runtime,
# so the hook survives if commit-normalize is moved.
ln -sf "$CLI" "$HOOKS_DIR/.commit-normalize-cli"

cat > "$HOOK_FILE" << 'EOF'
#!/usr/bin/env bash
# commit-normalize hook (auto-installed)
HOOK_DIR="$(cd "$(dirname "$0")" && pwd)"
CLI="$HOOK_DIR/.commit-normalize-cli"
if [ ! -f "$CLI" ]; then
  echo "commit-normalize: CLI not found at $CLI — skipping normalization." >&2
  exit 0
fi
exec node "$CLI" "$1"
EOF

chmod +x "$HOOK_FILE"
echo "Installed commit-msg hook in $REPO"
