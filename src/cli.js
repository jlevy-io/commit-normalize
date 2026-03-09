#!/usr/bin/env node
"use strict";

const fs = require("fs");
const { normalizeMessage } = require("./normalize");

/**
 * Usage:
 *   commit-normalize <file>   Normalize the commit message in <file> (git hook mode)
 *   echo "msg" | commit-normalize   Normalize from stdin, print to stdout
 */

const args = process.argv.slice(2);

if (args.includes("--version") || args.includes("-V")) {
  const { version } = require("../package.json");
  console.log(version);
  process.exit(0);
}

if (args.includes("--help") || args.includes("-h")) {
  console.log(`Usage:
  commit-normalize <file>       Normalize commit message in-place (git hook mode)
  echo "msg" | commit-normalize Normalize from stdin, write to stdout
  commit-normalize --check <file>   Exit 1 if message needs normalization (CI mode)
  echo "msg" | commit-normalize --check  Check from stdin
  commit-normalize --help       Show this help
  commit-normalize --version    Show version`);
  process.exit(0);
}

const checkMode = args.includes("--check");
const positionalArgs = args.filter((a) => a !== "--check");

if (positionalArgs.length >= 1) {
  const filePath = positionalArgs[0];
  try {
    const content = fs.readFileSync(filePath, "utf8");
    const normalized = normalizeMessage(content);
    if (checkMode) {
      if (content !== normalized) {
        console.error("commit-normalize: message needs normalization");
        process.exit(1);
      }
    } else {
      // File mode: normalize in place (for commit-msg hook).
      fs.writeFileSync(filePath, normalized, "utf8");
    }
  } catch (err) {
    console.error(`commit-normalize: ${err.message}`);
    process.exit(1);
  }
} else if (!process.stdin.isTTY) {
  // Stdin mode: read from pipe.
  let input = "";
  process.stdin.setEncoding("utf8");
  process.stdin.on("data", (chunk) => { input += chunk; });
  process.stdin.on("end", () => {
    const normalized = normalizeMessage(input);
    if (checkMode) {
      if (input !== normalized) {
        console.error("commit-normalize: message needs normalization");
        process.exit(1);
      }
    } else {
      process.stdout.write(normalized);
    }
  });
} else {
  console.error("commit-normalize: no input. Use --help for usage.");
  process.exit(1);
}
