"use strict";

// ── Single source of truth for verb mappings ────────────────────────────
// Each entry defines the imperative form and its gerund, past-tense, and
// third-person singular variants.  The three lookup maps (GERUND_MAP,
// PAST_TENSE_MAP, THIRD_PERSON_MAP) are derived automatically from this
// list so they can never drift out of sync.
const VERBS = [
  { imperative: "Add",         gerund: "adding",         past: "added",         thirdPerson: "adds" },
  { imperative: "Remove",      gerund: "removing",       past: "removed",       thirdPerson: "removes" },
  { imperative: "Fix",         gerund: "fixing",         past: "fixed",         thirdPerson: "fixes" },
  { imperative: "Update",      gerund: "updating",       past: "updated",       thirdPerson: "updates" },
  { imperative: "Change",      gerund: "changing",       past: "changed",       thirdPerson: "changes" },
  { imperative: "Create",      gerund: "creating",       past: "created",       thirdPerson: "creates" },
  { imperative: "Delete",      gerund: "deleting",       past: "deleted",       thirdPerson: "deletes" },
  { imperative: "Move",        gerund: "moving",         past: "moved",         thirdPerson: "moves" },
  { imperative: "Rename",      gerund: "renaming",       past: "renamed",       thirdPerson: "renames" },
  { imperative: "Refactor",    gerund: "refactoring",    past: "refactored",    thirdPerson: "refactors" },
  { imperative: "Improve",     gerund: "improving",      past: "improved",      thirdPerson: "improves" },
  { imperative: "Implement",   gerund: "implementing",   past: "implemented",   thirdPerson: "implements" },
  { imperative: "Introduce",   gerund: "introducing",    past: "introduced",    thirdPerson: "introduces" },
  { imperative: "Handle",      gerund: "handling",       past: "handled",       thirdPerson: "handles" },
  { imperative: "Enable",      gerund: "enabling",       past: "enabled",       thirdPerson: "enables" },
  { imperative: "Disable",     gerund: "disabling",      past: "disabled",      thirdPerson: "disables" },
  { imperative: "Replace",     gerund: "replacing",      past: "replaced",      thirdPerson: "replaces" },
  { imperative: "Merge",       gerund: "merging",        past: "merged",        thirdPerson: "merges" },
  { imperative: "Split",       gerund: "splitting",      past: "split",         thirdPerson: "splits" },
  { imperative: "Convert",     gerund: "converting",     past: "converted",     thirdPerson: "converts" },
  { imperative: "Migrate",     gerund: "migrating",      past: "migrated",      thirdPerson: "migrates" },
  { imperative: "Upgrade",     gerund: "upgrading",      past: "upgraded",      thirdPerson: "upgrades" },
  { imperative: "Downgrade",   gerund: "downgrading",    past: "downgraded",    thirdPerson: "downgrades" },
  { imperative: "Configure",   gerund: "configuring",    past: "configured",    thirdPerson: "configures" },
  { imperative: "Set",         gerund: "setting",        past: "set",           thirdPerson: "sets" },
  { imperative: "Get",         gerund: "getting",        past: "got",           thirdPerson: "gets" },
  { imperative: "Make",        gerund: "making",         past: "made",          thirdPerson: "makes" },
  { imperative: "Run",         gerund: "running",        past: "ran",           thirdPerson: "runs" },
  { imperative: "Test",        gerund: "testing",        past: "tested",        thirdPerson: "tests" },
  { imperative: "Log",         gerund: "logging",        past: "logged",        thirdPerson: "logs" },
  { imperative: "Support",     gerund: "supporting",     past: "supported",     thirdPerson: "supports" },
  { imperative: "Bump",        gerund: "bumping",        past: "bumped",        thirdPerson: "bumps" },
  { imperative: "Clean",       gerund: "cleaning",       past: "cleaned",       thirdPerson: "cleans" },
  { imperative: "Drop",        gerund: "dropping",       past: "dropped",       thirdPerson: "drops" },
  { imperative: "Wrap",        gerund: "wrapping",       past: "wrapped",       thirdPerson: "wraps" },
  { imperative: "Load",        gerund: "loading",        past: "loaded",        thirdPerson: "loads" },
  { imperative: "Build",       gerund: "building",       past: "built",         thirdPerson: "builds" },
  { imperative: "Format",      gerund: "formatting",     past: "formatted",     thirdPerson: "formats" },
  { imperative: "Commit",      gerund: "committing",     past: "committed",     thirdPerson: "commits" },
  { imperative: "Skip",        gerund: "skipping",       past: "skipped",       thirdPerson: "skips" },
  { imperative: "Pin",         gerund: "pinning",        past: "pinned",        thirdPerson: "pins" },
  { imperative: "Ship",        gerund: "shipping",       past: "shipped",       thirdPerson: "ships" },
  { imperative: "Strip",       gerund: "stripping",      past: "stripped",      thirdPerson: "strips" },
  { imperative: "Stop",        gerund: "stopping",       past: "stopped",       thirdPerson: "stops" },
  { imperative: "Map",         gerund: "mapping",        past: "mapped",        thirdPerson: "maps" },
  { imperative: "Tag",         gerund: "tagging",        past: "tagged",        thirdPerson: "tags" },
  { imperative: "Flag",        gerund: "flagging",       past: "flagged",       thirdPerson: "flags" },
  { imperative: "Trim",        gerund: "trimming",       past: "trimmed",       thirdPerson: "trims" },
  { imperative: "Scan",        gerund: "scanning",       past: "scanned",       thirdPerson: "scans" },
  { imperative: "Plan",        gerund: "planning",       past: "planned",       thirdPerson: "plans" },
  { imperative: "Patch",       gerund: "patching",       past: "patched",       thirdPerson: "patches" },
  { imperative: "Watch",       gerund: "watching",       past: "watched",       thirdPerson: "watches" },
  { imperative: "Catch",       gerund: "catching",       past: "caught",        thirdPerson: "catches" },
  { imperative: "Fetch",       gerund: "fetching",       past: "fetched",       thirdPerson: "fetches" },
  { imperative: "Match",       gerund: "matching",       past: "matched",       thirdPerson: "matches" },
  { imperative: "Launch",      gerund: "launching",      past: "launched",      thirdPerson: "launches" },
  { imperative: "Dispatch",    gerund: "dispatching",    past: "dispatched",    thirdPerson: "dispatches" },
  { imperative: "Publish",     gerund: "publishing",     past: "published",     thirdPerson: "publishes" },
  { imperative: "Finish",      gerund: "finishing",      past: "finished",      thirdPerson: "finishes" },
  { imperative: "Establish",   gerund: "establishing",   past: "established",   thirdPerson: "establishes" },
  { imperative: "Deprecate",   gerund: "deprecating",    past: "deprecated",    thirdPerson: "deprecates" },
  { imperative: "Generate",    gerund: "generating",     past: "generated",     thirdPerson: "generates" },
  { imperative: "Validate",    gerund: "validating",     past: "validated",     thirdPerson: "validates" },
  { imperative: "Initialize",  gerund: "initializing",   past: "initialized",   thirdPerson: "initializes" },
  { imperative: "Normalize",   gerund: "normalizing",    past: "normalized",    thirdPerson: "normalizes" },
  { imperative: "Serialize",   gerund: "serializing",    past: "serialized",    thirdPerson: "serializes" },
  { imperative: "Optimize",    gerund: "optimizing",     past: "optimized",     thirdPerson: "optimizes" },
  { imperative: "Synchronize", gerund: "synchronizing",  past: "synchronized",  thirdPerson: "synchronizes" },
  { imperative: "Document",    gerund: "documenting",    past: "documented",    thirdPerson: "documents" },
  { imperative: "Abstract",    gerund: "abstracting",    past: "abstracted",    thirdPerson: "abstracts" },
  { imperative: "Extract",     gerund: "extracting",     past: "extracted",     thirdPerson: "extracts" },
  { imperative: "Restructure", gerund: "restructuring",  past: "restructured",  thirdPerson: "restructures" },
  { imperative: "Rewrite",     gerund: "rewriting",      past: "rewrote",       thirdPerson: "rewrites" },
  { imperative: "Revert",      gerund: "reverting",      past: "reverted",      thirdPerson: "reverts" },
  { imperative: "Restore",     gerund: "restoring",      past: "restored",      thirdPerson: "restores" },
];

// ── Derived lookup maps ─────────────────────────────────────────────────
function buildMap(key) {
  const map = Object.create(null);
  for (const v of VERBS) {
    map[v[key]] = v.imperative;
  }
  return map;
}

const GERUND_MAP       = buildMap("gerund");
const PAST_TENSE_MAP   = buildMap("past");
const THIRD_PERSON_MAP = buildMap("thirdPerson");

// ── Special git prefixes that should be preserved unchanged ─────────────
// Matches merge commits, reverts, and interactive-rebase prefixes.
const SPECIAL_PREFIX_RE = /^(Merge\s|Revert\s|fixup!\s|squash!\s|amend!\s)/;

const MAX_SUBJECT_LENGTH = 72;

// Conventional commit prefixes that should be preserved as-is (lowercase).
const CONVENTIONAL_PREFIXES = new Set([
  "feat",
  "fix",
  "chore",
  "docs",
  "style",
  "refactor",
  "perf",
  "test",
  "build",
  "ci",
  "revert",
]);

// Matches ticket references in several common formats:
//   [ENG-12345] ...
//   ENG-12345/ ...
//   ENG-12345 - ...
//   ENG-12345: ...
const TICKET_RE =
  /^\[?([A-Z]+-\d+)\]?[\s/:\-]*(.*)$/;

// Matches a conventional commit prefix line: "type: message" or "type(scope): message"
const CONVENTIONAL_RE =
  /^([a-z]+)(\([^)]*\))?:\s*(.*)$/;

/**
 * Convert a gerund (present participle) to imperative form.
 * Only uses the explicit lookup table to avoid false positives on
 * non-gerund words ending in "-ing" (e.g. Spring, String, Bring).
 */
function gerundToImperative(word) {
  const lower = word.toLowerCase();
  if (GERUND_MAP[lower]) {
    return GERUND_MAP[lower];
  }
  // No fallback heuristic — return the word capitalized as-is to avoid
  // mangling non-gerund words like "Spring", "String", "Bring".
  return capitalize(word);
}

/**
 * Convert a past-tense verb to imperative form.
 * Only uses the explicit lookup table to avoid false positives on
 * words that happen to end in "-ed" but are not past tenses (e.g. "speed", "need").
 */
function pastTenseToImperative(word) {
  const lower = word.toLowerCase();
  if (PAST_TENSE_MAP[lower]) {
    return PAST_TENSE_MAP[lower];
  }
  return null; // Return null to signal no match (caller decides fallback).
}

/**
 * Convert a third-person singular present tense verb to imperative form.
 * Only uses the explicit lookup table to avoid false positives on
 * words that happen to end in "-s" or "-es" but are not third-person verbs.
 */
function thirdPersonToImperative(word) {
  const lower = word.toLowerCase();
  if (THIRD_PERSON_MAP[lower]) {
    return THIRD_PERSON_MAP[lower];
  }
  return null; // Return null to signal no match (caller decides fallback).
}

function capitalize(str) {
  if (!str) return str;
  return str.charAt(0).toUpperCase() + str.slice(1);
}

/**
 * Normalize a commit message subject line.
 *
 * Rules applied (in order):
 * 1. Extract and standardize ticket reference to "[TICKET-123] " prefix
 * 2. Recognize and preserve conventional commit prefixes (feat, fix, etc.)
 * 3. Convert leading verb to imperative mood (past tense, third-person singular, or gerund)
 * 4. Capitalize the first letter of the subject (unless conventional prefix)
 * 5. Remove trailing period from subject
 * 6. Truncate subject to 72 characters (with ellipsis)
 */
function normalizeSubject(subject) {
  if (!subject || !subject.trim()) return subject;

  let line = subject.trim();
  let ticket = null;

  // Step 1: Extract ticket reference.
  const ticketMatch = line.match(TICKET_RE);
  if (ticketMatch) {
    ticket = ticketMatch[1];
    line = ticketMatch[2].trim();
  }

  // Step 2: Check for conventional commit prefix.
  const conventionalMatch = line.match(CONVENTIONAL_RE);
  let conventionalPrefix = null;
  if (conventionalMatch && CONVENTIONAL_PREFIXES.has(conventionalMatch[1])) {
    conventionalPrefix = conventionalMatch[1] + (conventionalMatch[2] || "") + ":";
    line = conventionalMatch[3].trim();
  }

  // Step 3: Convert leading verb to imperative (past tense, third-person, or gerund).
  if (line) {
    const words = line.split(/\s+/);
    if (words.length > 0) {
      const first = words[0];
      const pastImperative = pastTenseToImperative(first);
      if (pastImperative) {
        words[0] = pastImperative;
        line = words.join(" ");
      } else {
        const thirdPersonImperative = thirdPersonToImperative(first);
        if (thirdPersonImperative) {
          words[0] = thirdPersonImperative;
          line = words.join(" ");
        } else if (first.toLowerCase().endsWith("ing") && first.length > 3) {
          words[0] = gerundToImperative(first);
          line = words.join(" ");
        }
      }
    }
  }

  // Step 4: Capitalize the first letter (only if no conventional prefix).
  if (!conventionalPrefix) {
    line = capitalize(line);
  }

  // Step 5: Remove trailing period.
  line = line.replace(/\.+$/, "");

  // Step 6: Reassemble with conventional prefix if present.
  if (conventionalPrefix) {
    line = line ? `${conventionalPrefix} ${line}` : conventionalPrefix;
  }

  // Step 7: Prepend ticket reference in standard format.
  if (ticket) {
    line = line ? `[${ticket}] ${line}` : `[${ticket}]`;
  }

  // Step 8: Truncate to max length.
  if (line.length > MAX_SUBJECT_LENGTH) {
    line = line.slice(0, MAX_SUBJECT_LENGTH - 3) + "...";
  }

  return line;
}

/**
 * Normalize a full commit message (subject + body).
 * Only the subject line (first line) is modified.
 * Comment lines (starting with #) are preserved as-is.
 * Messages with special git prefixes (Merge, Revert, fixup!, squash!,
 * amend!) are returned unchanged.
 */
function normalizeMessage(message) {
  if (!message || !message.trim()) return message;

  const lines = message.split("\n");

  // Find the first non-empty, non-comment line (the subject).
  let subjectIndex = -1;
  for (let i = 0; i < lines.length; i++) {
    const trimmed = lines[i].trim();
    if (trimmed && !trimmed.startsWith("#")) {
      subjectIndex = i;
      break;
    }
  }

  if (subjectIndex === -1) return message;

  // Short-circuit: preserve git-special prefixes unchanged.
  if (SPECIAL_PREFIX_RE.test(lines[subjectIndex].trim())) {
    return message;
  }

  lines[subjectIndex] = normalizeSubject(lines[subjectIndex]);

  // Ensure a blank line separates the subject from the body.
  // Look past any comment lines immediately after the subject to find the
  // next content line.  If that content line is not preceded by a blank
  // separator, insert one right after the subject.
  if (subjectIndex < lines.length - 1) {
    let nextContentIndex = -1;
    let hasBlankBefore = false;
    for (let i = subjectIndex + 1; i < lines.length; i++) {
      const trimmed = lines[i].trim();
      if (trimmed.startsWith("#")) continue; // skip comments
      if (trimmed === "") {
        hasBlankBefore = true;
        continue;
      }
      nextContentIndex = i;
      break;
    }
    if (nextContentIndex !== -1 && !hasBlankBefore) {
      lines.splice(subjectIndex + 1, 0, "");
    }
  }

  return lines.join("\n");
}

module.exports = {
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
  MAX_SUBJECT_LENGTH,
  CONVENTIONAL_PREFIXES,
  SPECIAL_PREFIX_RE,
};
