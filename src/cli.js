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
  commit-normalize --help       Show this help
  commit-normalize --version    Show version`);
  process.exit(0);
}

if (args.length >= 1) {
  // File mode: read file, normalize, write back (for commit-msg hook).
  const filePath = args[0];
  try {
    const content = fs.readFileSync(filePath, "utf8");
    const normalized = normalizeMessage(content);
    fs.writeFileSync(filePath, normalized, "utf8");
  } catch (err) {
    console.error(`commit-normalize: ${err.message}`);
    process.exit(1);
  }
} else if (!process.stdin.isTTY) {
  // Stdin mode: read from pipe, normalize, write to stdout.
  let input = "";
  process.stdin.setEncoding("utf8");
  process.stdin.on("data", (chunk) => { input += chunk; });
  process.stdin.on("end", () => {
    process.stdout.write(normalizeMessage(input));
  });
} else {
  console.error("commit-normalize: no input. Use --help for usage.");
  process.exit(1);
}
