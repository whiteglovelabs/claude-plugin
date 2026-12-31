// The version stands twice, where Claude Code reads it and where the door does: both must be the same.
import { readFileSync } from 'node:fs';
const { version, mcpServers } = JSON.parse(readFileSync('.claude-plugin/plugin.json', 'utf8')), told = mcpServers.org.headers['X-Whiteglove-Plugin'];
if (told !== version) { console.error(`plugin.json is ${version} and tells the door ${told}`); process.exit(1); }
console.log(`version ${version}`);
