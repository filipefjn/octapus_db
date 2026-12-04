import fs from 'node:fs';
import path from 'node:path';
import ts from 'typescript';

// Product names, protocol tokens, executable examples and language autonyms.
// These are intentionally identical in both locales; user data never enters this audit.
const invariant = new Set([
  '×',
  'Octapus',
  'PostgreSQL',
  'MongoDB',
  'SQLite',
  'Redis',
  'SQL',
  'JSON',
  'CSV',
  'XML',
  'HTML',
  'NULL',
  'DEFAULT',
  'PK',
  'SSL',
  'SSH',
  'Host',
  'URI',
  'UUID',
  'UTF-8',
  'US-ASCII',
  'UTF-16LE',
  'UTF-16BE',
  'ISO-8859-1 (Latin-1)',
  'Geist',
  'Geist Mono',
  'Inter',
  'JetBrains Mono',
  'Normal',
  'Zoom',
  'Coral',
  'Biolume',
  'Regex',
  'Keychain',
  'Vertical',
  'schema',
  'English',
  'Português (Brasil)',
  'ms',
  'esc',
  'v',
  'pg_dump',
  'ssh -L',
  'localhost',
  'SQL (INSERT)',
  'Backup (.dump)',
  'Script SQL (.sql)',
  'Script SQL',
  'db',
  'find',
  'findOne',
  'aggregate',
  'updateOne',
  'select',
  'insert',
  'update',
  'delete',
  'WHERE',
  'status',
  'DBeaver',
  'TablePlus',
  'pgAdmin 4',
  'Beekeeper Studio',
  'DataGrip',
  'URLs',
  'S',
  'M',
  'L',
  'U',
]);
const failures = [];
let inspected = 0;
function walk(directory) {
  for (const item of fs.readdirSync(directory, { withFileTypes: true })) {
    const file = path.join(directory, item.name);
    if (item.isDirectory()) {
      if (!['i18n', 'mocks', 'generated', 'perf'].includes(item.name))
        walk(file);
      continue;
    }
    if (!/\.tsx?$/.test(file) || /\.test\.|\.types\./.test(file)) continue;
    const source = ts.createSourceFile(
      file,
      fs.readFileSync(file, 'utf8'),
      ts.ScriptTarget.Latest,
      true,
    );
    function visit(node) {
      if (
        ts.isCallExpression(node) &&
        node.expression.getText(source) === 't'
      ) {
        let ancestor = node.parent;
        while (ancestor && !ts.isFunctionLike(ancestor))
          ancestor = ancestor.parent;
        if (!ancestor)
          failures.push(
            `${file}:${source.getLineAndCharacterOfPosition(node.getStart(source)).line + 1}: translation evaluated at module initialization`,
          );
      }
      let text;
      if (ts.isJsxText(node)) text = node.text.replace(/\s+/g, ' ').trim();
      if (ts.isStringLiteral(node)) {
        if (
          ts.isJsxAttribute(node.parent) &&
          /^(aria-label|title|label|description|placeholder|area)$/.test(
            node.parent.name.getText(source),
          )
        )
          text = node.text;
        if (
          ts.isPropertyAssignment(node.parent) &&
          /^(label|description|title|placeholder)$/.test(
            node.parent.name.getText(source),
          )
        )
          text = node.text;
      }
      if (text && /[a-zA-ZÀ-ÿ]/.test(text)) {
        inspected++;
        if (
          !invariant.has(text) &&
          !/^(?:\/?Users\/|tenant_|public,|xxxxxxxx-|numeric\(|id = |db\.|SELECT |GET user:)/.test(
            text,
          )
        ) {
          failures.push(
            `${file}:${source.getLineAndCharacterOfPosition(node.getStart(source)).line + 1}: ${text}`,
          );
        }
      }
      ts.forEachChild(node, visit);
    }
    visit(source);
  }
}
walk('src');
if (failures.length) {
  console.error('Uncataloged UI literals:\n' + failures.join('\n'));
  process.exitCode = 1;
} else {
  console.log(
    `Localization audit passed (${inspected} intentional invariant literals).`,
  );
}
