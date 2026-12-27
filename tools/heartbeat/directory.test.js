import { test } from 'node:test';
import assert from 'node:assert/strict';
import { freebieTopics, libraryUrl } from '../../src/lib/freebies.js';
import { buildDirectory } from './directory.js';

const entries = freebieTopics.flatMap(topic => topic.items.map(([name, slug]) => ({ name, href: libraryUrl + '/' + slug })));
const next = { name: 'A new SOAP worksheet', href: libraryUrl + '/00000000-0000-4000-8000-000000000001-new-worksheet' };
const sync = links => buildDirectory(freebieTopics, { count: links.length, links });

test('unchanged list and welcome page cause no update', () => {
  assert.deepEqual(sync([{ name: 'Want more?', href: libraryUrl + '/d5532750-f70d-4994-ae98-603ca4b87913-want-more' }, ...entries]), freebieTopics);
});
test('new titles are grouped, with a fallback for unfamiliar topics', () => {
  assert.ok(sync([...entries, next]).some(g => g.title.startsWith('SOAP') && g.items.some(([name]) => name === next.name)));
  assert.ok(sync([...entries, { ...next, name: 'An unfamiliar topic' }]).some(g => g.title === 'More freebies'));
});
test('renames preserve the category and unpublished documents disappear', () => {
  const renamed = { name: 'Changed title', href: entries[0].href.slice(0, libraryUrl.length + 37) + '-changed-title' };
  const updated = sync([renamed, ...entries.slice(2)]);
  assert.equal(updated[0].title, freebieTopics[0].title);
  assert.equal(updated[0].items[0][0], renamed.name);
  assert.equal(updated.flatMap(g => g.items).length, entries.length - 1);
});
test('rejects incomplete, empty, duplicate, unrelated and unsafe results', () => {
  assert.throws(() => buildDirectory(freebieTopics, { count: entries.length + 1, links: entries }));
  for (const links of [[], entries.slice(0, 1), [...entries, entries[0]],
    [...entries, { ...next, href: next.href.replace('tr-freebies', 'tr-premium') }],
    [...entries, { ...next, href: next.href + '/extra' }],
    [...entries, { ...next, name: '<script>' }]]) {
    assert.throws(() => sync(links));
  }
});
