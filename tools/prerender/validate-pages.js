// Check the published HTML, without executing browser JavaScript.
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import path from 'node:path';
import { parse } from 'node-html-parser';
import { freebieTopics, joinPremiumUrl, libraryUrl, memberUrl, premiumTopics } from '../../src/lib/freebies.js';
import { HIPAA_2027_COURSE_LINK, NBCC_CREDIT_HOURS } from '../../src/lib/nbcc.js';
import { etsyTopics } from '../../src/lib/shop.js';
import { WIR_COURSE_LINKS } from '../../src/lib/wirCourseLinks.js';

const dist = path.resolve('dist');
const wirCourses = [
  ['bundle', 'Write it Right Bundle', '9.5 NBCC credit hours'],
  ['foundations', 'Write it Right: The Golden Thread & Medical Necessity', '1 NBCC credit hour'],
  ['soapNotes', 'Write it Right: SOAP Notes', '2.5 NBCC credit hours'],
  ['treatmentPlanning', 'Write it Right: Treatment Planning', '1.5 NBCC credit hours'],
  ['diagnosticAssessment', 'Write it Right: Diagnostic Assessment', '3.5 NBCC credit hours'],
  ['discharge', 'Write it Right: Discharge & Treatment Summary', '2 NBCC credit hours'],
];
const pages = [
  ['/', 'index.html', ['Professional Resources', 'Caseload Calculator', 'Write it Right']],
  ['/courses', 'courses.html', ['Write it Right Bundle', 'Attract Your Ideal Client', '9.5 NBCC credit hours']],
  ['/web-apps', 'web-apps.html', ['Caseload Calculator', 'Behavioral Definition Builder']],
];
for (const [route, file, content] of pages) {
  const html = await fs.readFile(path.join(dist, file), 'utf8');
  const document = parse(html);
  assert.equal(document.querySelector('#root').getAttribute('data-prerender-route'), route);
  assert.ok(document.querySelector('main h1'), `${route}: missing main heading`);
  for (const text of content) assert.ok(document.querySelector('main').text.includes(text), `${route}: missing ${text}`);
  assert.equal(document.querySelectorAll('link[rel="canonical"]').length, 1);
  assert.equal(document.querySelector('link[rel="canonical"]').getAttribute('href'), `https://therapistresources.com${route}`);
  assert.equal(document.querySelectorAll('meta[name="description"]').length, 1);
  assert.ok(document.querySelector('meta[name="description"]').getAttribute('content').length > 40);
  assert.equal(document.querySelectorAll('title').length, 1);
  const schemas = document.querySelectorAll('script[type="application/ld+json"]').map(node => JSON.parse(node.text));
  const graph = schemas.find(schema => schema['@graph'])['@graph'];
  assert.equal(graph.find(item => item['@type'] === 'WebPage').url, `https://therapistresources.com${route}`);
  assert.ok(document.querySelectorAll('noscript').some(el => el.text.includes('opacity: 1 !important')), `${route}: animation content hidden without JS`);
  assert.ok(document.querySelector('footer').text.includes('ACEP No. 8223'));
  const shopLink = document.querySelector('header a[href="https://www.etsy.com/shop/Resources4Therapists"]');
  assert.equal(shopLink?.text.trim(), 'Shop', route + ' should link to the Etsy shop');
  for (const img of document.querySelectorAll('img')) {
    assert.ok(img.getAttribute('width') > 0 && img.getAttribute('height') > 0, img.getAttribute('src'));
    assert.ok(img.getAttribute('alt')?.trim() || img.getAttribute('aria-hidden') === 'true', img.getAttribute('src'));
  }
  const links = document.querySelectorAll('main a[href]');
  assert.ok(links.length >= 2, `${route}: missing crawlable links`);
  if (route === '/' || route === '/courses') {
    assert.equal(document.querySelectorAll('#group-training').length, 1, `${route}: expected one group training offer`);
    const group = document.querySelector(route === '/' ? '#resources #group-training' : 'section#group-training');
    assert.ok(group?.text.includes('3 seats'), `${route}: missing group discount`);
    const groupLinks = group.querySelectorAll('a[href]').map(link => link.getAttribute('href'));
    for (const destination of ['/', '/documentation-training', '/hipaa-training', '/sample?sample=1']) {
      assert.ok(groupLinks.includes('https://dashboard.therapistresources.com' + destination), `${route}: missing group training link to ${destination}`);
    }
    for (const [key, title] of wirCourses) {
      assert.ok(links.some(link => link.getAttribute('href') === WIR_COURSE_LINKS[key]), `${route}: missing portal link for ${title}`);
    }
  }
  if (route === '/') {
    const questions = document.querySelectorAll('#questions details');
    assert.ok(questions.length, 'Missing homepage questions');
    const faq = schemas.find(schema => schema['@type'] === 'FAQPage');
    assert.deepEqual(faq.mainEntity.map(item => [item.name, item.acceptedAnswer.text]),
      questions.map(row => [row.querySelector('summary').text.trim(), row.querySelector('p').text.trim()]));
    assert.ok(!document.querySelector('main').text.includes('2026 Roadmap'));
    const hipaa = document.querySelector(`#more-courses a[href="${HIPAA_2027_COURSE_LINK}"]`);
    assert.ok(hipaa?.closest('li').text.includes('1.5 NBCC credit hours'), 'Check the HIPAA timeline link and credit');
    const shop = document.querySelector('#resources a[href="https://www.etsy.com/shop/Resources4Therapists"]');
    assert.ok(shop?.text.includes('Toolkits'), 'Check the Toolkits card link to the Etsy shop');
    const toolkit = document.querySelector('#toolkits a[href^="https://www.etsy.com/listing/4649150555/"]');
    assert.ok(toolkit?.closest('li').text.includes('Prescription for Brain Health'), 'Check the toolkit listing');
    const products = etsyTopics.flatMap(topic => topic.items);
    const ids = new Set(['4649150555']);
    assert.ok(document.querySelector('#resources a[href="#etsy-products"]'));
    const directory = document.querySelector('#toolkits details#etsy-products');
    assert.ok(directory.querySelector('summary').text.includes(String(products.length)));
    for (const { name, href } of products) {
      const { origin, pathname } = new URL(href);
      assert.equal(origin, 'https://www.etsy.com');
      assert.match(pathname, /^\/listing\/\d+\/[a-z0-9-]+$/);
      const id = pathname.split('/')[2];
      assert.ok(!ids.has(id), 'Duplicate Etsy listing ' + id);
      ids.add(id);
      assert.equal(directory.querySelector(`a[href="${href}"]`)?.text.trim(), name);
    }
    const library = document.querySelector('#freebies');
    const freebieLinks = library.querySelectorAll('a[href]').map(link => link.getAttribute('href'));
    assert.ok(document.querySelector('a[href="#freebies"]') && freebieLinks.includes(libraryUrl));
    assert.ok(freebieLinks.includes(joinPremiumUrl), 'Missing the free Premium invitation');
    const items = freebieTopics.flatMap(topic => topic.items);
    assert.ok(items.length > 0 && new Set(items.map(([, slug]) => slug)).size === items.length);
    for (const [name, slug] of items) {
      assert.ok(freebieLinks.includes(libraryUrl + '/' + slug), 'Missing freebie link for ' + name);
    }
    const premium = library.querySelector('#premium-resources');
    assert.ok(premium?.querySelector('#premium-search') && premium.querySelector(`a[href="${joinPremiumUrl}"]`));
    const resources = premiumTopics.flatMap(topic => topic.items);
    assert.ok(resources.length && new Set(resources.map(([, id]) => id)).size === resources.length);
    assert.equal(premium.querySelectorAll('li a').length, resources.length);
    for (const topic of premiumTopics) {
      assert.deepEqual(Object.keys(topic).sort(), ['items', 'title']);
      assert.ok(topic.items.length);
      for (const entry of topic.items) {
        assert.equal(entry.length, 2);
        const [name, id] = entry;
        assert.match(id, /^[a-f0-9]{8}-(?:[a-f0-9]{4}-){3}[a-f0-9]{12}$/);
        for (const text of [name, topic.title]) {
          assert.ok(text.trim() && text.length <= 250 && !/https?:|@|[<>]|^(draft|untitled|coming soon)\b/i.test(text));
        }
        const link = premium.querySelector(`a[href="${memberUrl}/${id}"]`);
        assert.equal(link?.text.trim(), name);
        if (id === '64957e07-5cb9-4474-814a-64c445890935') assert.equal(topic.title, 'Sold separately');
      }
    }
    const signup = document.querySelector('#happy-therapist-signup');
    assert.equal(signup?.querySelector('h2')?.text, 'Join The Happy Therapist');
    assert.ok(signup.querySelector('[data-paperform-id="happytherapist"]'), 'The homepage should embed the Happy Therapist Paperform');
    assert.equal(signup.querySelector('form'), null, 'The homepage should use the hosted Paperform, not the old Mailchimp embed');
    assert.ok(!html.includes('list-manage.com/subscribe/post'), 'The old Mailchimp signup action should not be on the homepage');
  }
  if (route === '/courses') {
    const rows = document.querySelectorAll('#compare-courses tbody tr');
    const list = schemas.find(schema => schema['@type'] === 'ItemList');
    assert.equal(rows.length, Object.keys(NBCC_CREDIT_HOURS).length);
    assert.equal(list.itemListElement.length, rows.length);
    for (const [index, row] of rows.entries()) {
      const url = row.querySelector('a').getAttribute('href');
      const { item } = list.itemListElement[index];
      assert.equal(item['@type'], 'Course');
      assert.equal(item.url, url);
      assert.equal(item.offers.url, url);
      assert.equal(item.offers.priceCurrency, 'USD');
      assert.equal(item.isAccessibleForFree, item.offers.price === 0);
      assert.deepEqual(row.querySelectorAll('td').map(cell => cell.text.trim()),
        [item.isAccessibleForFree ? 'Free' : '$' + item.offers.price, String(NBCC_CREDIT_HOURS[url])]);
    }
    for (const [key, title, credit] of wirCourses) {
      const heading = document.querySelectorAll('main h3').find(item => item.text === title);
      assert.ok(heading, `${route}: missing card for ${title}`);
      const card = heading.parentNode;
      assert.equal(card.querySelector('a[href]')?.getAttribute('href'), WIR_COURSE_LINKS[key], `${route}: wrong portal link for ${title}`);
      assert.ok(card.querySelectorAll('span').some(item => item.text === credit), `${route}: missing credit badge for ${title}`);
    }
    assert.ok(links.some(link => link.text.includes('Download Workbook') && link.getAttribute('href').includes('1_lnW1KFYhhN78Xl7hh0qk6vytT6XuJX7')));
  }
  console.log(`${route}: readable content, links, NBCC footer and metadata passed`);
}
assert.equal((await fs.readdir(dist)).some(file => file.includes('entry-server')), false);
