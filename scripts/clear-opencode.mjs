#!/usr/bin/env node
// List OpenCode sessions in the current workspace and delete them after confirmation.
import { execFileSync } from "node:child_process";
import { createInterface } from "node:readline";

function runOpencode(args) {
  return execFileSync("opencode", args, { encoding: "utf8" });
}

let sessions;
try {
  sessions = JSON.parse(runOpencode(["session", "list", "--format", "json", "-n", "100000"]));
} catch (error) {
  console.error("Failed to list OpenCode sessions. Is the opencode CLI installed?");
  console.error(error.message);
  process.exit(1);
}

if (!Array.isArray(sessions)) {
  console.error("Unexpected output from `opencode session list`.");
  process.exit(1);
}

if (sessions.length === 0) {
  console.log("No OpenCode sessions found in this workspace.");
  process.exit(0);
}

console.log(`OpenCode sessions in ${process.cwd()} (${sessions.length}):`);
for (const session of sessions) {
  const updated = session.updated ? new Date(session.updated).toISOString() : "-";
  const title = String(session.title ?? "").replace(/\s+/g, " ").trim();
  console.log(`  ${session.id}  ${updated}  ${title}`);
}

const rl = createInterface({ input: process.stdin, output: process.stdout });
const answer = await new Promise((resolve) => {
  rl.question(`\nDelete all ${sessions.length} session(s)? [y/N] `, resolve);
});
rl.close();

if (!/^(y|yes)$/i.test(answer.trim())) {
  console.log("Aborted; no sessions were deleted.");
  process.exit(0);
}

let failed = 0;
for (const session of sessions) {
  try {
    runOpencode(["session", "delete", session.id]);
    console.log(`Deleted ${session.id}`);
  } catch (error) {
    failed += 1;
    console.error(`Failed to delete ${session.id}: ${error.message}`);
  }
}

if (failed > 0) {
  console.error(`${failed} session(s) could not be deleted.`);
  process.exit(1);
}

console.log(`Deleted ${sessions.length} session(s).`);
