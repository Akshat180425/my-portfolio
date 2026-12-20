import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { profile } from '../data/content.mjs';
import { pageDescriptions } from '../data/page-meta.mjs';
import { origin, pages, route } from '../config/site.mjs';
import { esc, arrow, link, external, gmailComposeUrl } from './ui.mjs';

// Refresh changed assets for returning visitors after deployment.
const assetVersion = path => createHash('sha256').update(readFileSync(new URL(path, import.meta.url))).digest('hex').slice(0, 12);
const styleVersion = assetVersion('../styles/style.css');
const appVersion = assetVersion('../scripts/app.js');
const readerVersion = assetVersion('../scripts/reader.js');
const poetryVersion = assetVersion('../styles/poetry.css');
const proseVersion = assetVersion('../styles/prose.css');
const collectionsVersion = assetVersion('../scripts/collections.js');
const chaptersVersion = assetVersion('../styles/chapters.css');

function siteHeader(id, indexOpen = false) {
  const action = indexOpen
    ? 'aria-label="Close site index" autofocus'
    : 'aria-haspopup="dialog" aria-controls="site-index"';
  const primary = ['projects', 'experience', 'marginalia'].map(key => {
    const [, label] = pages.find(([page]) => page === key);
    return `<a href="${route(key)}"${id === key ? ' aria-current="page"' : ''}>${label}</a>`;
  }).join('');

  return `<header class="site-header">
    <div class="header-inner wrap">
      <a class="brand" href="/" aria-label="Akshat Bawa, home"><span class="monogram">ab<span>.</span></span><span class="brand-name">Akshat Bawa</span></a>
      <nav class="main-nav" aria-label="Primary">${primary}</nav>
      <button class="index-button" type="button" ${action}>
        <span>${indexOpen ? 'Close' : 'Index'}</span><span class="menu-icon" aria-hidden="true"><i></i><i></i></span>
      </button>
    </div>
  </header>`;
}

function nav(id) {
  return `<a class="skip-link" href="#main">Skip to content</a>${siteHeader(id)}
  <dialog id="site-index" class="index-dialog" aria-labelledby="index-title">
    ${siteHeader(id, true)}
    <div class="index-shell"><div class="index-layout"><div><p class="eyebrow">A small map</p><h2 id="index-title">Every chapter. <br><em>A way in.</em></h2><p>Take your time.<br>There’s more than one place to begin.</p></div><nav aria-label="All pages">${pages.map(([key,name,sub],i)=>`<a href="${route(key)}" ${key===id?'aria-current="page"':''}><span class="index-no">0${i+1}</span><span>${name}<small>${sub}</small></span>${arrow}</a>`).join('')}<a href="${esc(profile.resume)}" target="_blank" rel="noopener noreferrer"><span class="index-no">PDF</span><span>Resume<small>Opens in a new tab</small></span>${arrow}</a></nav></div><p class="index-footer">MATHEMATICS · SOFTWARE · MUSIC · THE WRITTEN WORD</p></div></dialog>`;
}

function footer(id) {
 const compact = id === 'contact';
 const invitation = compact ? '' : `<div class="footer-top"><div><p class="eyebrow">The conversation continues</p><h2>Say hello<span class="gold">.</span></h2>${external(gmailComposeUrl(profile.email), esc(profile.email), 'footer-email')}</div><div class="footer-links"><div>${link('/about/','About')}${link('/now/','Now')}${link('/contact/','Contact')}</div><div>${external(profile.github,'GitHub')}${external(profile.linkedin,'LinkedIn')}${link('/marginalia/','Marginalia')}</div></div></div>`;
 return `<footer class="site-footer${compact ? ' site-footer-compact' : ''} wrap">${invitation}<div class="footer-bottom"><span>© 2026 Akshat Bawa</span><span>Built with intention. Always in progress.</span><a href="#top">Back to top ↑</a></div></footer>`;
}

export function shell(id,body,meta={}) {
 const name=pages.find(p=>p[0]===id)[1];
 const description=meta.description || pageDescriptions[id];
 const title=meta.title || (id==='home'?'Akshat Bawa — Work & Wonder':`${name} — Akshat Bawa`);
 const url=origin+(meta.path || route(id));
 return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="theme-color" content="#1b1d19"><title>${esc(title)}</title><meta name="description" content="${esc(description)}"><link rel="canonical" href="${esc(url)}"><meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(description)}"><meta property="og:type" content="website"><meta property="og:url" content="${esc(url)}"><meta property="og:site_name" content="Akshat Bawa — Work &amp; Wonder"><meta property="og:locale" content="en_IN"><meta property="og:image" content="${esc(origin)}/assets/images/social-preview.png"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta property="og:image:type" content="image/png"><meta property="og:image:alt" content="Akshat Bawa — Work &amp; Wonder. Mathematics, software, and original writing."><meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${esc(title)}"><meta name="twitter:description" content="${esc(description)}"><meta name="twitter:image" content="${esc(origin)}/assets/images/social-preview.png"><meta name="twitter:image:alt" content="Akshat Bawa — Work &amp; Wonder"><link rel="icon" href="/favicon.svg" type="image/svg+xml"><link rel="stylesheet" href="/assets/css/fonts.css"><link rel="stylesheet" href="/assets/css/style.css?v=${styleVersion}">${id==='marginalia'?`<link rel="stylesheet" href="/assets/css/poetry.css?v=${poetryVersion}">`:''}<link rel="stylesheet" href="/assets/css/chapters.css?v=${chaptersVersion}">${['marginalia','library'].includes(id) ? `<link rel="stylesheet" href="/assets/css/prose.css?v=${proseVersion}">` : ''}<script src="/assets/js/app.js?v=${appVersion}" defer></script>${id==='marginalia'?`<script src="/assets/js/collections.js?v=${collectionsVersion}" defer></script>`:''}${meta.reader ? `<script src="/assets/js/reader.js?v=${readerVersion}" defer></script>` : ''} </head><body id="top" class="page-${id}">${nav(id)}<main id="main">${body}</main>${footer(id)}<p id="global-status" class="toast" role="status"></p></body></html>`;
}
