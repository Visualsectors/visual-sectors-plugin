// The checks CI runs on every pull request and on main: Claude Code's own plugin validator, with the plugin
// directory's submission checks, plus this repository's rules for a public plugin.
// Run locally with `node scripts/check.mjs` (Claude Code on PATH, or CLAUDE_BIN pointing at it).
//
// The plugin is the visual-sectors/ folder, and that folder is what goes to the plugin directory (folder path
// `visual-sectors`). This script, the workflow and the marketplace stay at the repository root, outside it. The
// directory refuses a plugin that ships scripts, or code that reads the environment or names credentials.
import { spawnSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

const ROOT = new URL('..', import.meta.url).pathname.replace(/^\/([A-Za-z]:)/u, '$1');
const PLUGIN = 'visual-sectors';
const CLAUDE = process.env.CLAUDE_BIN || 'claude';
const RESOURCE = 'https://api.visualsectors.com/mcp';
const errors = [];
const notes = [];
const read = (path) => readFileSync(join(ROOT, path), 'utf8');
const json = (path) => { try { return JSON.parse(read(path)); } catch (error) { errors.push(`${path}: not valid JSON (${error.message})`); return {}; } };

// 1. Claude Code's validator, on the plugin manifest and on the marketplace manifest, warnings as errors.
function validate(cwd, target, ...extra) {
  const run = spawnSync(CLAUDE, ['plugin', 'validate', target, '--strict', '--json', ...extra],
    { cwd: join(ROOT, cwd), encoding: 'utf8' });
  let report;
  try { report = JSON.parse(run.stdout); } catch {
    errors.push(`claude plugin validate ${cwd}/${target}: no JSON report (exit ${run.status}): ${(run.stderr || run.stdout).slice(0, 400)}`);
    return null;
  }
  for (const part of [report.manifest, ...(report.contents ?? [])]) {
    for (const e of part?.errors ?? []) errors.push(`${cwd}/${target}: ${e.message ?? JSON.stringify(e)}`);
    for (const w of part?.warnings ?? []) errors.push(`${cwd}/${target} (warning, strict): ${w.message ?? JSON.stringify(w)}`);
  }
  return report;
}
const plugin = validate(PLUGIN, '.claude-plugin/plugin.json', '--profile', 'directory');
validate('.', '.claude-plugin/marketplace.json');

// 2. The plugin directory's submission checks that the validator runs. Every blocking finding fails.
if (plugin) {
  const directory = plugin.directory ?? {};
  if (directory.incomplete) errors.push(`directory checks incomplete: ${JSON.stringify(directory)}`.slice(0, 400));
  for (const u of directory.undecided ?? []) errors.push(`directory check undecided: ${JSON.stringify(u)}`.slice(0, 300));
  for (const f of directory.findings ?? []) {
    if (!f.blocking) { notes.push(`directory note ${f.code}: ${f.message}`); continue; }
    errors.push(`directory refuses: ${f.code}: ${f.message}`);
  }
  const skills = plugin.provides?.skills ?? [];
  if (skills.length !== 4) errors.push(`validator saw ${skills.length} skills, expected 4`);
}

// 3. The directory's checks that the validator does not run. Its portal reported them on 2026-12-06 for the plugin
//    at the repository root. A plugin may hold only the listed kinds of file, and no scripts. Nothing in it may name an
//    image or font path, read the environment or name a credential. Its manifest may carry only fields the directory
//    reads, and its icon sits at .claude-plugin/icon.png.
const tracked = spawnSync('git', ['ls-files'], { cwd: ROOT, encoding: 'utf8' }).stdout.split('\n').filter(Boolean);
const inPlugin = tracked.filter(f => f.startsWith(`${PLUGIN}/`)).map(f => f.slice(PLUGIN.length + 1));
const PLUGIN_FILES = [/^\.claude-plugin\/plugin\.json$/u, /^\.claude-plugin\/icon\.png$/u, /^\.mcp\.json$/u, /^README\.md$/u,
  /^LICENSE$/u, /^skills\/[a-z0-9-]+\/SKILL\.md$/u];
for (const file of inPlugin) if (!PLUGIN_FILES.some(re => re.test(file))) errors.push(`${PLUGIN}/${file}: the directory does not allow this file in the plugin`);
for (const file of ['.claude-plugin/plugin.json', '.claude-plugin/icon.png', '.mcp.json', 'README.md', 'LICENSE']) {
  if (!inPlugin.includes(file)) errors.push(`${PLUGIN}/${file}: missing`);
}

const MANIFEST_KEYS = ['name', 'version', 'description', 'author', 'homepage', 'repository', 'license', 'keywords',
  'privacyPolicyUrl'];
const manifest = json(`${PLUGIN}/.claude-plugin/plugin.json`);
for (const key of Object.keys(manifest)) if (!MANIFEST_KEYS.includes(key)) errors.push(`plugin.json: field ${key} is not one the directory reads`);
if (manifest.name !== 'visual-sectors') errors.push('plugin.json name must be visual-sectors');
if (!/^\d+\.\d+\.\d+$/u.test(manifest.version ?? '')) errors.push('plugin.json version must be x.y.z');

const icon = readFileSync(join(ROOT, PLUGIN, '.claude-plugin/icon.png'));
const PNG = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
if (!icon.subarray(0, 8).equals(PNG)) errors.push(`${PLUGIN}/.claude-plugin/icon.png is not a PNG`);
else if (icon.readUInt32BE(16) !== icon.readUInt32BE(20)) {
  errors.push(`${PLUGIN}/.claude-plugin/icon.png must be square, is ${icon.readUInt32BE(16)}x${icon.readUInt32BE(20)}`);
}

const RISKY = [[/\.(png|jpe?g|gif|svg|webp|ico|woff2?|ttf|otf)\b/iu, 'an image or font path'],
  [/process\.env|\$env:|\$\{[A-Za-z_]\w*\}|%[A-Z_]+%/u, 'an environment read'],
  [/\b(api[ _-]?keys?|access[ _-]?tokens?|bearer|passwords?|secrets?|credentials?|private[ _-]key|keychain|ssh|cookies?)\b|\.aws\b|\.npmrc|\.netrc/iu, 'a credential']];
for (const file of inPlugin.filter(f => /\.(md|json)$/u.test(f) || f === 'LICENSE')) {
  const text = read(`${PLUGIN}/${file}`);
  for (const [re, what] of RISKY) if (re.test(text)) errors.push(`${PLUGIN}/${file}: names ${what}; the directory refuses it in a plugin`);
}

// The directory refused 1.2.6 on 2026-12-22 with "Text changed in a plugin with commands", for a code block in
// README.md. Skills run as commands, and Claude Code puts a command's arguments in place of $ARGUMENTS, $0, $1 and so
// on, so a dollar amount in a skill can be rewritten. The plugin's text stays plain: no code blocks or code spans, no
// dollar sign before a letter, digit or brace, and no angle-bracket placeholders.
const PLAIN = [[/`/u, 'a code block or code span'], [/\$[A-Za-z0-9{(]/u, 'a dollar sign that reads as a variable'],
  [/<[A-Za-z][^>]*>/u, 'an angle-bracket placeholder']];
for (const file of inPlugin.filter(f => /\.md$/u.test(f))) {
  const text = read(`${PLUGIN}/${file}`);
  for (const [re, what] of PLAIN) if (re.test(text)) errors.push(`${PLUGIN}/${file}: holds ${what}; keep plugin text plain`);
}
// The repository's own README too: the directory named "README.md" when it refused 1.2.6, without saying which one.
for (const [re, what] of PLAIN) if (re.test(read('README.md'))) errors.push(`README.md: holds ${what}; keep it plain`);

// 4. This repository's rules.
const market = json('.claude-plugin/marketplace.json');
const mcp = json(`${PLUGIN}/.mcp.json`);
const listed = market.plugins ?? [];
if (listed.length !== 1 || listed[0].name !== manifest.name || listed[0].source !== `./${PLUGIN}`) {
  errors.push(`marketplace.json must list exactly this plugin, source "./${PLUGIN}"`);
}
const servers = Object.entries(mcp.mcpServers ?? {});
if (servers.length !== 1) errors.push('.mcp.json must hold exactly one server');
for (const [name, server] of servers) {
  if (name !== 'visual-sectors' || server.type !== 'http' || server.url !== RESOURCE) {
    errors.push(`.mcp.json: ${name} must be type http at ${RESOURCE}`);
  }
  for (const key of Object.keys(server)) if (!['type', 'url'].includes(key)) errors.push(`.mcp.json: unexpected field ${key} (no headers, env or secrets)`);
}
const readmeWords = read(`${PLUGIN}/README.md`).replace(/```[\s\S]*?```/gu, ' ').split(/\s+/u).filter(Boolean).length;
if (readmeWords < 40) errors.push(`${PLUGIN}/README.md has ${readmeWords} words outside code blocks; the directory needs 40`);

const ROOT_FILES = [/^\.claude-plugin\/marketplace\.json$/u, /^README\.md$/u, /^LICENSE$/u, /^\.gitignore$/u,
  /^\.github\/workflows\/[a-z0-9-]+\.yml$/u, /^scripts\/check\.mjs$/u];
for (const file of tracked.filter(f => !f.startsWith(`${PLUGIN}/`))) {
  if (!ROOT_FILES.some(re => re.test(file))) errors.push(`unexpected file at the repository root: ${file}`);
}

for (const file of inPlugin.filter(f => /^skills\/.+\/SKILL\.md$/u.test(f))) {
  const folder = file.split('/')[1];
  const front = /^---\r?\n([\s\S]*?)\r?\n---/u.exec(read(`${PLUGIN}/${file}`))?.[1] ?? '';
  if (!new RegExp(`^name: ${folder}$`, 'mu').test(front)) errors.push(`${PLUGIN}/${file}: frontmatter name must be ${folder}`);
  if (!/^description: .{20,}$/mu.test(front)) errors.push(`${PLUGIN}/${file}: frontmatter needs a description`);
}

// Public text carries no internal names, dev hosts, local paths or credentials.
const BANNED = [[/vsdata\.biz/iu, 'a dev host'], [/\bVlad\b/u, 'an internal name'], [/\b(C0|G1\d(\.\d+)?)\b/u, 'a lane code'],
  [/(?:^|[\s`'"(])_(?:plan|context)[\\/]|\b[A-Za-z]:\\[A-Za-z]/u, 'an internal path'], [/\b(sk-[A-Za-z0-9]{8,}|ghp_[A-Za-z0-9]{8,}|AKIA[A-Z0-9]{12,})/u, 'a credential'],
  [/BEGIN [A-Z ]*PRIVATE KEY/u, 'a private key']];
for (const file of tracked.filter(f => /\.(md|json)$/u.test(f))) {
  const text = read(file);
  for (const [re, what] of BANNED) if (re.test(text)) errors.push(`${file}: contains ${what}`);
}

for (const note of notes) console.log(note);
if (errors.length) {
  for (const e of errors) console.log(`::error::${e}`);
  console.log(`FAILED: ${errors.length} problem(s).`);
  process.exit(1);
}
console.log(`PASSED: ${manifest.name}@${manifest.version} in ${PLUGIN}/, ${inPlugin.length} plugin files, ${tracked.length} tracked files.`);
