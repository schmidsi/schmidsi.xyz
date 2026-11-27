import { test } from 'node:test';
import assert from 'node:assert/strict';
import { parseStory, titleZoom } from './story.ts';

test('parseStory splits slides on --- and reads heading and paragraphs', () => {
  const source = [
    '# Nobody surfs anymore',
    '',
    'And AI is next.',
    '',
    '---',
    '',
    '## Remember surfing?',
    '',
    'Hours wasted.',
    'Still the same paragraph.',
    '',
    'A second one.',
    '',
    '---',
    '',
    'No heading here.',
    '',
  ].join('\n');
  assert.deepEqual(parseStory(source), [
    { heading: 'Nobody surfs anymore', text: ['And AI is next.'] },
    {
      heading: 'Remember surfing?',
      text: ['Hours wasted. Still the same paragraph.', 'A second one.'],
    },
    { heading: undefined, text: ['No heading here.'] },
  ]);
});

test('titleZoom shrinks long titles, never short ones', () => {
  assert.equal(titleZoom('I minted a Noun', 30), 1);
  const long = titleZoom('x'.repeat(75), 30);
  assert.ok(long < 0.8 && long > 0.5, String(long));
});
