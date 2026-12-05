import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import path from "node:path";
import { validateRun } from "./validate-evaluation.mjs";

const dir = path.dirname(fileURLToPath(import.meta.url));
const sample = JSON.parse(await readFile(path.join(dir, "run.example.json"), "utf8"));
const tasksData = JSON.parse(await readFile(path.join(dir, "tasks.json"), "utf8"));
const taskIds = new Set(tasksData.tasks.map((task) => task.id));

const validate = (run) => validateRun(run, taskIds);

test("accepts the documented paired example", () => {
  assert.deepEqual(validate(sample), []);
});

test("rejects an unknown task", () => {
  const run = structuredClone(sample);
  run.taskId = "unknown-task";
  assert.ok(validate(run).some((error) => error.includes("taskId")));
});

test("rejects a missing skills-on comparison", () => {
  const run = structuredClone(sample);
  delete run.repetitions[0].conditions.skillsOn;
  assert.ok(validate(run).some((error) => error.includes("conditions.skillsOn")));
});

test("rejects negative and non-integer metrics", () => {
  const run = structuredClone(sample);
  run.repetitions[0].conditions.skillsOff.browserReport.axeViolations = -1;
  run.repetitions[0].conditions.skillsOn.browserReport.failed = 0.5;
  const errors = validate(run);
  assert.ok(errors.some((error) => error.includes("browserReport.axeViolations")));
  assert.ok(errors.some((error) => error.includes("browserReport.failed")));
});

test("rejects duplicate repetition indexes", () => {
  const run = structuredClone(sample);
  run.repetitions.push(structuredClone(run.repetitions[0]));
  assert.ok(validate(run).some((error) => error.includes("repetitions[1].index")));
});
