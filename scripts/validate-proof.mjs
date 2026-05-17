import fs from "node:fs";

const workflow = JSON.parse(fs.readFileSync(new URL("../leadgen-api-zip-orchestrator.workflow.json", import.meta.url), "utf8"));
const nodeNames = new Set((workflow.nodes || []).map((node) => node.name));
const requiredNodes = [
  "Webhook - Leadgen Package Request",
  "Normalize Leadgen Request",
  "Validate ZIP Inputs",
  "IF Package Ready",
  "Build ZIP Upload Payload",
  "Block Incomplete Package",
  "Summarize Leadgen Package",
  "Respond With Package Plan"
];
const missingNodes = requiredNodes.filter((name) => !nodeNames.has(name));
const serialized = JSON.stringify(workflow).toLowerCase();
const requiredSignals = ["apify", "zip", "base64", "api", "manifest", "html", "metadata", "assets", "retry"];
const missingSignals = requiredSignals.filter((signal) => !serialized.includes(signal));
const result = { status: missingNodes.length || missingSignals.length ? "FAIL" : "PASS", workflowName: workflow.name, nodeCount: workflow.nodes?.length || 0, missingNodes, missingSignals };
console.log(JSON.stringify(result, null, 2));
if (result.status !== "PASS") process.exit(1);

