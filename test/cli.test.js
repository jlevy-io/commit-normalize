"use strict";

const { describe, it } = require("node:test");
const assert = require("node:assert/strict");
const { execFileSync } = require("node:child_process");
const fs = require("node:fs");
const path = require("node:path");
const os = require("node:os");

const CLI = path.resolve(__dirname, "../src/cli.js");

function runCLI(args, input) {
  try {
    const result = execFileSync(process.execPath, [CLI, ...args], {
      input,
      encoding: "utf8",
      timeout: 5000,
    });
    return { stdout: result, exitCode: 0 };
  } catch (err) {
    return { stdout: err.stdout || "", stderr: err.stderr || "", exitCode: err.status };
  }
}

describe("--check flag", () => {
  it("exits 0 for an already-normalized message via stdin", () => {
    const { exitCode } = runCLI(["--check"], "Fix the bug\n");
    assert.equal(exitCode, 0);
  });

  it("exits 1 for a message that needs normalization via stdin", () => {
    const { exitCode, stderr } = runCLI(["--check"], "fixing the bug.\n");
    assert.equal(exitCode, 1);
    assert.ok(stderr.includes("needs normalization"));
  });

  it("exits 0 for already-normalized file", () => {
    const tmpFile = path.join(os.tmpdir(), `cn-test-${Date.now()}.txt`);
    fs.writeFileSync(tmpFile, "Fix the bug\n", "utf8");
    try {
      const { exitCode } = runCLI(["--check", tmpFile]);
      assert.equal(exitCode, 0);
    } finally {
      fs.unlinkSync(tmpFile);
    }
  });

  it("exits 1 for a file that needs normalization", () => {
    const tmpFile = path.join(os.tmpdir(), `cn-test-${Date.now()}.txt`);
    fs.writeFileSync(tmpFile, "fixing the bug.\n", "utf8");
    try {
      const { exitCode, stderr } = runCLI(["--check", tmpFile]);
      assert.equal(exitCode, 1);
      assert.ok(stderr.includes("needs normalization"));
    } finally {
      fs.unlinkSync(tmpFile);
    }
  });

  it("does not modify the file in --check mode", () => {
    const tmpFile = path.join(os.tmpdir(), `cn-test-${Date.now()}.txt`);
    const original = "fixing the bug.\n";
    fs.writeFileSync(tmpFile, original, "utf8");
    try {
      runCLI(["--check", tmpFile]);
      const after = fs.readFileSync(tmpFile, "utf8");
      assert.equal(after, original, "File should not be modified in --check mode");
    } finally {
      fs.unlinkSync(tmpFile);
    }
  });

  it("exits 1 when blank line is missing between subject and body", () => {
    const { exitCode } = runCLI(["--check"], "Fix the bug\nBody text here.\n");
    assert.equal(exitCode, 1);
  });

  it("exits 0 when blank line is present between subject and body", () => {
    const { exitCode } = runCLI(["--check"], "Fix the bug\n\nBody text here.\n");
    assert.equal(exitCode, 0);
  });
});
