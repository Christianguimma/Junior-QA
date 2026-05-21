#!/usr/bin/env node

import { execFileSync } from 'node:child_process';
import { realpathSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const workspaceRoot = realpathSync(resolve(__dirname, '..'));
const dashboardPorts = new Set(['3100']);
const serverCommandPattern =
  /\b(next|next-server|vite|webpack|turbo|tsx|node|npm|pnpm|yarn|bun)\b/i;
const editorHelperPattern =
  /(Visual Studio Code\.app|\/\.vscode\/extensions\/|\/Contents\/Resources\/app\/extensions\/)/i;

function run(command, args) {
  try {
    return execFileSync(command, args, { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] });
  } catch {
    return '';
  }
}

function readProcesses() {
  return run('ps', ['-axo', 'pid=,ppid=,command='])
    .split('\n')
    .map((line) => {
      const match = line.trim().match(/^(\d+)\s+(\d+)\s+(.+)$/);
      if (!match) return null;
      return {
        pid: Number(match[1]),
        ppid: Number(match[2]),
        command: match[3],
      };
    })
    .filter(Boolean);
}

function readListeningPorts() {
  const byPid = new Map();
  const output = run('lsof', ['-nP', '-iTCP', '-sTCP:LISTEN']);

  for (const line of output.split('\n').slice(1)) {
    const columns = line.trim().split(/\s+/);
    const pid = Number(columns[1]);
    const portMatch = line.match(/:(\d+)\s+\(LISTEN\)/);

    if (!pid || !portMatch) continue;

    const ports = byPid.get(pid) ?? new Set();
    ports.add(portMatch[1]);
    byPid.set(pid, ports);
  }

  return byPid;
}

function readCwd(pid) {
  const output = run('lsof', ['-a', '-p', String(pid), '-d', 'cwd', '-Fn']);
  const cwdLine = output.split('\n').find((line) => line.startsWith('n'));

  if (!cwdLine) return '';

  try {
    return realpathSync(cwdLine.slice(1));
  } catch {
    return cwdLine.slice(1);
  }
}

function isInsideWorkspace(path) {
  return path === workspaceRoot || path.startsWith(`${workspaceRoot}/`);
}

function collectDescendants(seedPids, processes) {
  const childrenByParent = new Map();

  for (const processInfo of processes) {
    const children = childrenByParent.get(processInfo.ppid) ?? [];
    children.push(processInfo.pid);
    childrenByParent.set(processInfo.ppid, children);
  }

  const collected = new Set(seedPids);
  const queue = [...seedPids];

  while (queue.length) {
    const pid = queue.shift();
    for (const childPid of childrenByParent.get(pid) ?? []) {
      if (collected.has(childPid)) continue;
      collected.add(childPid);
      queue.push(childPid);
    }
  }

  return collected;
}

function isAlive(pid) {
  try {
    process.kill(pid, 0);
    return true;
  } catch {
    return false;
  }
}

const processes = readProcesses();
const listeningPortsByPid = readListeningPorts();
const ownPids = new Set([process.pid, process.ppid]);
const seedPids = new Set();
const reasons = new Map();

for (const processInfo of processes) {
  if (ownPids.has(processInfo.pid)) continue;

  const ports = listeningPortsByPid.get(processInfo.pid) ?? new Set();
  const cwd = readCwd(processInfo.pid);
  const hasListeningPort = ports.size > 0;
  const isEditorHelper = editorHelperPattern.test(processInfo.command);
  const isWorkspaceServer =
    hasListeningPort &&
    isInsideWorkspace(cwd) &&
    serverCommandPattern.test(processInfo.command) &&
    !isEditorHelper;
  const isDashboardPortServer =
    [...ports].some((port) => dashboardPorts.has(port)) &&
    serverCommandPattern.test(processInfo.command) &&
    !isEditorHelper;

  if (!isWorkspaceServer && !isDashboardPortServer) continue;

  seedPids.add(processInfo.pid);
  reasons.set(processInfo.pid, {
    command: processInfo.command,
    cwd,
    ports: [...ports],
  });
}

const pidsToKill = [...collectDescendants(seedPids, processes)]
  .filter((pid) => !ownPids.has(pid))
  .sort((a, b) => b - a);

if (!pidsToKill.length) {
  console.log(`No workspace servers found under ${workspaceRoot}.`);
  process.exit(0);
}

console.log('Stopping workspace servers:');
for (const pid of pidsToKill) {
  const reason = reasons.get(pid);
  const label = reason
    ? `${reason.command}${reason.ports.length ? ` on :${reason.ports.join(',:')}` : ''}`
    : 'child process';
  console.log(`- ${pid}: ${label}`);
}

for (const pid of pidsToKill) {
  try {
    process.kill(pid, 'SIGTERM');
  } catch {
    // Already gone.
  }
}

await new Promise((resolveWait) => setTimeout(resolveWait, 800));

for (const pid of pidsToKill) {
  if (!isAlive(pid)) continue;
  try {
    process.kill(pid, 'SIGKILL');
    console.log(`Force-stopped ${pid}.`);
  } catch {
    // Already gone.
  }
}
