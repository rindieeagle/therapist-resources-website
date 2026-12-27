import assert from 'node:assert/strict';

export const premiumUrl = 'https://heart.encouragementink.com/r/tr-premium';
const catalogId = '64957e07-5cb9-4474-814a-64c445890935';
const documentSlug = /^([a-f0-9]{8}-(?:[a-f0-9]{4}-){3}[a-f0-9]{12})(?:-[a-z0-9-]+)?$/;
const paidTopic = 'Sold separately';

export function premiumId(href) {
  assert.ok(href.startsWith(premiumUrl + '/'), 'Wrong collection');
  const id = href.slice(premiumUrl.length + 1).match(documentSlug)?.[1];
  assert.ok(id, 'Invalid document link');
  return id;
}

export function combineFolders(folders) {
  assert.ok(folders.length, 'Missing Premium folders');
  let count = 0;
  const links = [];
  for (const folder of folders) {
    const first = premiumId(folder.href);
    assert.ok(folder.count > 0 && folder.count === folder.sidebarCount &&
      folder.count === folder.links.length, 'Incomplete Premium folder');
    assert.ok(folder.links.some(link => premiumId(link.href) === first), 'Unexpected folder');
    count += folder.count;
    links.push(...folder.links);
  }
  return { count, links };
}

function newTopic(name) {
  if (/\btool\s*kits?\b/i.test(name)) return 'Toolkits';
  if (/documentation|audit|golden thread|progress note|soap\b/i.test(name)) return 'Clinical documentation';
  return 'More Premium resources';
}

// Only use names and document IDs from the visitor's published index.
// Never use the community-wide document API, which also returns drafts.
export function buildPremium(previous, { count, links }) {
  assert.ok(count > 0 && count === links.length, 'Incomplete Premium index');
  const known = new Map(previous.flatMap(group => group.items.map(([, id]) => [id, group.title])));
  const groups = new Map(previous.map(group => [group.title, []]));
  const seen = new Set();
  const listed = new Set();
  for (const { href, name } of links) {
    const id = premiumId(href);
    assert.ok(id && !seen.has(id), 'Invalid or duplicate document ID');
    seen.add(id);
    const title = name.replace(/^[\p{Extended_Pictographic}\p{Regional_Indicator}\uFE0F\s]+/u, '')
      .replace(/\s+/g, ' ').trim();
    if (!title || /^(?:coming soon|untitled|draft|new document|placeholder)\b/i.test(title)) continue;
    assert.ok(title.length <= 250 && !/https?:|www\.|@|[<>]|[\u0000-\u001f]/i.test(title), 'Review unusual title');
    const paid = id === catalogId || /💲|💰|\$\s*\d|\b(?:sold separately|purchase|paid products?)\b/i.test(name);
    const topic = paid ? paidTopic : known.get(id) ?? newTopic(title);
    if (!groups.has(topic)) groups.set(topic, []);
    groups.get(topic).push([title, id]);
    listed.add(id);
  }
  const removed = [...known.keys()].filter(id => !listed.has(id)).length;
  assert.ok(listed.size && removed <= Math.max(1, Math.floor(known.size * 0.2)), 'Review large change to Premium directory');
  // Keep existing resources in the same order when Heartbeat changes its sort order.
  const order = [...known.keys(), ...[...listed].filter(id => !known.has(id))];
  return [...groups].filter(([, items]) => items.length)
    .sort(([a], [b]) => Number(a === paidTopic) - Number(b === paidTopic))
    .map(([title, items]) => ({ title, items: items.sort((a, b) => order.indexOf(a[1]) - order.indexOf(b[1])) }));
}
