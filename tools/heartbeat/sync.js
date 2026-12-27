import { chromium } from 'playwright-core';
import { writeFile } from 'node:fs/promises';
import assert from 'node:assert/strict';
import { libraryUrl, freebieTopics } from '../../src/lib/freebies.js';
import { buildDirectory } from './directory.js';

// A fresh browser context has no Heartbeat login, API key or member access.
async function readPublicList() {
  const browser = await chromium.launch({ channel: 'chrome' });
  try {
    const page = await browser.newPage({ viewport: { width: 1440, height: 1000 } });
    const response = await page.goto(libraryUrl, { waitUntil: 'domcontentloaded', timeout: 30000 });
    assert.ok(response?.ok(), 'Heartbeat did not return the public page');
    const main = page.locator('main');
    await main.getByText('Therapist Resources Freebies', { exact: true }).first().waitFor({ timeout: 20000 });
    const countLabel = main.getByText(/^\d+ docs?$/i).first();
    const count = parseInt(await countLabel.innerText({ timeout: 12000 }), 10);
    const list = main.locator('ul').filter({ has: page.locator('a[href*="/r/tr-freebies/"]') }).first();
    await list.waitFor({ timeout: 10000 });
    const entries = list.locator('li a[href]');
    await entries.nth(count - 1).waitFor({ state: 'attached', timeout: 10000 });
    const links = await entries.evaluateAll(nodes => nodes.map(a => ({ href: a.href, name: a.innerText })));
    // Heartbeat may select the first document after rendering the public sidebar.
    const landing = page.url().replace(/\/$/, '');
    assert.ok(landing === libraryUrl || links.some(link => link.href === landing), 'Unexpected Heartbeat redirect');
    return { count, links };
  } finally {
    await browser.close();
  }
}

const directory = buildDirectory(freebieTopics, await readPublicList());
const size = directory.flatMap(group => group.items).length;
const changed = JSON.stringify(directory) !== JSON.stringify(freebieTopics);
if (changed) {
  await writeFile(new URL('../../src/lib/freebie-directory.json', import.meta.url), JSON.stringify(directory, null, 2) + '\n');
}
console.log('Checked ' + size + ' public freebies. ' + (changed ? 'Updated the directory.' : 'No changes.'));
