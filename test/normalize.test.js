"use strict";

const { describe, it } = require("node:test");
const assert = require("node:assert/strict");
const { execFileSync } = require("node:child_process");
const fs = require("node:fs");
const path = require("node:path");
const os = require("node:os");
const {
  normalizeSubject,
  normalizeMessage,
  gerundToImperative,
  pastTenseToImperative,
  thirdPersonToImperative,
  capitalize,
  VERBS,
  GERUND_MAP,
  PAST_TENSE_MAP,
  THIRD_PERSON_MAP,
  SPECIAL_PREFIX_RE,
} = require("../src/normalize");

// -- capitalize --

describe("capitalize", () => {
  it("capitalizes the first letter", () => {
    assert.equal(capitalize("hello"), "Hello");
  });

  it("returns empty string unchanged", () => {
    assert.equal(capitalize(""), "");
  });

  it("leaves already capitalized strings alone", () => {
    assert.equal(capitalize("Hello"), "Hello");
  });
});

// -- gerundToImperative --

describe("gerundToImperative", () => {
  it("converts known gerunds from the map", () => {
    assert.equal(gerundToImperative("adding"), "Add");
    assert.equal(gerundToImperative("fixing"), "Fix");
    assert.equal(gerundToImperative("removing"), "Remove");
    assert.equal(gerundToImperative("refactoring"), "Refactor");
  });

  it("is case-insensitive", () => {
    assert.equal(gerundToImperative("Adding"), "Add");
    assert.equal(gerundToImperative("FIXING"), "Fix");
  });

  it("handles words in the extended map", () => {
    assert.equal(gerundToImperative("formatting"), "Format");
    assert.equal(gerundToImperative("loading"), "Load");
    assert.equal(gerundToImperative("optimizing"), "Optimize");
    assert.equal(gerundToImperative("committing"), "Commit");
  });

  it("does NOT mangle non-gerund words ending in -ing", () => {
    assert.equal(gerundToImperative("Spring"), "Spring");
    assert.equal(gerundToImperative("String"), "String");
    assert.equal(gerundToImperative("Bring"), "Bring");
    assert.equal(gerundToImperative("Sing"), "Sing");
    assert.equal(gerundToImperative("king"), "King");
    assert.equal(gerundToImperative("thing"), "Thing");
    assert.equal(gerundToImperative("ring"), "Ring");
  });

  it("returns unknown -ing words capitalized but unmodified", () => {
    assert.equal(gerundToImperative("frobnicating"), "Frobnicating");
  });
});

// -- pastTenseToImperative --

describe("pastTenseToImperative", () => {
  it("converts common past-tense verbs from the map", () => {
    assert.equal(pastTenseToImperative("added"), "Add");
    assert.equal(pastTenseToImperative("fixed"), "Fix");
    assert.equal(pastTenseToImperative("removed"), "Remove");
    assert.equal(pastTenseToImperative("refactored"), "Refactor");
  });

  it("is case-insensitive", () => {
    assert.equal(pastTenseToImperative("Added"), "Add");
    assert.equal(pastTenseToImperative("FIXED"), "Fix");
  });

  it("handles irregular past tenses", () => {
    assert.equal(pastTenseToImperative("built"), "Build");
    assert.equal(pastTenseToImperative("made"), "Make");
    assert.equal(pastTenseToImperative("ran"), "Run");
    assert.equal(pastTenseToImperative("got"), "Get");
    assert.equal(pastTenseToImperative("set"), "Set");
    assert.equal(pastTenseToImperative("split"), "Split");
    assert.equal(pastTenseToImperative("caught"), "Catch");
    assert.equal(pastTenseToImperative("rewrote"), "Rewrite");
  });

  it("returns null for unknown words", () => {
    assert.equal(pastTenseToImperative("speed"), null);
    assert.equal(pastTenseToImperative("need"), null);
    assert.equal(pastTenseToImperative("feed"), null);
    assert.equal(pastTenseToImperative("red"), null);
  });
});

// -- thirdPersonToImperative --

describe("thirdPersonToImperative", () => {
  it("converts common third-person singular verbs from the map", () => {
    assert.equal(thirdPersonToImperative("adds"), "Add");
    assert.equal(thirdPersonToImperative("fixes"), "Fix");
    assert.equal(thirdPersonToImperative("removes"), "Remove");
    assert.equal(thirdPersonToImperative("refactors"), "Refactor");
    assert.equal(thirdPersonToImperative("updates"), "Update");
  });

  it("is case-insensitive", () => {
    assert.equal(thirdPersonToImperative("Adds"), "Add");
    assert.equal(thirdPersonToImperative("FIXES"), "Fix");
    assert.equal(thirdPersonToImperative("Updates"), "Update");
  });

  it("handles -es and -ches/-shes forms", () => {
    assert.equal(thirdPersonToImperative("patches"), "Patch");
    assert.equal(thirdPersonToImperative("watches"), "Watch");
    assert.equal(thirdPersonToImperative("catches"), "Catch");
    assert.equal(thirdPersonToImperative("fetches"), "Fetch");
    assert.equal(thirdPersonToImperative("dispatches"), "Dispatch");
    assert.equal(thirdPersonToImperative("publishes"), "Publish");
    assert.equal(thirdPersonToImperative("establishes"), "Establish");
  });

  it("handles irregular-sounding forms", () => {
    assert.equal(thirdPersonToImperative("rewrites"), "Rewrite");
    assert.equal(thirdPersonToImperative("builds"), "Build");
    assert.equal(thirdPersonToImperative("makes"), "Make");
    assert.equal(thirdPersonToImperative("runs"), "Run");
    assert.equal(thirdPersonToImperative("gets"), "Get");
    assert.equal(thirdPersonToImperative("sets"), "Set");
  });

  it("returns null for unknown words", () => {
    assert.equal(thirdPersonToImperative("series"), null);
    assert.equal(thirdPersonToImperative("process"), null);
    assert.equal(thirdPersonToImperative("access"), null);
    assert.equal(thirdPersonToImperative("address"), null);
  });
});

// -- normalizeSubject --

describe("normalizeSubject", () => {
  it("capitalizes a lowercase subject", () => {
    assert.equal(normalizeSubject("fix the bug"), "Fix the bug");
  });

  it("converts leading gerund to imperative", () => {
    assert.equal(normalizeSubject("adding new feature"), "Add new feature");
    assert.equal(normalizeSubject("fixing broken test"), "Fix broken test");
  });

  it("does not mangle non-gerund -ing words in subject", () => {
    assert.equal(normalizeSubject("Spring cleanup"), "Spring cleanup");
    assert.equal(normalizeSubject("Bring back old behavior"), "Bring back old behavior");
    assert.equal(normalizeSubject("String parsing improvements"), "String parsing improvements");
  });

  it("removes trailing period", () => {
    assert.equal(normalizeSubject("Fix the bug."), "Fix the bug");
    assert.equal(normalizeSubject("Fix the bug..."), "Fix the bug");
  });

  it("standardizes [TICKET] prefix format", () => {
    assert.equal(
      normalizeSubject("[ENG-15683] add feature"),
      "[ENG-15683] Add feature"
    );
  });

  it("standardizes TICKET/ prefix format", () => {
    assert.equal(
      normalizeSubject("ENG-15685/ adding feature"),
      "[ENG-15685] Add feature"
    );
  });

  it("standardizes TICKET - prefix format", () => {
    assert.equal(
      normalizeSubject("ENG-15979 - fix the thing"),
      "[ENG-15979] Fix the thing"
    );
  });

  it("standardizes TICKET: prefix format", () => {
    assert.equal(
      normalizeSubject("ENG-100: updating config"),
      "[ENG-100] Update config"
    );
  });

  it("handles ticket-only subject without trailing whitespace", () => {
    assert.equal(normalizeSubject("[ENG-123]"), "[ENG-123]");
    assert.equal(normalizeSubject("ENG-456/"), "[ENG-456]");
    assert.equal(normalizeSubject("ENG-789 - "), "[ENG-789]");
  });

  it("truncates long subjects to 72 chars", () => {
    const long = "Fix " + "a".repeat(100);
    const result = normalizeSubject(long);
    assert.ok(result.length <= 72, `Expected <= 72 chars, got ${result.length}`);
    assert.ok(result.endsWith("..."));
  });

  it("returns empty/whitespace input unchanged", () => {
    assert.equal(normalizeSubject(""), "");
    assert.equal(normalizeSubject("   "), "   ");
  });

  it("handles a subject that is already correct", () => {
    assert.equal(normalizeSubject("Add new feature"), "Add new feature");
  });

  it("converts leading past tense to imperative", () => {
    assert.equal(normalizeSubject("Added new feature"), "Add new feature");
    assert.equal(normalizeSubject("Fixed broken test"), "Fix broken test");
    assert.equal(normalizeSubject("Updated dependencies"), "Update dependencies");
  });

  it("converts irregular past tenses in subject", () => {
    assert.equal(normalizeSubject("Built the project"), "Build the project");
    assert.equal(normalizeSubject("Made the change"), "Make the change");
    assert.equal(normalizeSubject("Rewrote the parser"), "Rewrite the parser");
  });

  it("does not mangle non-past-tense words ending in -ed", () => {
    assert.equal(normalizeSubject("Speed up tests"), "Speed up tests");
    assert.equal(normalizeSubject("Need more coverage"), "Need more coverage");
  });

  it("converts leading third-person singular to imperative", () => {
    assert.equal(normalizeSubject("Adds new feature"), "Add new feature");
    assert.equal(normalizeSubject("Fixes broken test"), "Fix broken test");
    assert.equal(normalizeSubject("Updates dependencies"), "Update dependencies");
  });

  it("converts third-person after conventional prefix", () => {
    assert.equal(
      normalizeSubject("feat: adds new button"),
      "feat: Add new button"
    );
    assert.equal(
      normalizeSubject("fix: fixes the crash"),
      "fix: Fix the crash"
    );
  });

  it("converts third-person with ticket reference", () => {
    assert.equal(
      normalizeSubject("[ENG-100] adds feature"),
      "[ENG-100] Add feature"
    );
  });

  it("does not mangle non-verb words ending in -s", () => {
    assert.equal(normalizeSubject("Process the queue"), "Process the queue");
    assert.equal(normalizeSubject("Access control update"), "Access control update");
  });

  it("converts past tense after conventional prefix", () => {
    assert.equal(
      normalizeSubject("feat: added new button"),
      "feat: Add new button"
    );
    assert.equal(
      normalizeSubject("fix: fixed the crash"),
      "fix: Fix the crash"
    );
  });

  it("converts past tense with ticket reference", () => {
    assert.equal(
      normalizeSubject("[ENG-100] added feature"),
      "[ENG-100] Add feature"
    );
  });
});

// -- conventional commit prefixes --

describe("conventional commit prefixes", () => {
  it("preserves feat: prefix in lowercase", () => {
    assert.equal(normalizeSubject("feat: add button"), "feat: add button");
  });

  it("preserves fix: prefix in lowercase", () => {
    assert.equal(normalizeSubject("fix: correct typo"), "fix: correct typo");
  });

  it("preserves chore: prefix", () => {
    assert.equal(normalizeSubject("chore: update deps"), "chore: update deps");
  });

  it("preserves docs: prefix", () => {
    assert.equal(normalizeSubject("docs: add README"), "docs: add README");
  });

  it("preserves scoped conventional prefix", () => {
    assert.equal(
      normalizeSubject("feat(auth): add login"),
      "feat(auth): add login"
    );
    assert.equal(
      normalizeSubject("fix(ui): correct alignment"),
      "fix(ui): correct alignment"
    );
  });

  it("still converts gerunds after conventional prefix", () => {
    assert.equal(
      normalizeSubject("feat: adding new button"),
      "feat: Add new button"
    );
  });

  it("still removes trailing period after conventional prefix", () => {
    assert.equal(
      normalizeSubject("fix: correct the typo."),
      "fix: correct the typo"
    );
  });

  it("does not treat unknown prefixes as conventional", () => {
    assert.equal(
      normalizeSubject("hello: world"),
      "Hello: world"
    );
  });

  it("combines ticket reference with conventional prefix", () => {
    assert.equal(
      normalizeSubject("[ENG-100] feat: add feature"),
      "[ENG-100] feat: add feature"
    );
  });

  it("preserves all recognized conventional types", () => {
    const types = ["feat", "fix", "chore", "docs", "style", "refactor", "perf", "test", "build", "ci", "revert"];
    for (const type of types) {
      const result = normalizeSubject(`${type}: do something`);
      assert.equal(result, `${type}: do something`, `Failed for type: ${type}`);
    }
  });
});

// -- normalizeMessage --

describe("normalizeMessage", () => {
  it("normalizes only the subject line", () => {
    const input = "adding stuff.\n\nThis is the body.\nMore details here.";
    const expected = "Add stuff\n\nThis is the body.\nMore details here.";
    assert.equal(normalizeMessage(input), expected);
  });

  it("preserves comment lines", () => {
    const input =
      "# Please enter the commit message\nfixing typo.\n\n# Changes:";
    const result = normalizeMessage(input);
    assert.ok(result.startsWith("# Please enter the commit message\n"));
    assert.ok(result.includes("Fix typo"));
  });

  it("handles message with only comments", () => {
    const input = "# comment\n# another comment";
    assert.equal(normalizeMessage(input), input);
  });

  it("returns empty input unchanged", () => {
    assert.equal(normalizeMessage(""), "");
    assert.equal(normalizeMessage(null), null);
  });

  it("handles ticket + gerund + trailing period in full message", () => {
    const input =
      "ENG-15685/ adding new endpoint.\n\nDetailed description of changes.";
    const expected =
      "[ENG-15685] Add new endpoint\n\nDetailed description of changes.";
    assert.equal(normalizeMessage(input), expected);
  });

  it("preserves conventional commit prefix in full message", () => {
    const input = "feat: adding login page\n\nImplements OAuth flow.";
    const expected = "feat: Add login page\n\nImplements OAuth flow.";
    assert.equal(normalizeMessage(input), expected);
  });

  it("converts past tense in full message subject", () => {
    const input = "Added new endpoint.\n\nDetailed description of changes.";
    const expected = "Add new endpoint\n\nDetailed description of changes.";
    assert.equal(normalizeMessage(input), expected);
  });

  it("converts third-person singular in full message subject", () => {
    const input = "Adds new endpoint.\n\nDetailed description of changes.";
    const expected = "Add new endpoint\n\nDetailed description of changes.";
    assert.equal(normalizeMessage(input), expected);
  });
});

// -- blank line enforcement --

describe("blank line enforcement", () => {
  it("inserts a blank line between subject and body when missing", () => {
    const input = "Fix the bug\nBody starts here.";
    const expected = "Fix the bug\n\nBody starts here.";
    assert.equal(normalizeMessage(input), expected);
  });

  it("preserves an already-present blank line between subject and body", () => {
    const input = "Fix the bug\n\nBody starts here.";
    assert.equal(normalizeMessage(input), input);
  });

  it("does not add a blank line for single-line messages", () => {
    const input = "Fix the bug";
    assert.equal(normalizeMessage(input), input);
  });

  it("does not add a blank line when subject is followed only by comments", () => {
    const input = "Fix the bug\n# This is a comment";
    assert.equal(normalizeMessage(input), input);
  });

  it("inserts blank line even when comments sit between subject and body", () => {
    const input = "Fix the bug\n# comment\nBody text.";
    const expected = "Fix the bug\n\n# comment\nBody text.";
    assert.equal(normalizeMessage(input), expected);
  });

  it("handles subject followed by multiple blank lines and body", () => {
    const input = "Fix the bug\n\n\nBody starts here.";
    assert.equal(normalizeMessage(input), input);
  });
});

// -- --check CLI mode --

describe("--check CLI mode", () => {
  const cli = path.resolve(__dirname, "../src/cli.js");

  function writeTemp(content) {
    const tmp = path.join(os.tmpdir(), `commit-normalize-test-${Date.now()}-${Math.random().toString(36).slice(2)}`);
    fs.writeFileSync(tmp, content, "utf8");
    return tmp;
  }

  it("exits 0 when message is already normalized", () => {
    const tmp = writeTemp("Fix the bug\n\nBody here.\n");
    try {
      const out = execFileSync(process.execPath, [cli, "--check", tmp], { encoding: "utf8" });
      assert.equal(out, "Fix the bug\n\nBody here.\n");
    } finally {
      fs.unlinkSync(tmp);
    }
  });

  it("exits 1 when message would be changed", () => {
    const tmp = writeTemp("adding stuff.\n\nBody here.\n");
    try {
      let stdout;
      try {
        stdout = execFileSync(process.execPath, [cli, "--check", tmp], { encoding: "utf8" });
        assert.fail("Expected non-zero exit code");
      } catch (err) {
        assert.equal(err.status, 1);
        stdout = err.stdout;
      }
      assert.equal(stdout, "Add stuff\n\nBody here.\n");
      // Verify original file was NOT modified.
      assert.equal(fs.readFileSync(tmp, "utf8"), "adding stuff.\n\nBody here.\n");
    } finally {
      fs.unlinkSync(tmp);
    }
  });

  it("does not modify the file in --check mode", () => {
    const tmp = writeTemp("fixed the bug.\n");
    try {
      try {
        execFileSync(process.execPath, [cli, "--check", tmp], { encoding: "utf8" });
      } catch (_) {
        // exit 1 expected
      }
      assert.equal(fs.readFileSync(tmp, "utf8"), "fixed the bug.\n");
    } finally {
      fs.unlinkSync(tmp);
    }
  });
});

// -- special git prefix handling --

describe("special git prefix handling", () => {
  it("preserves merge commits unchanged", () => {
    const input = "Merge branch 'feature' into main";
    assert.equal(normalizeMessage(input), input);
  });

  it("preserves merge commits with remote tracking", () => {
    const input = "Merge remote-tracking branch 'origin/main'";
    assert.equal(normalizeMessage(input), input);
  });

  it("preserves merge pull request messages", () => {
    const input = "Merge pull request #42 from user/feature\n\nAdd new feature";
    assert.equal(normalizeMessage(input), input);
  });

  it("preserves revert commits unchanged", () => {
    const input = 'Revert "Add broken feature"\n\nThis reverts commit abc123.';
    assert.equal(normalizeMessage(input), input);
  });

  it("preserves fixup! commits unchanged", () => {
    const input = "fixup! Add user authentication";
    assert.equal(normalizeMessage(input), input);
  });

  it("preserves squash! commits unchanged", () => {
    const input = "squash! Add user authentication";
    assert.equal(normalizeMessage(input), input);
  });

  it("preserves amend! commits unchanged", () => {
    const input = "amend! Add user authentication";
    assert.equal(normalizeMessage(input), input);
  });

  it("does not treat 'Merging' as a special prefix (gerund converted)", () => {
    assert.equal(normalizeMessage("Merging two branches"), "Merge two branches");
  });

  it("does not treat 'Reverted' as a special prefix (past tense converted)", () => {
    assert.equal(normalizeMessage("Reverted the change"), "Revert the change");
  });

  it("preserves special prefixes with body and comments", () => {
    const input = "Merge branch 'dev' into main\n\nResolves conflicts in README.";
    assert.equal(normalizeMessage(input), input);
  });

  it("preserves special prefixes preceded by comment lines", () => {
    const input = "# comment\nMerge branch 'feature' into main";
    assert.equal(normalizeMessage(input), input);
  });
});

// -- VERBS source list and derived maps --

describe("VERBS source list consistency", () => {
  it("GERUND_MAP has exactly one entry per VERBS entry", () => {
    assert.equal(Object.keys(GERUND_MAP).length, VERBS.length);
  });

  it("PAST_TENSE_MAP has exactly one entry per VERBS entry", () => {
    assert.equal(Object.keys(PAST_TENSE_MAP).length, VERBS.length);
  });

  it("THIRD_PERSON_MAP has exactly one entry per VERBS entry", () => {
    assert.equal(Object.keys(THIRD_PERSON_MAP).length, VERBS.length);
  });

  it("every VERBS entry produces correct GERUND_MAP lookup", () => {
    for (const v of VERBS) {
      assert.equal(GERUND_MAP[v.gerund], v.imperative,
        `GERUND_MAP["${v.gerund}"] should be "${v.imperative}"`);
    }
  });

  it("every VERBS entry produces correct PAST_TENSE_MAP lookup", () => {
    for (const v of VERBS) {
      assert.equal(PAST_TENSE_MAP[v.past], v.imperative,
        `PAST_TENSE_MAP["${v.past}"] should be "${v.imperative}"`);
    }
  });

  it("every VERBS entry produces correct THIRD_PERSON_MAP lookup", () => {
    for (const v of VERBS) {
      assert.equal(THIRD_PERSON_MAP[v.thirdPerson], v.imperative,
        `THIRD_PERSON_MAP["${v.thirdPerson}"] should be "${v.imperative}"`);
    }
  });

  it("all gerund keys are lowercase", () => {
    for (const key of Object.keys(GERUND_MAP)) {
      assert.equal(key, key.toLowerCase(), `GERUND_MAP key "${key}" is not lowercase`);
    }
  });

  it("all past-tense keys are lowercase", () => {
    for (const key of Object.keys(PAST_TENSE_MAP)) {
      assert.equal(key, key.toLowerCase(), `PAST_TENSE_MAP key "${key}" is not lowercase`);
    }
  });

  it("all third-person keys are lowercase", () => {
    for (const key of Object.keys(THIRD_PERSON_MAP)) {
      assert.equal(key, key.toLowerCase(), `THIRD_PERSON_MAP key "${key}" is not lowercase`);
    }
  });
});
