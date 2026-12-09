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
