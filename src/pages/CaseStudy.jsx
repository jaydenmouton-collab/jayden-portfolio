import React from 'react';
import { withPageStyle } from '../lib/pageStyle.jsx';
import { attachPinGates } from '../lib/pinGate.js';
import { Blocks } from '../components/case/Blocks.jsx';
import { WorkCard, BookCard } from '../components/WorkCard.jsx';
import { Logo, CLOUD_PATH } from '../components/Logo.jsx';
import { getCaseStudy } from '../content/caseStudies/index.js';
import css from '../styles/case.css?inline';

const mq = (q) => window.matchMedia && window.matchMedia(q).matches;
const play = (v) => { const p = v.play(); if (p && p.catch) p.catch(() => {}); };

// ---------------------------------------------------------------------------
// The case study template. Everything that changes between studies lives in
// the study's content file (src/content/caseStudies/<slug>.jsx); this file is
// the shared page: top nav, section rail, hero, numbered sections, "More to
// explore" and the contact footer, plus all the scroll behaviour.
// ---------------------------------------------------------------------------
class CaseStudy extends React.Component {
  constructor(props) {
    super(props);
    this.state = { active: 0, ldPct: 0, loaded: false, js: false };
    this.setRoot = (el) => { this.root = el; };
  }

  componentDidMount() {
    const self = this;
    const study = this.props.study;
    this.raf = 0;
    this.onScroll = function () {
      if (self.raf) return;
      self.raf = requestAnimationFrame(() => { self.raf = 0; self.measure(); });
    };
    window.addEventListener('scroll', this.onScroll, true);
    window.addEventListener('resize', this.onScroll);

    // Hide the top nav while reading down, bring it back when scrolling up.
    this.navLast = window.scrollY || 0;
    this.onNavScroll = function (e) {
      const hd = self.root && self.root.querySelector('.sc-topnav');
      if (!hd) return;
      const t = e && e.target;
      const big = t && t !== document && t.nodeType === 1 && t.clientHeight > window.innerHeight * 0.6;
      if (t && t !== document && t.nodeType === 1 && !big) return;
      const y = big ? t.scrollTop : (window.scrollY || document.documentElement.scrollTop || 0);
      const dy = y - self.navLast;
      if (y < 90) hd.classList.remove('is-hid');
      else if (dy > 6) hd.classList.add('is-hid');
      else if (dy < -6) hd.classList.remove('is-hid');
      if (Math.abs(dy) > 6 || y < 90) self.navLast = y;
    };
    window.addEventListener('scroll', this.onNavScroll, true);

    this.setupReveal(study.options && study.options.reveal);
    this.setupLoader();
    this.setupVideos();
    this.setupParallax();
    this.unpin = attachPinGates(this.root);
    this.measure();

    // Arriving with #section in the URL
    const hash = (window.location.hash || '').slice(1);
    if (hash) setTimeout(() => { const el = document.getElementById(hash); if (el) el.scrollIntoView(); }, 60);
  }

  componentWillUnmount() {
    window.removeEventListener('scroll', this.onScroll, true);
    window.removeEventListener('scroll', this.onNavScroll, true);
    window.removeEventListener('resize', this.onScroll);
    if (this.raf) cancelAnimationFrame(this.raf);
    if (this.io) this.io.disconnect();
    if (this.midIo) this.midIo.disconnect();
    if (this.loopDog) clearInterval(this.loopDog);
    if (this.onPar) { window.removeEventListener('scroll', this.onPar, true); window.removeEventListener('resize', this.onPar); }
    if (this.unpin) this.unpin();
    clearTimeout(this.ldTimer);
  }

  componentDidUpdate() {
    this.placeProgress();
    this.placeHs();
  }

  // Content eases in as it scrolls into view. "arm" (default) only animates
  // things that start below the fold; "simple" animates everything once.
  setupReveal(mode) {
    const self = this;
    const root = this.root;
    if (!root || !('IntersectionObserver' in window)) return;
    if (mode === 'simple') {
      this.io = new IntersectionObserver((entries) => {
        entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('sc-in'); self.io.unobserve(e.target); } });
      }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    } else {
      const seen = new Set();
      const reveal = (el) => {
        el.classList.add('sc-arm');
        requestAnimationFrame(() => requestAnimationFrame(() => el.classList.add('sc-in')));
        self.io.unobserve(el);
      };
      this.io = new IntersectionObserver((entries) => {
        entries.forEach((e) => { if (e.isIntersecting) seen.add(e.target); else seen.delete(e.target); });
        const crowded = seen.size > 8;
        entries.forEach((e) => {
          const el = e.target;
          if (!e.isIntersecting) { if (!el.classList.contains('sc-in')) el.classList.add('sc-arm'); return; }
          if (el.classList.contains('sc-arm') || !crowded) reveal(el);
        });
      }, { threshold: [0, 0.15], rootMargin: '0px 0px -40px 0px' });
    }
    root.querySelectorAll('.sc-rev').forEach((el) => self.io.observe(el));
    this.setState({ js: true });
  }

  // Video behaviours, set per video in the content file:
  //   playInView  – starts when it reaches the middle of the screen, pauses when it leaves
  //   once        – plays through once (no loop)
  //   keepLooping – kept looping while visible
  //   loopAlways  – loops from the start
  setupVideos() {
    const root = this.root;
    if (!root) return;
    root.querySelectorAll('video[data-vonce]').forEach((v) => { v.loop = false; v.muted = true; });
    root.querySelectorAll('video[data-vloop], video[data-loop]').forEach((v) => {
      v.loop = true; v.muted = true;
      v.addEventListener('ended', () => { try { v.currentTime = 0; } catch (x) { /* ignore */ } play(v); });
      if (v.hasAttribute('data-loop')) play(v);
    });
    root.querySelectorAll('video[autoplay]').forEach((v) => { v.muted = true; play(v); });
    if (root.querySelector('video[data-vloop]')) {
      this.loopDog = setInterval(() => {
        const vh = window.innerHeight || 0;
        root.querySelectorAll('video[data-vloop]').forEach((v) => {
          const r = v.getBoundingClientRect();
          const seen = r.bottom > 0 && r.top < vh && r.height > 0;
          if (!seen || v.readyState < 2) return;
          if (v.ended || (v.duration && v.currentTime >= v.duration - 0.06)) { try { v.currentTime = 0; } catch (x) { /* ignore */ } }
          if (v.paused || v.ended) play(v);
        });
      }, 250);
    }
    const vids = root.querySelectorAll('[data-sc="mid-vid"]');
    if (!vids.length || !('IntersectionObserver' in window)) return;
    this.midIo = new IntersectionObserver((es) => {
      es.forEach((e) => {
        const v = e.target;
        if (!e.isIntersecting) { if (!v.paused) v.pause(); return; }
        // First time: start from the beginning. After that, carry on where it
        // left off, so scrolling back and forth doesn't restart (re-fade) it.
        if (!v._scStarted) { v._scStarted = true; try { v.currentTime = 0; } catch (x) { /* ignore */ } }
        else if (v.ended && v.loop) { try { v.currentTime = 0; } catch (x) { /* ignore */ } }
        if (!v.ended) play(v);
      });
    }, (window.innerHeight > 1400 ? { threshold: 0.35 } : { rootMargin: '-35% 0px -35% 0px', threshold: 0 }));
    vids.forEach((v) => this.midIo.observe(v));
  }

  // Callout pills drift slightly with scroll (desktop only).
  setupParallax() {
    const root = this.root;
    if (!root) return;
    const els = root.querySelectorAll('[data-sc="parallax"]');
    if (!els.length || mq('(prefers-reduced-motion: reduce)') || mq('(max-width: 760px)')) return;
    let raf = 0;
    function update() {
      raf = 0;
      const vh = window.innerHeight || 800;
      els.forEach((el) => {
        const r = el.getBoundingClientRect();
        let p = ((r.top + r.height / 2) - vh / 2) / vh;
        if (p > 1) p = 1; if (p < -1) p = -1;
        el.style.setProperty('--my', p.toFixed(3));
      });
    }
    this.onPar = () => { if (!raf) raf = requestAnimationFrame(update); };
    window.addEventListener('scroll', this.onPar, true);
    window.addEventListener('resize', this.onPar);
    update();
  }

  // "More to explore" scrolls sideways while the page scrolls down (desktop).
  placeHs() {
    const root = this.root;
    if (!root) return;
    const wrap = root.querySelector('[data-sc="hs"]');
    const sticky = root.querySelector('[data-sc="hs-sticky"]');
    const track = root.querySelector('[data-sc="hs-track"]');
    if (!wrap || !sticky || !track) return;
    if (mq('(max-width: 900px)')) { wrap.style.height = ''; track.style.transform = ''; return; }
    const vw = document.documentElement.clientWidth || window.innerWidth;
    const sr = sticky.getBoundingClientRect();
    const visible = vw - sr.left - 40;
    const dist = Math.max(0, track.scrollWidth - visible);
    const h = Math.round(sticky.offsetHeight + dist);
    if (wrap.style.height !== h + 'px') wrap.style.height = h + 'px';
    const top = parseFloat(getComputedStyle(sticky).top) || 0;
    const p = dist > 0 ? Math.max(0, Math.min(1, (top - wrap.getBoundingClientRect().top) / dist)) : 0;
    track.style.transform = 'translate3d(' + (-p * dist).toFixed(1) + 'px,0,0)';
  }

  placeProgress() {
    const bar = this.root && this.root.querySelector('[data-sc="progress"]');
    if (bar) bar.style.width = ((this.read || 0) * 100).toFixed(1) + '%';
  }

  measure() {
    const root = this.root;
    if (!root) return;
    const vh = window.innerHeight;
    const rr = root.getBoundingClientRect();
    const total = rr.height - vh;
    this.read = total > 0 ? Math.max(0, Math.min(1, -rr.top / total)) : 0;
    this.placeProgress();
    this.placeHs();
    const secs = root.querySelectorAll('[data-sec]');
    let active = 0;
    const line = Math.min(vh * 0.4, 360);
    for (let i = 0; i < secs.length; i++) if (secs[i].getBoundingClientRect().top <= line) active = i;
    if (this.state.active !== active) this.setState({ active });
  }

  // The paper-plane loader waits for the page's images and videos (max 9s).
  setupLoader() {
    const self = this;
    const root = this.root;
    if (!root) return;
    const t0 = Date.now();
    const media = Array.from(root.querySelectorAll('img, video')).filter((m) => !m.closest('.sc-loader'));
    const total = media.length;
    let done = 0; let shown = 0;
    function finish() {
      if (self.ldDone) return;
      self.ldDone = true;
      const wait = Math.max(0, 800 - (Date.now() - t0));
      self.setState({ ldPct: 1 });
      self.ldTimer = setTimeout(() => self.setState({ ldPct: 1, loaded: true }), wait + 250);
    }
    function tick() {
      done++;
      const p = total ? done / total : 1;
      if (p - shown >= 0.05 || done >= total) { shown = p; if (!self.ldDone) self.setState({ ldPct: p }); }
      if (done >= total) finish();
    }
    media.forEach((m) => {
      let fired = false;
      const ok = () => { if (fired) return; fired = true; tick(); };
      if (m.tagName === 'IMG') {
        if (m.complete) ok(); else { m.addEventListener('load', ok); m.addEventListener('error', ok); }
      } else if (m.readyState >= 2) ok();
      else {
        m.addEventListener('loadeddata', ok); m.addEventListener('canplay', ok); m.addEventListener('error', ok, true);
        try { if (m.readyState === 0 && m.networkState === 0 && m.load) m.load(); } catch (e) { /* ignore */ }
      }
    });
    if (!total) finish();
    setTimeout(finish, 9000);
  }

  render() {
    const { study } = this.props;
    const { theme, hero } = study;
    const s = this.state;
    const opts = study.options || {};
    const rootClass = ['sc-root', s.js && 'sc-js', opts.reveal === 'simple' && 'sc-reveal-simple',
      opts.stretchInsights && 'sc-insight-stretch', opts.tightBeforeAfter && 'sc-ba-tight', opts.compactHeadings && 'sc-h3-compact']
      .filter(Boolean).join(' ');
    const themeVars = { '--cs-tint': theme.tint, '--cs-accent': theme.accent, '--cs-tape': theme.tape, '--cs-paper-line': theme.paperLine };
    const navSecs = study.sections.filter((x) => x.nav);
    const pct = Math.round(s.ldPct * 100);

    return (
      <div className={rootClass} ref={this.setRoot} style={themeVars}>
        <div className={'sc-loader' + (s.loaded ? ' is-done' : '')} role="status" aria-live="polite" aria-label="Loading the case study">
          <div className="scl-inner">
            <svg className="sk-ink scl-art" viewBox="0 0 320 150" aria-hidden="true">
              <g transform="translate(64 34) scale(.62)"><g className="scl-cloud"><path d={CLOUD_PATH} fill="#FFFFFF" stroke="#141414" strokeWidth="4.4" strokeLinejoin="round" /></g></g>
              <g transform="translate(236 118) scale(.42)" opacity="0.75"><g className="scl-cloud scl-cloud-2"><path d={CLOUD_PATH} fill="#FFFFFF" stroke="#141414" strokeWidth="5.6" strokeLinejoin="round" /></g></g>
              <path className="scl-path" d="M10 118 C 70 120, 110 108, 138 88 C 158 74, 150 48, 132 54 C 114 60, 122 88, 160 90 C 210 92, 248 58, 278 42" fill="none" stroke="#141414" strokeWidth="3" strokeLinecap="round" />
              <g transform="translate(282 40)"><g className="scl-plane"><g transform="rotate(17) scale(.42) translate(-110 -120)"><path d="M20 100 L 200 30 L 140 170 L 110 120 Z M 110 120 L 200 30" fill="#FFFFFF" stroke="#141414" strokeWidth="7" strokeLinejoin="round" /></g></g></g>
            </svg>
            <p className="sk-hand scl-title">Unpacking the case study…</p>
            <div className="scl-bar sk-box"><div className="scl-fill" style={{ width: pct + '%' }} /></div>
            <span className="sk-hand scl-pct">{s.loaded ? 'Ready!' : pct + '% loaded'}</span>
          </div>
        </div>

        <svg width="0" height="0" aria-hidden="true" style={{ position: 'absolute' }}><filter id="sk-wobble"><feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="7" /><feDisplacementMap in="SourceGraphic" scale="3.2" /></filter></svg>

        <header className="sc-topnav" style={{ position: 'fixed', top: 0, left: 0, right: 0, zIndex: 10, height: '76px', boxSizing: 'border-box', padding: '0 clamp(20px, 3vw, 40px)', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '20px', background: '#FBFAF6' }}>
          <a href="/" className="sk-logo-link" aria-label="Jayden Mouton, home" style={{ display: 'flex', alignItems: 'center', padding: '10px 0' }}><Logo /></a>
          <nav className="sk-hand" style={{ display: 'flex', alignItems: 'center', gap: '22px', fontWeight: 600, fontSize: '16px' }}>
            <a href="/#work" className="sk-navlink">The work</a>
            <a href="/#experience" className="sk-navlink sc-nav-x">Experience</a>
            <a href="/#glance" className="sk-navlink sc-nav-x">Toolbox</a>
            <a href="/#person" className="sk-navlink sc-nav-x">The person</a>
            <a href="/gallery" className="sk-navlink sc-nav-x">Gallery</a>
            <a href="#cs-contact" className="sk-navlink">Contact</a>
          </nav>
          {study.progress ? (
            <div style={{ position: 'absolute', left: 'clamp(20px, 3vw, 40px)', right: 'clamp(20px, 3vw, 40px)', bottom: '6px', height: '3px', borderRadius: '3px', background: 'rgba(20,20,20,0.08)' }}>
              <div data-sc="progress" style={{ width: '0%', height: '100%', borderRadius: '3px', background: '#141414' }} />
            </div>
          ) : null}
        </header>

        <div className="sc-wrap" style={{ paddingTop: '120px' }}>
          <aside className="sc-side" aria-label="Case study sections">
            <div style={{ position: 'relative' }}>
              <span className="sc-side-line" aria-hidden="true" />
              <ol>
                {navSecs.map((x, i) => (
                  <li key={x.id}>
                    <a href={'#' + x.id} className={'sc-nav-a sk-hand' + (i === s.active ? ' is-on' : '')}>
                      <span className="sc-nav-n">{String(i + 1).padStart(2, '0')}</span>{x.nav}
                    </a>
                  </li>
                ))}
              </ol>
            </div>
            {study.readTime ? (
              <div className="sk-hand" style={{ marginTop: '28px', paddingLeft: '22px', fontSize: '14px', fontWeight: 600, color: 'rgba(20,20,20,0.55)' }}>{study.readTime}</div>
            ) : null}
          </aside>

          <main className="sc-main">
            {study.sections.map((sec, i) => (i === 0
              ? <Hero key={sec.id} sec={sec} hero={hero} theme={theme} />
              : <Section key={sec.id} sec={sec} index={i} theme={theme} />))}
          </main>
        </div>

        <section className="sc-more-sec" aria-label="More to explore" style={{ padding: 'clamp(64px, 9vh, 110px) clamp(20px, 3vw, 40px) 0' }}>
          <div className="sc-hs" data-sc="hs">
            <div className="sc-hs-sticky" data-sc="hs-sticky">
              <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'flex-end', justifyContent: 'space-between', gap: '20px', marginTop: 0 }}>
                <div><span className="sc-label sk-hand">Take a stroll</span><h2 className="sc-h2" style={{ fontSize: 'clamp(30px, 3.4vw, 44px)' }}>More to explore.</h2></div>
                <a href="/#work" className="sk-btn sk-box sk-box-alt sk-hand">← Back to all work</a>
              </div>
              <div className="sc-hs-track" data-sc="hs-track">
                {(study.more || []).map((m) => {
                  if (m.to === 'little-projects') return <BookCard key={m.to} variant="more" tilt={m.tilt || '-0.4deg'} />;
                  const other = getCaseStudy(m.to);
                  return other ? <WorkCard key={m.to} study={other} variant="more" tilt={m.tilt} /> : null;
                })}
              </div>
            </div>
          </div>
        </section>

        <footer id="cs-contact" className="sc-foot">
          <svg className="sk-ink" width="40" height="40" viewBox="-14 -14 28 28" aria-hidden="true" style={{ position: 'absolute', right: '12%', top: '40px' }}><g transform="scale(0.310)"><path d={CLOUD_PATH_SMALL} fill="#FFFFFF" stroke="#141414" strokeWidth="7.11" strokeLinejoin="round" /></g></svg>
          <svg className="sk-ink" width="20" height="20" viewBox="-14 -14 28 28" aria-hidden="true" style={{ position: 'absolute', left: '14%', top: '90px' }}><g transform="scale(0.310)"><path d={CLOUD_PATH_SMALL} fill="#FFFFFF" stroke="#141414" strokeWidth="7.11" strokeLinejoin="round" /></g></svg>
          <span className="sc-label sk-hand" style={{ margin: 0 }}>Contact</span>
          <h2 className="sc-h1" style={{ fontSize: 'clamp(44px, 6vw, 84px)' }}>Got a role in mind?</h2>
          <p className="sc-p" style={{ textAlign: 'center' }}>I reply within a day or two. Happy to walk you through this case study on a call.</p>
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '14px' }}>
            <a href="mailto:jaydenmouton@gmail.com" className="sk-btn sk-btn-dark sk-box sk-hand">Email me</a>
            <a href="https://www.linkedin.com/in/jayden-mouton-b68513225/" className="sk-btn sk-box sk-box-alt sk-hand">LinkedIn ↗</a>
          </div>
          <span style={{ fontSize: '14px', color: 'rgba(20,20,20,0.7)' }}>© 2026 Jayden Mouton · drawn by hand, built with care</span>
          <img src="/media/6268ab0acadde14ef341f4ad1d8d8502.webp" alt="" aria-hidden="true" style={{ position: 'absolute', left: 'clamp(20px, 8vw, 140px)', bottom: '63px', height: '112px', width: 'auto' }} />
          <svg className="sk-ink" viewBox="0 0 1440 40" preserveAspectRatio="none" aria-hidden="true" style={{ position: 'absolute', left: 0, right: 0, bottom: '44px', width: '100%', height: '40px' }}><path d="M0 20 C 240 16, 520 24, 820 19 S 1200 17, 1440 20" fill="none" stroke="#141414" strokeWidth="3" /><path d="M1180 20 l -6 -10 M1186 20 l 0 -12 M1192 20 l 6 -10 M420 20 l -5 -9 M425 20 l 0 -11 M430 20 l 5 -9" stroke="#141414" strokeWidth="2.5" strokeLinecap="round" /></svg>
        </footer>
      </div>
    );
  }
}

const CLOUD_PATH_SMALL = 'M-32 18 C -44 18, -44 2, -30 2 C -28 -11, -10 -14, -4 -4 C 3 -18, 25 -16, 26 0 C 40 -1, 42 18, 29 18 Z';

function Hero({ sec, hero, theme }) {
  const meta = hero.meta || { groups: [] };
  return (
    <section id={sec.id} data-sec="0" className="sc-sec" style={{ paddingTop: '24px', ...sec.style }}>
      <div className="sc-stack">
        <div className="sc-rev" style={{ display: 'flex', flexDirection: 'column', alignItems: 'stretch', gap: '22px' }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '12px 24px' }}>
            {hero.logo && hero.logo.src
              ? <img src={hero.logo.src} alt={hero.logo.alt} style={hero.logo.style} />
              : <span className="sk-hand" style={hero.logo && hero.logo.style}>{hero.logo && hero.logo.text}</span>}
            <span className="sk-hand" style={{ fontWeight: 700, fontSize: '18px', color: 'rgba(20,20,20,0.6)' }}>{hero.year}</span>
          </div>
          <h1 className="sc-h1" style={hero.titleStyle}>{hero.title}</h1>
        </div>
        <p className="sc-p sc-rev" style={hero.introStyle}>{hero.intro}</p>
        <dl className={'sc-meta sk-box sc-rev' + (meta.fourUp ? ' sc-meta-4' : '')} style={meta.style}>
          {meta.groups.map((g) => (
            <div key={g.label}>
              <dt>{g.label}</dt>
              <dd className={g.pairs ? 'sc-meta-2' : undefined}>{g.chips.map((c) => <span key={c} className="sk-chip">{c}</span>)}</dd>
            </div>
          ))}
        </dl>
        <Blocks blocks={sec.blocks} theme={theme} />
      </div>
    </section>
  );
}

function Section({ sec, index, theme }) {
  const head = (
    <div className="sc-rev" style={sec.headStyle}>
      <span className="sc-label sk-hand">{sec.label}</span>
      <h2 className={sec.titleClass || 'sc-h2'} style={sec.titleStyle}>{sec.title}</h2>
    </div>
  );
  const body = <><Blocks blocks={sec.blocks} theme={theme} /></>;
  return (
    <section id={sec.id} data-sec={index} className="sc-sec" style={sec.style}>
      {sec.stack === false ? <>{head}{body}</> : <div className="sc-stack">{head}{body}</div>}
    </section>
  );
}

export default withPageStyle(CaseStudy, css, 'case');
