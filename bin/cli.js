#!/usr/bin/env node
'use strict';

/**
 * @engineering-science/seges.ai
 *
 * Starts a local stdio MCP server that connects to the public Seges.ai
 * remote MCP server over Streamable HTTP:
 *
 *   https://seges.ai/api/mcp
 *
 * Sign-in uses OAuth 2.1 with PKCE. On first use, the browser opens the
 * Seges.ai sign-in page; after approval, the sign-in is cached locally and
 * refreshed automatically.
 *
 * This package is a thin launcher around the independently maintained
 * "mcp-remote" package (https://www.npmjs.com/package/mcp-remote), which
 * does the stdio <-> HTTP proxying. It contains no Seges.ai server logic.
 *
 * Once the child process starts, stdout is the MCP JSON-RPC transport, so
 * this launcher only writes diagnostics to stderr.
 */

const { spawn } = require('node:child_process');
const { ENDPOINT } = require('../index.cjs');
const PKG = require('../package.json');

function printHelp() {
  process.stdout.write(
    PKG.name + ' v' + PKG.version + '\n\n' +
      'Local stdio launcher for the public Seges.ai remote MCP server\n' +
      '(Streamable HTTP, OAuth 2.1 PKCE):\n\n' +
      '  ' + ENDPOINT + '\n\n' +
      'Usage:\n' +
      '  npx -y ' + PKG.name + ' [options] [mcp-remote options...]\n\n' +
      'Options:\n' +
      '  --endpoint <url>   Connect to a different MCP endpoint (default: ' + ENDPOINT + ')\n' +
      '  -h, --help         Show this help\n' +
      '  -v, --version      Print the package version\n\n' +
      'Any other arguments are forwarded to mcp-remote, for example --debug.\n\n' +
      'Website: https://seges.ai    Demo: https://seges.ai/demo/farm\n'
  );
}

const argv = process.argv.slice(2);

if (argv.includes('--help') || argv.includes('-h')) {
  printHelp();
  process.exit(0);
}

if (argv.includes('--version') || argv.includes('-v')) {
  process.stdout.write(PKG.version + '\n');
  process.exit(0);
}

let targetUrl = ENDPOINT;
const forward = [];
for (let i = 0; i < argv.length; i++) {
  const arg = argv[i];
  if (arg === '--endpoint') {
    const value = argv[i + 1];
    if (!value || value.startsWith('-')) {
      console.error('[seges-mcp] --endpoint needs a URL, e.g. --endpoint ' + ENDPOINT);
      process.exit(1);
    }
    targetUrl = value;
    i++;
  } else if (arg.startsWith('--endpoint=')) {
    targetUrl = arg.slice('--endpoint='.length);
  } else {
    forward.push(arg);
  }
}

try {
  const parsed = new URL(targetUrl);
  if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') throw new Error('unsupported protocol');
} catch (err) {
  console.error('[seges-mcp] Invalid endpoint URL: ' + targetUrl);
  process.exit(1);
}

let proxyEntry;
try {
  // Run mcp-remote's entry file with the current Node executable so it works
  // the same way on Windows, macOS, and Linux (no shell, no .cmd shims).
  proxyEntry = require.resolve('mcp-remote/dist/proxy.js');
} catch (err) {
  console.error(
    '[seges-mcp] Could not locate the "mcp-remote" dependency. ' +
      'Reinstall with: npm install -g ' + PKG.name + '\n' +
      'Underlying error: ' + err.message
  );
  process.exit(1);
}

const child = spawn(process.execPath, [proxyEntry, targetUrl, ...forward], {
  stdio: 'inherit',
});

child.on('error', (err) => {
  console.error('[seges-mcp] Failed to start mcp-remote: ' + err.message);
  process.exit(1);
});

child.on('exit', (code, signal) => {
  if (signal) {
    process.kill(process.pid, signal);
    return;
  }
  process.exit(code === null ? 1 : code);
});

for (const sig of ['SIGINT', 'SIGTERM']) {
  process.on(sig, () => {
    child.kill(sig);
  });
}
