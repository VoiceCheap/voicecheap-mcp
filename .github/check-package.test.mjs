import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';

const root = new URL('../', import.meta.url);
const read = (file) => readFileSync(new URL(file, root), 'utf8');
const json = (file) => JSON.parse(read(file));
const endpoint = 'https://api.voicecheap.ai/mcp';
const repository = 'https://github.com/VoiceCheap/voicecheap-mcp';
const guide = 'https://www.voicecheap.ai/docs/ai/model-context-protocol';
const registry = json('server.json');

test('registry describes only the hosted VoiceCheap server', () => {
  assert.match(registry.version, /^(0|[1-9]\d*)\.(0|[1-9]\d*)\.(0|[1-9]\d*)$/);
  assert.ok(registry.description.trim() && registry.description.length <= 100);
  assert.deepEqual(registry, {
    $schema: 'https://static.modelcontextprotocol.io/schemas/2025-12-11/server.schema.json',
    name: 'io.github.VoiceCheap/voicecheap',
    title: 'VoiceCheap',
    version: registry.version,
    description: registry.description,
    websiteUrl: guide,
    remotes: [{ type: 'streamable-http', url: endpoint }],
    repository: { url: repository, source: 'github' },
  });
});

test('Cursor, Grok and Gemini match the registry and use remote-only configuration', () => {
  const gemini = json('gemini-extension.json');
  assert.ok(gemini.description.trim());
  const common = { name: 'voicecheap', version: registry.version, description: gemini.description };
  assert.deepEqual(gemini, {
    ...common,
    mcpServers: { voicecheap: { httpUrl: endpoint } },
    contextFileName: 'GEMINI.md',
  });
  assert.match(read(gemini.contextFileName), /skills\/voicecheap\/SKILL\.md/);
  const cursor = json('.cursor-plugin/plugin.json');
  const grok = json('.grok-plugin/plugin.json');
  assert.ok(cursor.keywords.length && cursor.keywords.every((word) => word.startsWith('voicecheap')));
  const plugin = {
    ...common,
    keywords: cursor.keywords,
    author: { name: 'VOICECHEAP' },
    license: 'MIT',
    repository,
    homepage: guide,
  };
  assert.deepEqual(cursor, { ...plugin, logo: 'assets/voicecheap.png' });
  assert.deepEqual(grok, { ...plugin, mcpServers: './.mcp.json' });
  const logo = readFileSync(new URL(cursor.logo, root));
  assert.equal(logo.subarray(0, 8).toString('hex'), '89504e470d0a1a0a');
  for (const file of ['mcp.json', grok.mcpServers]) {
    assert.deepEqual(json(file), { mcpServers: { voicecheap: { url: endpoint } } });
  }
});

test('both skills ship the same workflows and resolve local references', () => {
  const workflows = read('skills/voicecheap/references/workflows.md');
  assert.ok(workflows.trim());
  for (const folder of ['skills/voicecheap', 'openclaw']) {
    const skill = read(folder + '/SKILL.md').replaceAll('\r\n', '\n');
    assert.match(skill, /^---\nname: voicecheap\ndescription: .+\n---\n/);
    assert.doesNotMatch(skill, /^allowed-tools:/m);
    assert.ok(skill.includes('(references/workflows.md)') && skill.includes(endpoint));
    assert.equal(read(folder + '/references/workflows.md'), workflows);
  }
  for (const file of ['README.md', 'GEMINI.md', 'skills/voicecheap/SKILL.md', 'openclaw/SKILL.md', 'skills/voicecheap/references/workflows.md']) {
    const content = read(file);
    assert.doesNotMatch(content, /smithery\.ai\/servers\/voicecheap|glama\.ai\/mcp\/connectors\/ai\.voicecheap/i);
    for (const [, target] of content.matchAll(/\]\(([^)]+)\)/g)) {
      if (target.startsWith('https://') || target.startsWith('#')) continue;
      const link = new URL(target, new URL(file, root));
      assert.ok(link.href.startsWith(root.href), 'Link escapes package in ' + file);
      readFileSync(link);
    }
  }
});
