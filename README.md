# commit-normalize

A git `commit-msg` hook and CLI tool that standardizes commit message format.

## Rules Applied

1. **Ticket references** are normalized to `[TICKET-123]` prefix format
   - `ENG-123/ ...` -> `[ENG-123] ...`
   - `ENG-123 - ...` -> `[ENG-123] ...`
   - `ENG-123: ...` -> `[ENG-123] ...`
2. **Conventional commit prefixes** (`feat:`, `fix:`, `chore:`, etc.) are recognized and preserved, including the **breaking change indicator** (`feat!:`, `fix(scope)!:`)
3. **Leading gerunds** are converted to imperative mood (`adding` -> `Add`)
4. **Leading past tenses** are converted to imperative mood (`Added` -> `Add`, `Fixed` -> `Fix`)
5. **Leading third-person singular** verbs are converted to imperative mood (`Adds` -> `Add`, `Fixes` -> `Fix`)
6. **First letter** of the subject is capitalized (unless a conventional prefix is present)
7. **Trailing periods** are removed from the subject line
8. **Excess whitespace** is collapsed to a single space in the subject line
9. **Subject line** is truncated to 72 characters
10. **Blank line** is enforced between the subject and body (per Git convention)

Only the subject line (first non-comment line) is modified. The message body is preserved as-is.

## Install as Git Hook

```bash
./install.sh /path/to/your/repo
```

This installs a `commit-msg` hook that automatically normalizes messages on every commit.

## CLI Usage

```bash
# Normalize a file in place (hook mode)
node src/cli.js .git/COMMIT_EDITMSG

# Pipe mode
echo "adding new feature." | node src/cli.js

# Check mode (CI) — exits 1 if message would be changed
node src/cli.js --check .git/COMMIT_EDITMSG

# Show version
node src/cli.js --version
```

## Run Tests

```bash
npm test
```
