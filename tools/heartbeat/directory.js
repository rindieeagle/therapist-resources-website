import assert from 'node:assert/strict';
import { libraryUrl } from '../../src/lib/freebies.js';

const welcomeId = 'd5532750-f70d-4994-ae98-603ca4b87913';
const slugPattern = /^([a-f0-9]{8}-(?:[a-f0-9]{4}-){3}[a-f0-9]{12})(?:-[a-z0-9-]+)?$/;
const rules = [
  ['Practice paperwork, HIPAA and AI', /\b(hipaa|icd|insurance|insurers|billing|ai|chatgpt|paperwork|privacy|cpt)\b/i],
  ['Assessment, treatment planning and discharge', /assessment|diagnos|treatment plan|discharge|mental status|treatment summary|behavioral definition/i],
  ['SOAP notes and documentation', /\bsoap\b|progress note|documentation|medical necessity|intervention verbs|audit/i],
  ['Stress, the nervous system and DBT', /stress|nervous system|\bdbt\b|regulation|grounding|anxiety/i],
  ['Relationships and social connection', /relationship|connection|loneliness|social interest|people.pleasing|boundaries/i],
];

function cleanTitle(name) {
  const title = name.replace(/^[\p{Extended_Pictographic}\p{Regional_Indicator}\uFE0F\s]+/u, '')
    .replace(/^\d{2}\.\s+/, '').replace(/\s+/g, ' ').trim();
  assert.ok(title && title.length <= 300 && !/[<>\u0000-\u001f]/.test(title), 'Unexpected resource title');
  return title;
}

export function buildDirectory(previous, { count, links }) {
  assert.ok(count > 0 && count === links.length, 'Incomplete public library');
  const categories = new Map(previous.flatMap(group => group.items.map(([, slug]) => [slug.slice(0, 36), group.title])));
  const groups = new Map(previous.map(group => [group.title, []]));
  const seen = new Set();
  for (const { href, name } of links) {
    assert.ok(href.startsWith(libraryUrl + '/'), 'Outside the public Freebies collection');
    const slug = href.slice(libraryUrl.length + 1);
    const id = slug.match(slugPattern)?.[1];
    assert.ok(id && !seen.has(id), 'Invalid or duplicate resource ID');
    seen.add(id);
    if (id === welcomeId) continue;
    const title = cleanTitle(name);
    const topic = categories.get(id) ?? rules.find(([, pattern]) => pattern.test(title))?.[0] ?? 'More freebies';
    if (!groups.has(topic)) groups.set(topic, []);
    groups.get(topic).push([title, slug]);
  }
  const removed = [...categories.keys()].filter(id => !seen.has(id)).length;
  assert.ok(removed <= Math.max(1, Math.floor(categories.size * 0.2)), 'Large removal detected. Review the public library before replacing the directory.');
  const result = [...groups].filter(([, items]) => items.length).map(([title, items]) => ({ title, items }));
  assert.ok(result.length, 'No public freebies found');
  return result;
}
