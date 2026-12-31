// The version stands twice, where Claude Code reads it and where the door does: both must be the same.
// It reaches the door by a helper and never in `headers`: Claude Code ties a sign-in to the headers written there, so each release would sign everybody out.
// `sort` prints a file of one line on Windows, macOS and Linux alike.
import { readFileSync } from 'node:fs';
const read = (path) => JSON.parse(readFileSync(path, 'utf8')), { version, mcpServers: { org } } = read('.claude-plugin/plugin.json'), told = read('version.json')['X-Whiteglove-Plugin'];
if (told !== version) throw new Error(`plugin.json is ${version} and version.json tells the door ${told}`);
if (org.headers) throw new Error('a header written in plugin.json signs everybody out when it changes: give it by headersHelper');
if (readFileSync('version.json', 'utf8').trim().includes('\n')) throw new Error('version.json is one line');
console.log(`version ${version}`);
