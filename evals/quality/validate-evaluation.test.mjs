import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import path from "node:path";

const dir = path.dirname(fileURLToPath(import.meta.url));
const sample = JSON.parse(await readFile(path.join(dir, "run.example.json"), "utf8"));
const tasksData = JSON.parse(await readFile(path.join(dir, "tasks.json"), "utf8"));
const taskIds = new Set(tasksData.tasks.map((task) => task.id));

function validate(run) {
  const errors = [];
  if (run.schemaVersion !== 1) errors.push("schemaVersion");
  if (!taskIds.has(run.taskId)) errors.push("taskId");
  if (!/^[a-f0-9]{40}$/i.test(run.repositoryCommit || "")) errors.push("repositoryCommit");
  if (!/^[a-f0-9]{64}$/i.test(run.promptSha256 || "")) errors.push("promptSha256");
  if (!Array.isArray(run.repetitions) || run.repetitions.length === 0) errors.push("repetitions");
  else {
    const indexes = new Set();
    for (const repetition of run.repetitions) {
      if (!Number.isInteger(repetition.index) || repetition.index < 1 || indexes.has(repetition.index)) errors.push("repetition.index");
      indexes.add(repetition.index);
      for (const key of ["skillsOff", "skillsOn"]) {
        const condition = repetition.conditions?.[key];
        if (!condition || typeof condition.taskCompleted !== "boolean" || !condition.taskEvidence?.trim()) errors.push(key);
        for (const metric of ["passed", "failed", "axeViolations", "keyboardFailures", "javascriptErrors"]) {
          if (!Number.isInteger(condition?.browserReport?.[metric]) || condition.browserReport[metric] < 0) errors.push(key + "." + metric);
        }
      }
    }
  }
  if (!Array.isArray(run.limitations) || run.limitations.length === 0) errors.push("limitations");
  return errors;
}

test("accepts the documented paired example", () => {
  assert.deepEqual(validate(sample), []);
});

test("rejects an unknown task", () => {
  const run = structuredClone(sample);
  run.taskId = "unknown-task";
  assert.ok(validate(run).includes("taskId"));
});

test("rejects a missing skills-on comparison", () => {
  const run = structuredClone(sample);
  delete run.repetitions[0].conditions.skillsOn;
  assert.ok(validate(run).includes("skillsOn"));
});

test("rejects negative and non-integer metrics", () => {
  const run = structuredClone(sample);
  run.repetitions[0].conditions.skillsOff.browserReport.axeViolations = -1;
  run.repetitions[0].conditions.skillsOn.browserReport.failed = 0.5;
  assert.ok(validate(run).includes("skillsOff.axeViolations"));
  assert.ok(validate(run).includes("skillsOn.failed"));
});

test("rejects duplicate repetition indexes", () => {
  const run = structuredClone(sample);
  run.repetitions.push(structuredClone(run.repetitions[0]));
  assert.ok(validate(run).includes("repetition.index"));
});
