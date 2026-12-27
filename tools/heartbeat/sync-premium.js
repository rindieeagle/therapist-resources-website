import assert from 'node:assert/strict';
import { writeFile } from 'node:fs/promises';
import { chromium } from 'playwright-core';
import { premiumTopics } from '../../src/lib/freebies.js';
import { premiumUrl, buildPremium, premiumId, combineFolders } from './premium.js';

async function readPremium(page, email) {
  const response = await page.goto(premiumUrl, { waitUntil: 'domcontentloaded', timeout: 30000 });
  assert.ok(response?.ok(), 'Heartbeat unavailable');
  const main = page.locator('main');
  const heading = main.getByRole('heading', { name: 'Therapist Resources Premium', exact: true });
  const input = main.getByRole('textbox', { name: 'Email' });
  const unlock = main.getByRole('button', { name: 'Unlock', exact: true });
  await heading.waitFor();
  await input.waitFor();
  await unlock.waitFor();
  assert.equal(page.url().replace(/\/$/, ''), premiumUrl, 'Unexpected access page');
  if (process.env.FORM_CHECK === 'true') {
    console.log('Confirmed the Premium visitor form. No email submitted.');
    return;
  }
  assert.ok(email && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email), 'Missing visitor email');
  await input.fill(email);
  assert.ok(await input.inputValue() === email && page.url().replace(/\/$/, '') === premiumUrl);
  await unlock.click();
  // The visitor landing page has a card for each published folder. Its link
  // opens the first published document. Only the sidebar contains the list.
  const cards = main.locator('article:visible');
  await cards.first().waitFor();
  const folders = await cards.evaluateAll(nodes => nodes.map(card => ({
    href: card.querySelector('a[href]')?.href,
    count: Number(card.innerText.match(/\b(\d+) docs?\b/i)?.[1]),
  })));
  for (const folder of folders) {
    premiumId(folder.href);
    assert.ok(Number.isInteger(folder.count) && folder.count > 0);
  }
  console.log('Found %d published folders.', folders.length);
  for (const folder of folders) {
    const result = await page.goto(folder.href, { waitUntil: 'domcontentloaded' });
    assert.ok(result?.ok());
    await main.getByRole('link', { name: 'Therapist Resources Premium', exact: true }).first().waitFor();
    const label = main.getByText(/^\d+ docs?$/i).first();
    folder.sidebarCount = parseInt(await label.innerText(), 10);
    const links = main.locator('ul').filter({ has: page.locator('a[href^="/r/tr-premium/"]') })
      .first().locator('li a[href]:visible');
    await links.nth(folder.count - 1).waitFor();
    folder.links = await links.evaluateAll(nodes => nodes.map(a => ({ href: a.href, name: a.innerText })));
    assert.equal(premiumId(page.url()), premiumId(folder.href));
  }
  return combineFolders(folders);
}

const email = process.env.PREMIUM_VISITOR_EMAIL;
delete process.env.PREMIUM_VISITOR_EMAIL;
const browser = await chromium.launch({ channel: 'chrome' });
try {
  const page = await browser.newPage({ viewport: { width: 1440, height: 1000 }, acceptDownloads: false });
  page.setDefaultTimeout(20000);
  const index = await readPremium(page, email).catch(() => {
    throw new Error('Could not confirm access to the complete Premium visitor index. Directory unchanged.');
  });
  if (index) {
    const directory = buildPremium(premiumTopics, index);
    const changed = JSON.stringify(directory) !== JSON.stringify(premiumTopics);
    const size = directory.flatMap(group => group.items).length;
    console.log('Checked %d Premium listings. %s', size, changed ? 'Changes found.' : 'No changes.');
    if (changed && process.env.PUBLISH === 'true') {
      await writeFile(new URL('../../src/lib/premium-directory.json', import.meta.url), JSON.stringify(directory, null, 2) + '\n');
    }
  }
} finally {
  await browser.close();
}
