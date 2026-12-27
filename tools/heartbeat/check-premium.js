// Manual, signed-out browser check. Never log destination page content or submit a form.
import { chromium } from 'playwright-core';
import { memberUrl, premiumTopics } from '../../src/lib/freebies.js';

const browser = await chromium.launch({ channel: 'chrome' });
try {
  for (const [title, id] of premiumTopics.flatMap(group => group.items)) {
    const page = await browser.newPage();
    try {
      await page.goto(memberUrl + '/' + id, { waitUntil: 'domcontentloaded', timeout: 25000 });
      const signIn = page.getByText(/\b(log ?in|sign ?in|log on|enter your email|continue with (email|google))\b/i).first();
      const email = page.locator('input[type="email"]:visible').first();
      await signIn.or(email).first().waitFor({ timeout: 15000 }).catch(() => {});
      const login = await signIn.isVisible();
      const form = await email.isVisible();
      const sameHost = new URL(page.url()).origin === new URL(memberUrl).origin;
      console.log('%s | same host %s | sign-in prompt %s | email field %s', title, sameHost, login, form);
      if (!sameHost || !(login || form)) console.log('::warning::Check this destination manually before relying on sign-in.');
    } catch {
      console.log('::warning::Could not load a Premium destination.');
    } finally {
      await page.close();
    }
  }
} finally {
  await browser.close();
}
