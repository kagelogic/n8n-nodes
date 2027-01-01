#!/usr/bin/env node
/**
 * @purpose Enforce the public wrapper contract before build/publish.
 * @rationale Keeps anti-patterns out of every package with a single deterministic gate:
 *   no runtime dependencies, no env/filesystem access, no direct fetch, no deprecated helper,
 *   no custom credentials, no disabled AI-tool mode, and a manifest that covers operations.
 * @invariants Read-only. Operates only on packages/**, dist and node_modules are ignored.
 */
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';

const root = new URL('..', import.meta.url).pathname;
const packagesDir = join(root, 'packages');
const errors = [];
const credentialNames = new Set();

function fail(file, message) {
  errors.push(`${relative(root, file)}: ${message}`);
}

function walk(dir) {
  const files = [];
  for (const entry of readdirSync(dir)) {
    if (entry === 'node_modules' || entry === 'dist') continue;
    const path = join(dir, entry);
    const stat = statSync(path);
    if (stat.isDirectory()) files.push(...walk(path));
    else if (entry.endsWith('.ts') || entry.endsWith('.json')) files.push(path);
  }
  return files;
}

for (const slug of readdirSync(packagesDir)) {
  const packageDir = join(packagesDir, slug);
  if (!statSync(packageDir).isDirectory()) continue;
  const packagePath = join(packageDir, 'package.json');
  const pkg = JSON.parse(readFileSync(packagePath, 'utf8'));

  if (!/^@kagelogic\/n8n-nodes-|^n8n-nodes-/.test(pkg.name)) {
    fail(packagePath, `package name must start with @kagelogic/n8n-nodes-: ${pkg.name}`);
  }
  if (!Array.isArray(pkg.keywords) || !pkg.keywords.includes('n8n-community-node-package')) {
    fail(packagePath, 'missing n8n-community-node-package keyword');
  }
  if (pkg.license !== 'MIT') fail(packagePath, 'license must be MIT');
  if (pkg.dependencies && Object.keys(pkg.dependencies).length > 0) {
    fail(packagePath, 'runtime dependencies are forbidden');
  }
  if (pkg.peerDependencies?.['n8n-workflow'] !== '*') {
    fail(packagePath, 'n8n-workflow peer dependency must be "*"');
  }
  if (!pkg.files?.includes('dist')) fail(packagePath, 'files must include dist');
  if (!Array.isArray(pkg.n8n?.nodes) || pkg.n8n.nodes.length === 0) {
    fail(packagePath, 'n8n.nodes must list the built node');
  }
  if (!Array.isArray(pkg.n8n?.credentials) || pkg.n8n.credentials.length === 0) {
    fail(packagePath, 'n8n.credentials must list the package-owned credential');
  }

  const nodeDir = join(packageDir, 'nodes');
  const sources = statSync(nodeDir).isDirectory() ? walk(nodeDir) : [];
  const sourceText = sources.map((file) => readFileSync(file, 'utf8')).join('\n');
  const forbidden = [
    ['process.env', 'environment access'],
    ['node:fs', 'filesystem access'],
    ["from 'fs'", 'filesystem access'],
    ['require(', 'CommonJS require'],
    ['fetch(', 'direct fetch'],
    ['this.helpers.request', 'deprecated request helper'],
    ['console.log', 'console output'],
    ['child_process', 'process execution'],
    ['httpBearerAuth', 'cross-package credential reuse'],
  ];
  for (const [token, label] of forbidden) {
    if (sourceText.includes(token)) fail(packageDir, `forbidden ${label}: ${token}`);
  }
  if (!sourceText.includes('usableAsTool: true')) {
    fail(packageDir, 'usableAsTool must be true for every node');
  }

  const credentialDir = join(packageDir, 'credentials');
  const credentialFiles = statSync(credentialDir).isDirectory()
    ? walk(credentialDir).filter((file) => file.endsWith('.credentials.ts'))
    : [];
  if (credentialFiles.length !== 1) {
    fail(credentialDir, 'exactly one package-owned credential is required');
    continue;
  }
  const credentialText = readFileSync(credentialFiles[0], 'utf8');
  const credentialName = /name = (['"])([^'"]+)(['"])/.exec(credentialText)?.[2];
  if (credentialName === undefined) {
    fail(credentialFiles[0], 'credential name is missing');
    continue;
  }
  if (!credentialName.endsWith('Api')) {
    fail(credentialFiles[0], 'credential name must end with Api');
  }
  if (credentialNames.has(credentialName)) {
    fail(credentialFiles[0], `duplicate credential name across packages: ${credentialName}`);
  }
  credentialNames.add(credentialName);
  if (
    !sourceText.includes(`name: '${credentialName}'`) &&
    !sourceText.includes(`name: "${credentialName}"`)
  ) {
    fail(packageDir, `node must reference its package-owned credential ${credentialName}`);
  }
  if (!credentialText.includes('password: true')) {
    fail(credentialFiles[0], 'credential token must be a password field');
  }
  if (!credentialText.includes('Bearer {{$credentials')) {
    fail(credentialFiles[0], 'credential must inject a Bearer token');
  }
  if (!credentialText.includes('test: ICredentialTestRequest')) {
    fail(credentialFiles[0], 'credential must declare a test request for the Creator Portal');
  }
  // A credential test request is standalone: without a base URL n8n builds a relative URL and
  // fails with "Invalid URL".
  if (!credentialText.includes('baseURL')) {
    fail(credentialFiles[0], 'credential test request must declare the service baseURL');
  }
  const testUrl = /url"?\s*:\s*(['"])([^'"]+)\1/.exec(
    credentialText.split('test: ICredentialTestRequest')[1] ?? '',
  )?.[2];
  if (testUrl === undefined || testUrl.includes('{')) {
    fail(credentialFiles[0], 'credential test URL must be a literal path without placeholders');
  }

  const manifestPath = sources.find((file) => file.endsWith('manifest.json'));
  if (manifestPath === undefined) {
    fail(packageDir, 'missing operation manifest.json');
  } else {
    const manifest = JSON.parse(readFileSync(manifestPath, 'utf8'));
    if (!Array.isArray(manifest.operations) || manifest.operations.length !== manifest.operationCount) {
      fail(manifestPath, 'operationCount must match operations length');
    }
  }
}

if (errors.length > 0) {
  console.error('Anti-pattern gate failed:');
  for (const error of errors) console.error(`- ${error}`);
  process.exit(1);
}
console.log('Anti-pattern gate passed.');
