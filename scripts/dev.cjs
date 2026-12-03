const { spawn } = require("node:child_process");

const path = require("node:path");
const root = path.resolve(__dirname, "..");
const commands = [
  {
    name: "backend",
    cwd: path.join(root, "backend"),
    args: [path.join(root, "backend", "scripts", "run-tsx.cjs"), "watch", "src/index.ts"],
  },
  {
    name: "website",
    cwd: path.join(root, "website"),
    args: [require.resolve("next/dist/bin/next"), "dev", "--webpack", "--port", "3000"],
  },
];
let shuttingDown = false;
const children = [];

function shutdown(code = 0) {
  if (shuttingDown) return;
  shuttingDown = true;
  for (const child of children) {
    if (child.exitCode === null && !child.killed) child.kill("SIGTERM");
  }
  process.exitCode = code;
}

for (const command of commands) {
  const child = spawn(process.execPath, command.args, {
    cwd: command.cwd,
    stdio: "inherit",
  });
  children.push(child);
  child.on("error", (error) => {
    console.error(`[dev] Could not start ${command.name}:`, error.message);
    shutdown(1);
  });
  child.on("exit", (code) => {
    if (!shuttingDown) shutdown(code ?? 1);
  });
}

process.on("SIGINT", () => shutdown(130));
process.on("SIGTERM", () => shutdown(143));
