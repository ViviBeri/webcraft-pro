import test from "node:test";
import assert from "node:assert/strict";
import { summarizeBrowserReport } from "./run-paired-evaluation.mjs";

test("summarizes axe, keyboard, JavaScript, and total browser checks", () => {
  const report = {
    schemaVersion: 1,
    browser: "Chromium",
    browserVersion: "test-version",
    checks: [
      { name: "navigation", pass: true },
      { name: "axe: color-contrast", pass: false },
      { name: "axe: label", pass: false },
      { name: "keyboard-tab-order-and-focus", pass: false },
      { name: "keyboard-tab-order-and-focus", pass: true },
      { name: "uncaught-javascript-errors", pass: false },
    ],
    summary: { passed: 2, failed: 4 },
  };
  assert.deepEqual(summarizeBrowserReport(report), {
    passed: 2,
    failed: 4,
    axeViolations: 2,
    keyboardFailures: 1,
    javascriptErrors: 1,
  });
});

test("rejects malformed browser reports", () => {
  assert.throws(() => summarizeBrowserReport({ checks: [] }), /invalid report/);
});


test("rejects inconsistent report totals and missing browser version", () => {
  const report = {
    schemaVersion: 1,
    browser: "Chromium",
    browserVersion: "test",
    checks: [{ name: "navigation", pass: true }],
    summary: { passed: 0, failed: 0 },
  };
  assert.throws(() => summarizeBrowserReport(report), /invalid report/);
  report.summary = { passed: 1, failed: 0 };
  delete report.browserVersion;
  assert.throws(() => summarizeBrowserReport(report), /invalid report/);
});
