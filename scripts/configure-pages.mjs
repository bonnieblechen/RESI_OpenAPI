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
edit('lib/growatt-docs/markdown.ts', text => text.replace('return String(result);',
  'return String(result).replaceAll(\'href="/growatt-openapi\', \'href="' + project + '/growatt-openapi\');'));
edit('app/growatt-openapi/appendix-d-openapi-support-scope/page.tsx', text => text
  .replace(/      subheadingByLocale=\{\{[\s\S]*?\}\}\n/, '')
  .replace('Appendix D Supported Inverter Models | Growatt Open API Docs', 'Product Compatibility | RESI OpenAPI'));
for (const folder of ['OPENAPI', 'OPENAPI.zh-CN']) {
  edit('Growatt API/' + folder + '/README.md', text => text.replace(/^# Growatt Open API/m, '# RESI OpenAPI'));
}
