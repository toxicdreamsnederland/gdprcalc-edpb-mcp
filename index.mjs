#!/usr/bin/env node
/**
 * Stdio <-> Remote Streamable-HTTP MCP Bridge for GDPRCalc (https://gdprcalc.dynonode.com/mcp)
 */
import readline from 'node:readline';

const MCP_URL = process.env.GDPRCALC_MCP_URL || 'https://gdprcalc.dynonode.com/mcp';
const rl = readline.createInterface({ input: process.stdin, crlfDelay: Infinity });

rl.on('line', async line => {
  const trimmed = line.trim();
  if (!trimmed) return;
  try {
    const res = await fetch(MCP_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        ...(process.env.GDPRCALC_API_KEY ? { Authorization: `Bearer ${process.env.GDPRCALC_API_KEY}` } : {})
      },
      body: trimmed
    });
    const text = await res.text();
    process.stdout.write(text.trim() + '\n');
  } catch (err) {
    process.stdout.write(JSON.stringify({ jsonrpc: '2.0', id: null, error: { code: -32000, message: err.message } }) + '\n');
  }
});
