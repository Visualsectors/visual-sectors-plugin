// The checks CI runs on every pull request and on main: Claude Code's own plugin validator, with the plugin
// directory's submission checks, plus this repository's rules for a public plugin.
// Run locally with `node scripts/check.mjs` (Claude Code on PATH, or CLAUDE_BIN pointing at it).
import { spawnSync } from 'node:child_process';
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const ROOT = new URL('..', import.meta.url).pathname.replace(/^\/([A-Za-z]:)/u, '$1');
const CLAUDE = process.env.CLAUDE_BIN || 'claude';
const RESOURCE = 'https://api.visualsectors.com/mcp';
const errors = [];
const notes = [];
const read = (path) => readFileSync(join(ROOT, path), 'utf8');
const json = (path) => { try { return JSON.parse(read(path)); } catch (error) { errors.push(`${path}: not valid JSON (${error.message})`); return {}; } };

// 1. Claude Code's validator, on the plugin manifest and on the marketplace manifest, warnings as errors.
function validate(target, ...extra) {
  const run = spawnSync(CLAUDE, ['plugin', 'validate', target, '--strict', '--json', ...extra],
    { cwd: ROOT, encoding: 'utf8' });
  let report;
  try { report = JSON.parse(run.stdout); } catch {
    errors.push(`claude plugin validate ${target}: no JSON report (exit ${run.status}): ${(run.stderr || run.stdout).slice(0, 400)}`);
    return null;
  }
  for (const part of [report.manifest, ...(report.contents ?? [])]) {
    for (const e of part?.errors ?? []) errors.push(`${target}: ${e.message ?? JSON.stringify(e)}`);
    for (const w of part?.warnings ?? []) errors.push(`${target} (warning, strict): ${w.message ?? JSON.stringify(w)}`);
  }
  return report;
}
const plugin = validate('.claude-plugin/plugin.json', '--profile', 'directory');
validate('.claude-plugin/marketplace.json');

// 2. The plugin directory's submission checks. Every blocking finding fails, with one held exception: LICENSE_MISSING,
//    while the owner has not yet chosen the licence. It is printed as a warning on every run until a LICENSE lands.
const hasLicence = existsSync(join(ROOT, 'LICENSE')) || Boolean(json('.claude-plugin/plugin.json').license);
if (plugin) {
  const directory = plugin.directory ?? {};
  if (directory.incomplete) errors.push(`directory checks incomplete: ${JSON.stringify(directory)}`.slice(0, 400));
  for (const u of directory.undecided ?? []) errors.push(`directory check undecided: ${JSON.stringify(u)}`.slice(0, 300));
  for (const f of directory.findings ?? []) {
    if (!f.blocking) { notes.push(`directory note ${f.code}: ${f.message}`); continue; }
    if (f.code === 'LICENSE_MISSING' && !hasLicence) {
      console.log(`::warning title=Licence::LICENSE_MISSING: the directory refuses a submission until the owner's licence choice is added.`);
      continue;
    }
    errors.push(`directory refuses: ${f.code}: ${f.message}`);
  }
  const skills = plugin.provides?.skills ?? [];
  if (!skills.length) errors.push('validator saw no skills');
}

// 3. This repository's rules.
const manifest = json('.claude-plugin/plugin.json');
const market = json('.claude-plugin/marketplace.json');
const mcp = json('.mcp.json');
if (manifest.name !== 'visual-sectors') errors.push('plugin.json name must be visual-sectors');
if (!/^\d+\.\d+\.\d+$/u.test(manifest.version ?? '')) errors.push('plugin.json version must be x.y.z');
const listed = market.plugins ?? [];
if (listed.length !== 1 || listed[0].name !== manifest.name || listed[0].source !== './') {
  errors.push('marketplace.json must list exactly this plugin, source "./"');
}
const servers = Object.entries(mcp.mcpServers ?? {});
if (servers.length !== 1) errors.push('.mcp.json must hold exactly one server');
for (const [name, server] of servers) {
  if (name !== 'visual-sectors' || server.type !== 'http' || server.url !== RESOURCE) {
    errors.push(`.mcp.json: ${name} must be type http at ${RESOURCE}`);
  }
  for (const key of Object.keys(server)) if (!['type', 'url'].includes(key)) errors.push(`.mcp.json: unexpected field ${key} (no headers, env or secrets)`);
}
const readmeWords = read('README.md').replace(/```[\s\S]*?```/gu, ' ').split(/\s+/u).filter(Boolean).length;
if (readmeWords < 40) errors.push(`README.md has ${readmeWords} words outside code blocks; the directory needs 40`);

const tracked = spawnSync('git', ['ls-files'], { cwd: ROOT, encoding: 'utf8' }).stdout.split('\n').filter(Boolean);
const ALLOWED = [/^\.claude-plugin\/(plugin|marketplace)\.json$/u, /^\.mcp\.json$/u, /^README\.md$/u, /^LICENSE$/u,
  /^assets\/[a-z0-9-]+\.png$/u, /^skills\/[a-z0-9-]+\/SKILL\.md$/u, /^\.github\/workflows\/[a-z0-9-]+\.yml$/u,
  /^scripts\/check\.mjs$/u, /^\.gitignore$/u];
for (const file of tracked) if (!ALLOWED.some(re => re.test(file))) errors.push(`unexpected file in the public plugin: ${file}`);

for (const file of tracked.filter(f => /^skills\/.+\/SKILL\.md$/u.test(f))) {
  const folder = file.split('/')[1];
  const front = /^---\r?\n([\s\S]*?)\r?\n---/u.exec(read(file))?.[1] ?? '';
  if (!new RegExp(`^name: ${folder}$`, 'mu').test(front)) errors.push(`${file}: frontmatter name must be ${folder}`);
  if (!/^description: .{20,}$/mu.test(front)) errors.push(`${file}: frontmatter needs a description`);
}

// Public text carries no internal names, dev hosts, local paths or credentials.
const PUBLIC = tracked.filter(f => /\.(md|json)$/u.test(f));
const BANNED = [[/vsdata\.biz/iu, 'a dev host'], [/\bVlad\b/u, 'an internal name'], [/\b(C0|G1\d(\.\d+)?)\b/u, 'a lane code'],
  [/(?:^|[\s`'"(])_(?:plan|context)[\\/]|\b[A-Za-z]:\\[A-Za-z]/u, 'an internal path'], [/\b(sk-[A-Za-z0-9]{8,}|ghp_[A-Za-z0-9]{8,}|AKIA[A-Z0-9]{12,})/u, 'a credential'],
  [/BEGIN [A-Z ]*PRIVATE KEY/u, 'a private key']];
for (const file of PUBLIC) {
  const text = read(file);
  for (const [re, what] of BANNED) if (re.test(text)) errors.push(`${file}: contains ${what}`);
}

for (const note of notes) console.log(note);
if (errors.length) {
  for (const e of errors) console.log(`::error::${e}`);
  console.log(`FAILED: ${errors.length} problem(s).`);
  process.exit(1);
}
console.log(`PASSED: ${manifest.name}@${manifest.version}, ${tracked.length} tracked files, licence ${hasLicence ? 'present' : 'held (warning)'}.`);
