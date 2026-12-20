import { projects, experience } from '../data/content.mjs';
import { eyebrow, link, sectionHead, arrow, esc } from '../components/ui.mjs';
import { projectCard } from '../components/project-card.mjs';
import { additions, currentBook, displayDate } from '../data/present.mjs';

function ofLate() {
  return `<section id="of-late" class="of-late wrap" aria-labelledby="late-title">
    <div>${eyebrow('04 / Recent additions')}<h2 id="late-title">Of <em>Late.</em></h2></div>
    <ul>${additions.map(item => `<li><a href="${esc(item.href)}">
      <time datetime="${item.date.slice(0, 7)}">${displayDate(item.date, false)}</time>
      <span class="late-title">${esc(item.title)}</span>
      <span class="late-section">${esc(item.section)}</span>${arrow}
    </a></li>`).join('')}</ul>
  </section>`;
}

export default function home() {
 return `<section class="home-hero editorial-hero wrap"><div class="folio-top">${eyebrow('Akshat Bawa · IIT Ropar')}<span class="folio-edition">A portfolio, and a few other things.</span></div><div class="hero-copy"><h1>A mind for logic.<br><em>A life of wonder.</em></h1></div><div class="folio-bottom"><p class="hero-intro">Somewhere between mathematics and literature, algorithms and verses, I spend my time building things, asking questions, and trying to understand the world a little better.</p><div class="folio-next"><div class="hero-actions">${link('/projects/','Explore my work','button button-light')}${link('/about/','A little about me')}</div><div class="hero-status"><span>Mathematics and Computing · Class of 2027</span></div></div></div></section>
 <div class="discipline-strip wrap"><span>Mathematics & Computing</span><i aria-hidden="true">✳</i><span>Software & AI</span><i aria-hidden="true">✳</i><span>Literature & Philosophy</span><i aria-hidden="true">✳</i><span>Music & Poetry</span></div>
 <section class="section wrap">${sectionHead('01 / Selected work','Ideas, made tangible.','/projects/','View projects in detail')}<div class="project-grid">${projects.map(projectCard).join('')}</div></section>
 <section class="paper-section"><div class="wrap">${sectionHead('02 / Beyond the work','There are other rooms.')}<p class="section-description">The books, music, and questions that keep me company.</p><div class="rooms-grid"><a href="/library/" class="room-card"><div class="room-illustration book-art" aria-hidden="true"><span></span><span></span><span></span><span></span><span></span></div><span class="eyebrow">I / The Library</span><h3>Between the lines.</h3><p>Literature, philosophy, and stories older than ourselves.</p><span class="room-link">Step inside ${arrow}</span></a><a href="/listening-room/" class="room-card"><div class="room-illustration" aria-hidden="true"><div class="mini-record"><i></i></div></div><span class="eyebrow">II / The Listening Room</span><h3>Something on repeat.</h3><p>Different voices. Different languages. A familiar feeling.</p><span class="room-link">Take a seat ${arrow}</span></a><a href="/marginalia/" class="room-card"><div class="room-illustration note-art" aria-hidden="true"><span>and yet,</span><i></i><i></i><i></i></div><span class="eyebrow">III / Marginalia</span><h3>Room for a thought.</h3><p>My poems, a few observations, and things worth keeping.</p><span class="room-link">Open the notebook ${arrow}</span></a></div></div></section>
 <section class="experience-teaser wrap"><div>${eyebrow('03 / In practice')}<h2>Learning through <br><em>doing.</em></h2>${link('/experience/','Experience & involvement')}</div><div class="compact-experience">${experience.map(e=>`<a href="/experience/#${e.id}"><span class="mini-date">${e.date}</span><span><strong>${e.company}</strong><small>${e.role}</small></span>${arrow}</a>`).join('')}</div></section>
 ${ofLate()}
 <section class="now-teaser wrap"><div><span class="status-dot" aria-hidden="true"></span><p class="eyebrow">The present chapter</p></div><p>Final year at IIT Ropar.${currentBook ? `<br><span class="muted">Reading <em>${esc(currentBook.title)}</em>.</span>` : ''}</p>${link('/now/','What I’m up to now')}</section>`;
}
