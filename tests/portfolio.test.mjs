import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const read = path => readFileSync(path, 'utf8');
const home = read('index.html');
const forest = '/work/forest-fire-forecasting/';
const medallion = '/work/medallion-architecture/';

test('featured work links directly to both case studies', () => {
  for (const path of [forest, medallion]) {
    assert.ok(home.includes('href="' + path + '"'), path);
  }
});

const page = path => read('.' + path + 'index.html');

function checkCase(path, other, title) {
  const html = page(path);
  assert.ok(html.includes('<h1>' + title + '</h1>'));
  assert.equal(html.match(/<article>/g)?.length, 1);
  for (const target of ['/', '/#work', '/#about', '/#experience', '#contact', '#top', other]) {
    assert.ok(html.includes('href="' + target + '"'), target);
  }
}

test('forest research has a standalone page and dataset link', () => {
  checkCase(forest, medallion, 'Forecasting forest fire potential in West Kalimantan');
  assert.ok(page(forest).includes('west-kalimantan-mod21c3'));
});

test('engineering case includes both spend explanations without scripting', () => {
  checkCase(medallion, forest, 'Making e-commerce metrics easier to trace');
  const html = page(medallion);
  for (const copy of [
    'A matching source record shows zero spend. That supports the reported figure.',
    'There’s no matching ad record for this channel and date. I’d check ingestion before treating the zero as real.',
    'aria-live="polite"', 'aria-pressed="true"', 'aria-pressed="false"',
    'class="horizontal"', 'class="vertical"'
  ]) assert.ok(html.includes(copy), copy);
});

const routes = ['/', forest, medallion];

test('each route has unique metadata and is listed for crawlers', () => {
  const titles = new Set();
  const descriptions = new Set();
  for (const route of routes) {
    const html = page(route);
    const url = 'https://nadhif.me' + route;
    const title = html.match(/<title>(.+)<\/title>/)[1];
    const description = html.match(/name="description" content="([^"]+)"/)?.[1];
    assert.ok(description, route);
    titles.add(title);
    descriptions.add(description);
    assert.ok(html.includes('rel="canonical" href="' + url + '"'));
    for (const [name, value] of Object.entries({ title, description, url })) {
      assert.ok(html.includes('property="og:' + name + '" content="' + value + '"'));
    }
    assert.ok(read('sitemap.xml').includes('<loc>' + url + '</loc>'));
  }
  assert.equal(titles.size, 3);
  assert.equal(descriptions.size, 3);
  assert.ok(read('robots.txt').includes('Sitemap: https://nadhif.me/sitemap.xml'));
});

test('static navigation, shared local resources and safe outbound links', () => {
  const urls = new Set();
  for (const route of routes) {
    const html = page(route);
    assert.ok(!/base64|{{|href="#\/|<style| style=|unsafe-inline|<script(?! defer src=)/i.test(html));
    for (const token of ['href="#main"', 'id="main"', 'Content-Security-Policy',
      '/styles/portfolio.css', '/scripts/portfolio.js', '/favicon.svg',
      'download="Muhammad_Nadhif_Nashrullah_CV.pdf" href="/public/cv.pdf"']) {
      assert.ok(html.includes(token), token);
    }
    for (const [, url, attrs] of html.matchAll(/<a [^>]*\bhref="(https:[^"]+)"([^>]*)>/g)) {
      assert.ok(attrs.includes('rel="noopener noreferrer"'), url);
      urls.add(url);
    }
  }
  assert.equal(urls.size, 16);
});
