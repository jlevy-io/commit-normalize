# commit-normalize

Git commit-msg hook and CLI that standardizes commit message format: imperative mood, capitalized subject, consistent ticket references.

## Project Structure

```
src/
  normalize.js   Core normalization logic (all transforms and lookup tables)
  cli.js         CLI entry point (file mode for git hooks, stdin pipe mode)
test/
  normalize.test.js   Tests using Node.js built-in test runner
install.sh       Installs commit-msg hook into a target repo
```

## Commands

```bash
npm test              # Run all tests (node --test)
node src/cli.js -h    # CLI help
./install.sh <repo>   # Install as git commit-msg hook
```

## Architecture

Single-module design in `src/normalize.js`:

- **Verb lookup tables** (`GERUND_MAP`, `PAST_TENSE_MAP`, `THIRD_PERSON_MAP`) — explicit word-to-imperative mappings; no heuristic stripping to avoid false positives on non-verb words (e.g. "Spring", "speed").
- **`normalizeSubject()`** — pipeline: extract ticket → detect conventional prefix → convert verb mood → capitalize → strip trailing period → truncate to 72 chars.
- **`normalizeMessage()`** — thin wrapper that applies `normalizeSubject` to the first non-comment line, preserving the body and `#`-comment lines.
- **CLI** (`src/cli.js`) — two modes: file (in-place rewrite for git hooks) and stdin/stdout pipe.

## Key Conventions

- No runtime dependencies; Node.js built-in `test` runner for tests.
- Lookup-table-only verb conversion — never strip suffixes heuristically.
- Conventional commit prefixes (`feat:`, `fix:`, etc.) are preserved in lowercase; the description after the prefix is not re-capitalized.
