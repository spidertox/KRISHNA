import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import {
  PROJECTS,
  SITE_META,
  SOCIAL_LINKS,
  SUPPORTED_LANGS,
  TECH_STACK,
  getPortfolioCopy,
  normalizeLang,
  resolveText,
} from '../src/data/portfolio.js';
import {
  autocompleteCommand,
  executeTerminalCommand,
} from '../src/utils/terminalCommands.js';

const ROOT = path.resolve(import.meta.dirname, '..');

test('language normalization and bilingual copy parity', () => {
  assert.equal(normalizeLang('en'), 'en');
  assert.equal(normalizeLang('hi'), 'hi');
  assert.equal(normalizeLang('fr'), 'en');
  assert.equal(normalizeLang(null), 'en');

  for (const lang of SUPPORTED_LANGS) {
    const copy = getPortfolioCopy(lang);
    assert.ok(copy.pageTitle.includes(SITE_META.name));
    assert.equal(copy.about.builds.length, 4);
    assert.equal(copy.about.slides.length, 3);
    assert.equal(copy.hero.roles.length, 4);
  }
});

test('projects, stack, and social links contain valid content', () => {
  assert.equal(PROJECTS.length, 7);
  const intelliProjects = PROJECTS.filter((p) => p.category === 'intelli');
  assert.equal(intelliProjects.length, 6);
  for (const project of PROJECTS) {
    assert.ok(resolveText(project.name, 'en'));
    assert.ok(resolveText(project.name, 'hi'));
    assert.ok(resolveText(project.summary, 'en'));
    assert.ok(resolveText(project.summary, 'hi'));
    if (project.url) {
      assert.match(project.url, /^https:\/\//);
    }
    if (project.repoUrl) {
      assert.match(project.repoUrl, /^https:\/\/github\.com\/spidertox\//);
    }
  }

  assert.equal(TECH_STACK.length, 12);
  assert.equal(SOCIAL_LINKS.length, 4);
  for (const link of SOCIAL_LINKS) {
    assert.match(link.url, /^https:\/\//);
    assert.ok(link.handle.length > 0);
  }
});

test('brand is KRISHNA everywhere and old VANSH copy is gone', () => {
  assert.equal(SITE_META.name, 'KRISHNA');
  assert.ok(!JSON.stringify(PROJECTS).includes('VANSH'));
  assert.ok(!JSON.stringify(PROJECTS).includes('Dr. Penguin'));

  for (const lang of SUPPORTED_LANGS) {
    const copy = getPortfolioCopy(lang);
    const flat = JSON.stringify(copy);
    assert.ok(flat.includes('KRISHNA'));
    assert.ok(!flat.includes('VANSH'));
    assert.ok(!flat.includes('Dr. Penguin'));
  }
});

test('terminal command interpreter handles built-in commands cleanly', () => {
  const help = executeTerminalCommand('help', 'en');
  assert.ok(help.lines.some((line) => line.includes('whoami')));

  const whoami = executeTerminalCommand('whoami', 'hi');
  assert.ok(whoami.lines[0].includes('KRISHNA'));
  assert.deepEqual(whoami.action, { type: 'scroll', payload: 'intro' });

  const switchHi = executeTerminalCommand('lang hi', 'en');
  assert.deepEqual(switchHi.action, { type: 'setLang', payload: 'hi' });

  const switchSvg = executeTerminalCommand('mode svg', 'en');
  assert.deepEqual(switchSvg.action, { type: 'setMode', payload: 'svg' });

  const openGh = executeTerminalCommand('open github', 'en');
  assert.deepEqual(openGh.action, {
    type: 'openUrl',
    payload: 'https://github.com/spidertox',
  });

  const clear = executeTerminalCommand('clear', 'en');
  assert.deepEqual(clear.action, { type: 'clear' });

  const unknown = executeTerminalCommand('sudo rm -rf', 'en');
  assert.ok(unknown.lines[0].includes('Command not found'));

  assert.equal(autocompleteCommand('pro'), 'projects');
  assert.equal(autocompleteCommand('lang h'), 'lang hi');
});

test('README SVG assets exist and are valid SVG documents', () => {
  const expectedSvgs = [
    'hero.svg',
    'hero.hi.svg',
    'about-life.svg',
    'about-life.hi.svg',
    'stack.svg',
    'connect.svg',
    'connect.hi.svg',
  ];

  for (const file of expectedSvgs) {
    const svg = fs.readFileSync(path.join(ROOT, 'assets', file), 'utf8');
    assert.ok(svg.startsWith('<svg'), `${file} should start with <svg`);
    assert.ok(svg.endsWith('</svg>'), `${file} should end with </svg>`);
  }
});
