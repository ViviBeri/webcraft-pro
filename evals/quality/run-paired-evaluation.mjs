import { createHash } from "node:crypto";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import process from "node:process";
import { spawnSync } from "node:child_process";
import { fileURLToPath, pathToFileURL } from "node:url";
import { validateRun } from "./validate-evaluation.mjs";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const taskPath = path.join(root, "evals/quality/tasks.json");
const packagePath = path.join(root, "package.json");
const checkerPath = path.join(root, "scripts/browser-checker.mjs");

function parseArgs(args) {
  const result = {};
  for (let i = 0; i < args.length; i += 1) {
    const key = args[i];
    if (key === "--help" || key === "-h") return { help: true };
    if (key !== "--config" && key !== "--output-dir") throw new Error("Unknown argument: " + key);
    const value = args[++i];
    if (!value || value.startsWith("--")) throw new Error("Missing value for " + key);
    result[key.slice(2)] = value;
  }
  if (!result.config || !result["output-dir"]) throw new Error("Both --config and --output-dir are required.");
  return result;
}

function requiredText(value, field) {
  if (typeof value !== "string" || !value.trim()) throw new Error(field + " must be a non-empty string.");
  return value.trim();
}

export function summarizeBrowserReport(report) {
  if (!report || report.schemaVersion !== 1 || !Array.isArray(report.checks) ||
      !report.checks.every((check) => check && typeof check.name === "string" && typeof check.pass === "boolean") ||
      !report.summary || !Number.isInteger(report.summary.passed) || !Number.isInteger(report.summary.failed) ||
      report.summary.passed + report.summary.failed !== report.checks.length ||
      typeof report.browser !== "string" || typeof report.browserVersion !== "string" || !report.browserVersion.trim()) {
    throw new Error("Browser checker produced an invalid report.");
  }
  const keyboard = report.checks.filter((check) => check.name === "keyboard-tab-order-and-focus");
  const jsErrors = report.checks.filter((check) => check.name === "uncaught-javascript-errors");
  return {
    passed: report.summary.passed,
    failed: report.summary.failed,
    axeViolations: report.checks.filter((check) => check.name.startsWith("axe: ")).length,
    keyboardFailures: keyboard.filter((check) => check.pass !== true).length,
    javascriptErrors: jsErrors.filter((check) => check.pass !== true).length,
  };
}

async function runCondition(condition, name, task, outputDir) {
  if (!condition || typeof condition !== "object") throw new Error(name + " condition is required.");
  const url = requiredText(condition.url, name + ".url");
  const taskEvidence = requiredText(condition.taskEvidence, name + ".taskEvidence");
  if (typeof condition.taskCompleted !== "boolean") throw new Error(name + ".taskCompleted must be a human-reviewed boolean.");
  const reportDir = path.join(outputDir, name);
  const args = [checkerPath, "--url", url, "--output-dir", reportDir];
  for (const selector of task.requiredSelectors) args.push("--required", selector);
  const result = spawnSync(process.execPath, args, { cwd: root, encoding: "utf8", timeout: 180000 });
  if (result.error) throw new Error(name + " browser check could not start: " + result.error.message);
  if (result.status !== 0 && result.status !== 1) {
    throw new Error(name + " browser checker failed to execute (exit " + result.status + "): " + (result.stderr || result.stdout).trim());
  }
  const reportPath = path.join(reportDir, "browser-check-report.json");
  const report = JSON.parse(await readFile(reportPath, "utf8"));
  return {
    taskCompleted: condition.taskCompleted,
    taskEvidence,
    browserReport: summarizeBrowserReport(report),
    reportPath: path.relative(outputDir, reportPath).split(path.sep).join("/"),
    browser: report.browser,
    browserVersion: report.browserVersion,
  };
}

async function main() {
  let args;
  try {
    args = parseArgs(process.argv.slice(2));
    if (args.help) {
      process.stdout.write("Usage: node evals/quality/run-paired-evaluation.mjs --config <config.json> --output-dir <directory>\n");
      return 0;
    }
  } catch (error) {
    process.stderr.write(error.message + "\n");
    return 2;
  }

  try {
    const [configText, tasksText, packageText] = await Promise.all([
      readFile(path.resolve(args.config), "utf8"),
      readFile(taskPath, "utf8"),
      readFile(packagePath, "utf8"),
    ]);
    const config = JSON.parse(configText);
    const tasksData = JSON.parse(tasksText);
    const packageData = JSON.parse(packageText);
    if (tasksData.schemaVersion !== 1 || !Array.isArray(tasksData.tasks)) throw new Error("Unsupported tasks.json schema.");
    const task = tasksData.tasks.find((item) => item.id === config.taskId);
    if (!task) throw new Error("Unknown taskId: " + config.taskId);
    if (!config.settings || typeof config.settings !== "object" || Array.isArray(config.settings)) throw new Error("settings must contain the exact shared generation settings.");
    if (config.repetitionIndex !== undefined && (!Number.isInteger(config.repetitionIndex) || config.repetitionIndex < 1)) throw new Error("repetitionIndex must be a positive integer.");
    const outputDir = path.resolve(args["output-dir"]);
    await mkdir(outputDir, { recursive: true });

    const skillsOff = await runCondition(config.skillsOff, "skillsOff", task, outputDir);
    const skillsOn = await runCondition(config.skillsOn, "skillsOn", task, outputDir);
    if (skillsOff.browser !== skillsOn.browser || skillsOff.browserVersion !== skillsOn.browserVersion) {
      throw new Error("Paired conditions used different browser versions; this pair is not comparable.");
    }

    const record = {
      schemaVersion: 1,
      evaluationId: requiredText(config.evaluationId, "evaluationId"),
      taskId: task.id,
      provider: requiredText(config.provider, "provider"),
      model: requiredText(config.model, "model"),
      runner: "webcraft-paired-browser-runner",
      runnerVersion: "1.0.0",
      repositoryCommit: requiredText(config.repositoryCommit, "repositoryCommit"),
      promptSha256: createHash("sha256").update(task.prompt, "utf8").digest("hex"),
      settings: config.settings,
      fixtureId: requiredText(config.fixtureId, "fixtureId"),
      browser: skillsOff.browser,
      browserVersion: requiredText(skillsOff.browserVersion, "browserVersion"),
      toolVersions: {
        playwright: packageData.devDependencies.playwright,
        axeCorePlaywright: packageData.devDependencies["@axe-core/playwright"],
        webCraftPro: packageData.version,
      },
      repetitions: [{
        index: config.repetitionIndex ?? 1,
        startedAt: new Date().toISOString(),
        conditions: {
          skillsOff: {
            taskCompleted: skillsOff.taskCompleted,
            taskEvidence: skillsOff.taskEvidence,
            browserReport: skillsOff.browserReport,
            reportPath: skillsOff.reportPath,
          },
          skillsOn: {
            taskCompleted: skillsOn.taskCompleted,
            taskEvidence: skillsOn.taskEvidence,
            browserReport: skillsOn.browserReport,
            reportPath: skillsOn.reportPath,
          },
        },
      }],
      limitations: [
        "Model generation is external to this runner; provider and model metadata are supplied by the operator.",
        "Task completion and evidence are human-reviewed inputs, not inferred from browser checks.",
        "Only one paired repetition is executed per invocation; repeat with a new repetitionIndex for additional pairs.",
        "Chromium axe-core and bounded keyboard checks do not establish WCAG conformance.",
        "A paired observation does not establish causality or statistical significance.",
      ],
    };
    const errors = validateRun(record, new Set(tasksData.tasks.map((item) => item.id)));
    if (errors.length) throw new Error("Generated record failed validation:\n" + errors.map((item) => "- " + item).join("\n"));
    const recordPath = path.join(outputDir, "evaluation-run.json");
    await writeFile(recordPath, JSON.stringify(record, null, 2) + "\n", { flag: "wx" });
    process.stdout.write("Paired browser evaluation captured.\nRecord: " + recordPath + "\nReports: " + outputDir + "\n");
    return 0;
  } catch (error) {
    process.stderr.write("Paired evaluation failed: " + error.message + "\n");
    return 1;
  }
}

if (process.argv[1] && pathToFileURL(path.resolve(process.argv[1])).href === import.meta.url) {
  main().then((code) => { process.exitCode = code; });
}
