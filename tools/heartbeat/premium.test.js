import { test } from 'node:test';
import assert from 'node:assert/strict';
import { premiumTopics } from '../../src/lib/freebies.js';
import { buildPremium, premiumUrl, combineFolders } from './premium.js';

const links = premiumTopics.flatMap(g => g.items.map(([name, id]) => ({ name, href: premiumUrl + '/' + id + '-slug' })));
const sample = { name: 'New resource', href: premiumUrl + '/00000000-0000-4000-8000-000000000001-item' };
const sync = items => buildPremium(premiumTopics, { count: items.length, links: items });

test('same titles and shuffled links cause no update', () => {
  assert.deepEqual(sync([...links].reverse()), premiumTopics);
  for (const name of ['Coming Soon', 'Draft', 'Untitled', '']) {
    assert.deepEqual(sync([...links, { ...sample, name }]), premiumTopics);
  }
});
test('only titles and IDs are kept and purchases stay separate', () => {
  for (const [name, topic] of [['New resource', 'More Premium resources'], ['New toolkit', 'Toolkits'],
    ['SOAP guide', 'Clinical documentation'], ['💲 Bundle', 'Sold separately']]) {
    const groups = sync([...links, { ...sample, name, body: 'private', attachment: 'private' }]);
    assert.ok(groups.find(group => group.title === topic).items.some(([title]) => title === name.replace('💲 ', '')));
    assert.ok(!JSON.stringify(groups).includes('private'));
  }
});
test('renames and small removals follow the document ID', () => {
  const groups = sync([{ ...links[0], name: 'Updated' }, ...links.slice(2)]);
  assert.deepEqual(groups[0].items[0], ['Updated', premiumTopics[0].items[0][1]]);
  assert.equal(groups.flatMap(group => group.items).length, links.length - 1);
});
test('incomplete or unexpected indexes cannot replace the live list', () => {
  assert.throws(() => buildPremium(premiumTopics, { count: links.length + 1, links }));
  for (const items of [[], links.slice(0, 1), [...links, links[0]], [...links, { ...sample, name: 'a@b.com' }],
    [...links, { ...sample, href: sample.href + '?download=1' }],
    [...links, { ...sample, href: sample.href.replace('tr-premium', 'tr-freebies') }]]) {
    assert.throws(() => sync(items));
  }
});

test('check every published folder, including ones that only have placeholders', () => {
  const folder = items => ({ href: items[0].href, count: items.length, sidebarCount: items.length, links: items });
  const first = folder(links.slice(0, 2));
  const second = folder(links.slice(2));
  const placeholder = folder([{ ...sample, name: 'Coming soon' }]);
  const index = combineFolders([first, second, placeholder]);
  assert.deepEqual(buildPremium(premiumTopics, index), premiumTopics);
  assert.throws(() => combineFolders([]));
  assert.throws(() => combineFolders([first, { ...second, sidebarCount: 1 }]));
  assert.throws(() => combineFolders([first, { ...second, links: second.links.slice(1) }]));
  assert.throws(() => combineFolders([first, { ...second, href: first.href }]));
});
