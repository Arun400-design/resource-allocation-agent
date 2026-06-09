import { readFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import assert from 'node:assert/strict';

const root = process.cwd();
const requiredFiles = ['index.html', 'styles.css', 'app.js', 'package.json'];

for (const file of requiredFiles) {
  assert.ok(existsSync(join(root, file)), `${file} should exist`);
}

const html = readFileSync(join(root, 'index.html'), 'utf8');
const css = readFileSync(join(root, 'styles.css'), 'utf8');
const js = readFileSync(join(root, 'app.js'), 'utf8');

const requiredHtmlContent = [
  'Shop Floor Allocation',
  'Supervisor Dashboard',
  'Allocation Board',
  'Recommended Bundle',
  'Monitoring',
  'KPIs',
  'Alerts',
  'Admin'
];

for (const text of requiredHtmlContent) {
  assert.ok(html.includes(text), `index.html should include ${text}`);
}

assert.ok(html.includes('styles.css'), 'index.html should reference styles.css');
assert.ok(html.includes('app.js'), 'index.html should reference app.js');
assert.ok(css.includes(':root'), 'styles.css should define design tokens');
assert.ok(css.includes('.app-shell'), 'styles.css should define app layout');
assert.ok(js.includes('showView'), 'app.js should include navigation behavior');
assert.ok(js.includes('applyRecommendation'), 'app.js should include allocation recommendation behavior');

console.log('Static smoke test passed.');
