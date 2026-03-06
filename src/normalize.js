"use strict";

// Common gerund-to-imperative mappings.
const GERUND_MAP = {
  adding: "Add",
  removing: "Remove",
  fixing: "Fix",
  updating: "Update",
  changing: "Change",
  creating: "Create",
  deleting: "Delete",
  moving: "Move",
  renaming: "Rename",
  refactoring: "Refactor",
  improving: "Improve",
  implementing: "Implement",
  introducing: "Introduce",
  handling: "Handle",
  enabling: "Enable",
  disabling: "Disable",
  replacing: "Replace",
  merging: "Merge",
  splitting: "Split",
  converting: "Convert",
  migrating: "Migrate",
  upgrading: "Upgrade",
  downgrading: "Downgrade",
  configuring: "Configure",
  setting: "Set",
  getting: "Get",
  making: "Make",
  running: "Run",
  testing: "Test",
  logging: "Log",
  supporting: "Support",
  bumping: "Bump",
  cleaning: "Clean",
  dropping: "Drop",
  wrapping: "Wrap",
  loading: "Load",
  building: "Build",
  formatting: "Format",
  committing: "Commit",
  skipping: "Skip",
  pinning: "Pin",
  shipping: "Ship",
  stripping: "Strip",
  stopping: "Stop",
  mapping: "Map",
  tagging: "Tag",
  flagging: "Flag",
  trimming: "Trim",
  scanning: "Scan",
  planning: "Plan",
  patching: "Patch",
  watching: "Watch",
  catching: "Catch",
  fetching: "Fetch",
  matching: "Match",
  launching: "Launch",
  dispatching: "Dispatch",
  publishing: "Publish",
  finishing: "Finish",
  establishing: "Establish",
  deprecating: "Deprecate",
  generating: "Generate",
  validating: "Validate",
  initializing: "Initialize",
  normalizing: "Normalize",
  serializing: "Serialize",
  optimizing: "Optimize",
  synchronizing: "Synchronize",
  documenting: "Document",
  abstracting: "Abstract",
  extracting: "Extract",
  restructuring: "Restructure",
  rewriting: "Rewrite",
  reverting: "Revert",
  restoring: "Restore",
};

// Common past-tense-to-imperative mappings.
// Covers regular (-ed) and common irregular past tenses used in commit messages.
const PAST_TENSE_MAP = {
  added: "Add",
  removed: "Remove",
  fixed: "Fix",
  updated: "Update",
  changed: "Change",
  created: "Create",
  deleted: "Delete",
  moved: "Move",
  renamed: "Rename",
  refactored: "Refactor",
  improved: "Improve",
  implemented: "Implement",
  introduced: "Introduce",
  handled: "Handle",
  enabled: "Enable",
  disabled: "Disable",
  replaced: "Replace",
  merged: "Merge",
  converted: "Convert",
  migrated: "Migrate",
  upgraded: "Upgrade",
  downgraded: "Downgrade",
  configured: "Configure",
  made: "Make",
  ran: "Run",
  tested: "Test",
  logged: "Log",
  supported: "Support",
  bumped: "Bump",
  cleaned: "Clean",
  dropped: "Drop",
  wrapped: "Wrap",
  loaded: "Load",
  built: "Build",
  formatted: "Format",
  committed: "Commit",
  skipped: "Skip",
  pinned: "Pin",
  shipped: "Ship",
  stripped: "Strip",
  stopped: "Stop",
  mapped: "Map",
  tagged: "Tag",
  flagged: "Flag",
  trimmed: "Trim",
  scanned: "Scan",
  planned: "Plan",
  patched: "Patch",
  watched: "Watch",
  caught: "Catch",
  fetched: "Fetch",
  matched: "Match",
  launched: "Launch",
  dispatched: "Dispatch",
  published: "Publish",
  finished: "Finish",
  established: "Establish",
  deprecated: "Deprecate",
  generated: "Generate",
  validated: "Validate",
  initialized: "Initialize",
  normalized: "Normalize",
  serialized: "Serialize",
  optimized: "Optimize",
  synchronized: "Synchronize",
  documented: "Document",
  abstracted: "Abstract",
  extracted: "Extract",
  restructured: "Restructure",
  rewrote: "Rewrite",
  reverted: "Revert",
  restored: "Restore",
  set: "Set",
  got: "Get",
  split: "Split",
};

// Common third-person singular present tense to imperative mappings.
// Covers verbs like "Adds", "Fixes", "Updates" commonly found in commit messages.
const THIRD_PERSON_MAP = {
  adds: "Add",
  removes: "Remove",
  fixes: "Fix",
  updates: "Update",
  changes: "Change",
  creates: "Create",
  deletes: "Delete",
  moves: "Move",
  renames: "Rename",
  refactors: "Refactor",
  improves: "Improve",
  implements: "Implement",
  introduces: "Introduce",
  handles: "Handle",
  enables: "Enable",
  disables: "Disable",
  replaces: "Replace",
  merges: "Merge",
  splits: "Split",
  converts: "Convert",
  migrates: "Migrate",
  upgrades: "Upgrade",
  downgrades: "Downgrade",
  configures: "Configure",
  sets: "Set",
  gets: "Get",
  makes: "Make",
  runs: "Run",
  tests: "Test",
  logs: "Log",
  supports: "Support",
  bumps: "Bump",
  cleans: "Clean",
  drops: "Drop",
  wraps: "Wrap",
  loads: "Load",
  builds: "Build",
  formats: "Format",
  commits: "Commit",
  skips: "Skip",
  pins: "Pin",
  ships: "Ship",
  strips: "Strip",
  stops: "Stop",
  maps: "Map",
  tags: "Tag",
  flags: "Flag",
  trims: "Trim",
  scans: "Scan",
  plans: "Plan",
  patches: "Patch",
  watches: "Watch",
  catches: "Catch",
  fetches: "Fetch",
  matches: "Match",
  launches: "Launch",
  dispatches: "Dispatch",
  publishes: "Publish",
  finishes: "Finish",
  establishes: "Establish",
  deprecates: "Deprecate",
  generates: "Generate",
  validates: "Validate",
  initializes: "Initialize",
  normalizes: "Normalize",
  serializes: "Serialize",
  optimizes: "Optimize",
  synchronizes: "Synchronize",
  documents: "Document",
  abstracts: "Abstract",
  extracts: "Extract",
  restructures: "Restructure",
  rewrites: "Rewrite",
  reverts: "Revert",
  restores: "Restore",
};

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

// Matches a conventional commit prefix line: "type: message", "type(scope): message",
// "type!: message", or "type(scope)!: message" (breaking change indicator per Conventional Commits spec).
const CONVENTIONAL_RE =
  /^([a-z]+)(\([^)]*\))?(!)?\s*:\s*(.*)$/;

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
 * 2. Recognize and preserve conventional commit prefixes (feat, fix, etc.), including breaking change indicator (!)
 * 3. Convert leading verb to imperative mood (past tense, third-person singular, or gerund)
 * 4. Capitalize the first letter of the subject (unless conventional prefix)
 * 5. Remove trailing period from subject
 * 6. Collapse excess whitespace in subject
 * 7. Truncate subject to 72 characters (with ellipsis)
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
    conventionalPrefix = conventionalMatch[1] + (conventionalMatch[2] || "") + (conventionalMatch[3] || "") + ":";
    line = conventionalMatch[4].trim();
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

  // Step 6: Collapse excess whitespace in subject.
  line = line.replace(/ {2,}/g, " ").trim();

  // Step 7: Reassemble with conventional prefix if present.
  if (conventionalPrefix) {
    line = line ? `${conventionalPrefix} ${line}` : conventionalPrefix;
  }

  // Step 8: Prepend ticket reference in standard format.
  if (ticket) {
    line = line ? `[${ticket}] ${line}` : `[${ticket}]`;
  }

  // Step 9: Truncate to max length.
  if (line.length > MAX_SUBJECT_LENGTH) {
    line = line.slice(0, MAX_SUBJECT_LENGTH - 3) + "...";
  }

  return line;
}

/**
 * Normalize a full commit message (subject + body).
 * Only the subject line (first line) is modified.
 * Comment lines (starting with #) are preserved as-is.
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
  GERUND_MAP,
  PAST_TENSE_MAP,
  THIRD_PERSON_MAP,
  MAX_SUBJECT_LENGTH,
  CONVENTIONAL_PREFIXES,
};
