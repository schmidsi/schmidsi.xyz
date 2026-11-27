import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { toCss, typeStyles } from './type-styles.ts';

test('toCss writes one rule per style, with only the set properties', () => {
  assert.equal(
    toCss({
      'list-title': { size: '18', weight: '600', leading: '' },
      base: { font: '"Routine TRIAL", sans-serif', xHeight: '0.5' },
    }),
    [
      'html, body {',
      '  font-family: "Routine TRIAL", sans-serif;',
      '  font-size-adjust: 0.5;',
      '}',
      '',
      '.t-list-title {',
      '  font-size: 18px;',
      '  font-weight: 600;',
      '}',
    ].join('\n'),
  );
});

test('toCss of nothing is empty', () => {
  assert.equal(toCss({ meta: {} }), '');
});

test('every .t- class of a style is used by a component', () => {
  const source = ['app', 'components']
    .flatMap((dir) =>
      readdirSync(dir, { recursive: true, encoding: 'utf8' })
        .filter((file) => file.endsWith('.tsx'))
        .map((file) => readFileSync(`${dir}/${file}`, 'utf8')),
    )
    .join('\n');
  const classes = typeStyles.flatMap(
    (style) => style.selector.match(/\.t-[a-z-]+/g) ?? [],
  );
  assert.ok(classes.length > 5);
  for (const name of classes) {
    assert.match(source, new RegExp(`\\b${name.slice(1)}\\b`), name);
  }
});

test('toCss drops values outside the range of a field', () => {
  assert.equal(
    toCss({
      base: { size: '-1', weight: '5000', leading: '0', tracking: 'abc' },
      heading: { size: '0', marginTop: '-8' },
    }),
    ['.prose h2 {', '  margin-top: -8px;', '}'].join('\n'),
  );
});
