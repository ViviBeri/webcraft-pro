import { readFile } from "node:fs/promises";
import { realpathSync } from "node:fs";
import path from "node:path";
import process from "node:process";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");

function isObject(value) {
  return value !== null && typeof value === "object" && !Array.isArray(value);
}

export function validateRun(run, tasks) {
  const errors = [];
  const requiredText = [
    "evaluationId", "taskId", "provider", "model", "runner", "runnerVersion",
    "repositoryCommit", "promptSha256", "fixtureId", "browser", "browserVersion",
  ];
  if (!isObject(run)) return ["Run record must be a JSON object."];
  if (run.schemaVersion !== 1) errors.push("schemaVersion must equal 1.");
  for (const key of requiredText) {
    if (typeof run[key] !== "string" || !run[key].trim()) errors.push(key + " must be a non-empty string.");
  }
  if (!tasks.has(run.taskId)) errors.push("taskId must reference an entry in tasks.json.");
  if (!/^[a-f0-9]{40}$/i.test(run.repositoryCommit || "")) errors.push("repositoryCommit must be a 40-character commit SHA.");
  if (!/^[a-f0-9]{64}$/i.test(run.promptSha256 || "")) errors.push("promptSha256 must be a 64-character SHA-256 hex digest.");
  if (!isObject(run.settings)) errors.push("settings must be an object.");
  if (!isObject(run.toolVersions) || !["playwright", "axeCorePlaywright", "webCraftPro"].every((k) => typeof run.toolVersions[k] === "string" && run.toolVersions[k].trim())) {
    errors.push("toolVersions must include non-empty playwright, axeCorePlaywright, and webCraftPro versions.");
  }
  if (!Array.isArray(run.repetitions) || run.repetitions.length === 0) {
    errors.push("repetitions must contain at least one paired repetition.");
  } else {
    const indexes = new Set();
    for (const [position, repetition] of run.repetitions.entries()) {
      const prefix = "repetitions[" + position + "]";
      if (!isObject(repetition)) {
        errors.push(prefix + " must be an object.");
        continue;
      }
      if (!Number.isInteger(repetition.index) || repetition.index < 1 || indexes.has(repetition.index)) {
        errors.push(prefix + ".index must be a unique positive integer.");
      } else indexes.add(repetition.index);
      if (typeof repetition.startedAt !== "string" || Number.isNaN(Date.parse(repetition.startedAt))) {
        errors.push(prefix + ".startedAt must be a valid timestamp.");
      }
      if (!isObject(repetition.conditions)) {
        errors.push(prefix + ".conditions must be an object.");
        continue;
      }
      for (const conditionName of ["skillsOff", "skillsOn"]) {
        const condition = repetition.conditions[conditionName];
        if (!isObject(condition)) {
          errors.push(prefix + ".conditions." + conditionName + " is required.");
          continue;
        }
        if (typeof condition.taskCompleted !== "boolean") errors.push(prefix + "." + conditionName + ".taskCompleted must be boolean.");
        if (typeof condition.taskEvidence !== "string" || !condition.taskEvidence.trim()) errors.push(prefix + "." + conditionName + ".taskEvidence must explain the review evidence.");
        const report = condition.browserReport;
        if (!isObject(report)) {
          errors.push(prefix + "." + conditionName + ".browserReport must be an object.");
          continue;
        }
        for (const metric of ["passed", "failed", "axeViolations", "keyboardFailures", "javascriptErrors"]) {
          if (!Number.isInteger(report[metric]) || report[metric] < 0) {
            errors.push(prefix + "." + conditionName + ".browserReport." + metric + " must be a non-negative integer.");
          }
        }
      }
    }
  }
  if (!Array.isArray(run.limitations) || run.limitations.length === 0 || run.limitations.some((item) => typeof item !== "string" || !item.trim())) {
    errors.push("limitations must be a non-empty array of explanatory strings.");
  }
  return errors;
}

async function main() {
  const args = process.argv.slice(2);
  if (args.includes("--help") || args.length === 0) {
    process.stdout.write("Usage: node evals/quality/validate-evaluation.mjs --file <run.json>\n");
    return args.includes("--help") ? 0 : 2;
  }
  if (args.length !== 2 || args[0] !== "--file" || !args[1]) {
    process.stderr.write("Expected --file <run.json>.\n");
    return 2;
  }
  try {
    const [runText, tasksText] = await Promise.all([
      readFile(path.resolve(args[1]), "utf8"),
      readFile(path.join(root, "evals/quality/tasks.json"), "utf8"),
    ]);
    const run = JSON.parse(runText);
    const tasksData = JSON.parse(tasksText);
    if (tasksData.schemaVersion !== 1 || !Array.isArray(tasksData.tasks)) throw new Error("tasks.json has an unsupported schema.");
    const tasks = new Set(tasksData.tasks.map((task) => task.id));
    const errors = validateRun(run, tasks);
    if (errors.length) {
      process.stderr.write(errors.map((error) => "- " + error).join("\n") + "\n");
      return 1;
    }
    process.stdout.write("Evaluation record is structurally valid. This does not verify model outputs or browser reports.\n");
    return 0;
  } catch (error) {
    process.stderr.write("Cannot validate evaluation record: " + error.message + "\n");
    return 2;
  }
}

if (process.argv[1] && pathToFileURL(realpathSync(process.argv[1])).href === import.meta.url) {
  main().then((code) => { process.exitCode = code; });
}
