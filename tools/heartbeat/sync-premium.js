import assert from 'node:assert/strict';
import { writeFile } from 'node:fs/promises';
import { chromium } from 'playwright-core';
import { premiumTopics } from '../../src/lib/freebies.js';
import { premiumUrl, buildPremium } from './premium.js';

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
  const countLabel = main.getByText(/^\d+ docs?$/i).first();
  const count = parseInt(await countLabel.innerText({ timeout: 20000 }), 10);
  const entries = main.locator('ul li a[href^="/r/tr-premium/"]:visible');
  await entries.nth(count - 1).waitFor({ timeout: 10000 });
  const links = await entries.evaluateAll(nodes => nodes.map(a => ({ href: a.href, name: a.innerText })));
  const landing = page.url().replace(/\/$/, '');
  assert.ok(landing === premiumUrl || links.some(link => link.href === landing), 'Unexpected Premium destination');
  return { count, links };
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
