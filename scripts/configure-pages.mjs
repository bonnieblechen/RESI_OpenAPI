import fs from 'node:fs';

const project = '/RESI_OpenAPI';
function edit(file, transform) {
  const original = fs.readFileSync(file, 'utf8');
  const updated = transform(original);
  if (updated === original) throw new Error('Unexpected upstream source: ' + file);
  fs.writeFileSync(file, updated);
}

edit('next.config.ts', text => text.replace('output: "export",',
  'output: "export",\n  trailingSlash: true,\n  basePath: "' + project + '",'));
edit('app/growatt-openapi/docs-shell.tsx', text => text
  .replaceAll('Growatt Open API', 'RESI OpenAPI')
  .replace('href={href}', 'href={"' + project + '" + href}'));
edit('lib/growatt-docs/index.ts', text => text
  .replace(/    \{\s+slug: GROWATT_PROTOCOL_MAPPING_SLUG,[\s\S]*?requiresDocumentNavigation: true,\s+\},/, '')
  .replaceAll('Appendix D Supported Inverter Models', 'Appendix D Product Compatibility')
  .replaceAll('附录 D 支持的逆变器型号', '产品兼容性'));
edit('app/growatt-openapi/appendix-d-openapi-support-scope/page.tsx', text => text
  .replace(/      subheadingByLocale=\{\{[\s\S]*?\}\}\n/, '')
  .replace('Appendix D Supported Inverter Models | Growatt Open API Docs', 'Product Compatibility | RESI OpenAPI'));
for (const folder of ['OPENAPI', 'OPENAPI.zh-CN']) {
  edit('Growatt API/' + folder + '/README.md', text => text.replace(/^# Growatt Open API/m, '# RESI OpenAPI'));
}

const docs = 'app/growatt-openapi';
edit(docs + '/docs-shell.tsx', s => s.replaceAll('/growatt-openapi/', '/').replaceAll('"/growatt-openapi"', '"/"'));
edit(docs + '/not-found.tsx', s => s.replaceAll('/growatt-openapi', '/'));
edit('lib/growatt-docs/link-rewriter.ts', s => s.replace('"/growatt-openapi"', JSON.stringify(project)));
edit('lib/growatt-docs/growatt-codes.ts', s => s.replace('= "growatt-codes"', '= "codes"'));
for (const folder of ['OPENAPI', 'OPENAPI.zh-CN']) {
  for (const name of fs.readdirSync('Growatt API/' + folder).filter(n => n.endsWith('.md'))) {
    const path = 'Growatt API/' + folder + '/' + name;
    const input = fs.readFileSync(path, 'utf8');
    fs.writeFileSync(path, input.replaceAll('/growatt-openapi/growatt-codes', '/growatt-openapi/codes').replaceAll('](/growatt-openapi/', '](' + project + '/'));
  }
}
fs.renameSync(docs + '/growatt-codes', docs + '/codes');
fs.renameSync(docs, 'app/(documentation)');

const brandPages = 'app/(documentation)';

function applyBrand(file, sourceCode = false) {
  const before = fs.readFileSync(file, 'utf8');
  let after = before.replace(/\]\(\.\.\/Growatt Open API Professional Integration Guide(?:\.zh-CN)?\.md\)/gi, '](' + project + '/quick-guide/)');
  // Keep service addresses, loader paths and internal CSS/module names intact.
  after = after.replace(/(?:[\w-]+\.)*growatt\.[a-z]{2,}(?:\.[a-z]{2,})*|"Growatt API"|"Growatt Open API Professional Integration Guide(?:\.zh-CN)?\.md"|古瑞瓦特|Growatt(?:\s+Open\s*API|OAuthAPI|DeviceAPI|API)?/gi, (value, offset, input) => {
    if (/^(?:[\w-]+\.)*growatt\.[a-z]{2,}/i.test(value)) return value;
    if (sourceCode && (value.startsWith('"') || /[\w./-]/.test(input[offset - 1] || '') || /[\w/-]/.test(input[offset + value.length] || ''))) return value;
    if (!sourceCode && /^growatt$/i.test(value) && /^-(?:openapi|codes)\b/.test(input.slice(offset + value.length))) return value;
    return value.replace(/古瑞瓦特|growatt/i, 'RESI').replace(/RESI\s+Open\s*API/i, 'RESI OpenAPI');
  });
  if (before !== after) fs.writeFileSync(file, after);
}
function walkBrand(folder, filter, code = false) {
  for (const entry of fs.readdirSync(folder, {withFileTypes:true})) {
    const path = folder + '/' + entry.name;
    if (entry.isDirectory()) walkBrand(path, filter, code);
    else if (filter.test(entry.name)) applyBrand(path, code);
  }
}
for (const dir of ['OPENAPI','OPENAPI.zh-CN']) walkBrand('Growatt API/' + dir, /\.md$/i);
for (const file of fs.readdirSync('Growatt API').filter(name => /Integration Guide.*\.md$/i.test(name))) applyBrand('Growatt API/' + file);
for (const file of fs.readdirSync('docs').filter(name => /^RELEASE_NOTES.*\.md$/i.test(name))) applyBrand('docs/' + file);
walkBrand('Growatt API/SSOT', /fault_code.*\.ya?ml$/i);
walkBrand(brandPages, /\.tsx$/, true);
for (const file of ['app/layout.tsx','lib/growatt-docs/index.ts','lib/growatt-docs/growatt-codes.ts']) applyBrand(file,true);

for (const locale of ['en', 'zh-CN']) {
  const path = 'docs/RELEASE_NOTES.' + locale + '.md';
  const original = fs.readFileSync(path, 'utf8');
  const title = original.match(/^# [^\r\n]+/m)?.[0];
  const firstRelease = original.match(/^## 2026-04-24\s*\n[\s\S]*?(?=^## \d{4}-\d{2}-\d{2}|\s*$)/m);
  const index = original.indexOf('## 2026-04-24');
  if (!title || !firstRelease || index < 0) throw new Error('Initial release missing in ' + path);
  const entry = original.slice(index).split(/\n(?:---\s*\n|## \d{4}-\d{2}-\d{2})/)[0].trimEnd();
  fs.writeFileSync(path, title + '\n\n' + entry + '\n');
}
