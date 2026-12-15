import React from 'react';
import Frame from './Frame.jsx';

const titleRow = { display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: '12px', marginTop: 'clamp(8px, 1.6vh, 14px)' };
const titleStyle = { fontWeight: 800, fontSize: 'clamp(22px, 3.2vh, 28px)', letterSpacing: '-0.01em' };
const yearStyle = { fontSize: '15px', fontWeight: 600, color: 'rgba(20,20,20,0.6)' };
const blurbStyle = { margin: '6px 0 0', fontSize: '15px', lineHeight: '22px', color: 'rgba(20,20,20,0.72)' };
const chipRow = { display: 'flex', gap: '8px', marginTop: 'clamp(8px, 1.6vh, 14px)' };

// A case study card: framed screenshot that reveals on hover, title, blurb and tool chips.
// `variant="home"` is the card on the home page walk; `variant="more"` is the card in
// a case study's "More to explore" strip.
export function WorkCard({ study, variant = 'home', tilt, style }) {
  const c = study.card;
  const href = '/work/' + study.slug;
  const isHome = variant === 'home';
  const title = isHome ? c.category : c.name;
  const showYear = isHome ? c.showYearOnHome !== false : true;
  return (
    <a
      href={href}
      className={isHome ? 'sk-card sk-wk' : 'sk-wk sc-eye sc-hs-card'}
      data-pin={study.pin || undefined}
      style={{ '--tint': study.theme.tint, '--r': tilt || c.tilt || '0deg', ...style }}
    >
      <Frame variant={study.theme.frame}>
        <div className="sk-sketch"><span className="sk-hand">{c.name}</span></div>
        <div className="sk-shot" data-name={c.hoverLabel || c.name} style={{ background: c.image.bg }}>
          <img src={c.image.src} alt={c.image.alt} />
        </div>
      </Frame>
      <div style={titleRow}>
        <span className="sk-hand" style={titleStyle}>{title}</span>
        {showYear && c.year ? <span className="sk-hand" style={yearStyle}>{c.year}</span> : null}
      </div>
      <p style={blurbStyle}>{c.blurb}</p>
      <div style={chipRow}>
        {c.chips.map((t) => <span key={t} className="sk-chip">{t}</span>)}
      </div>
    </a>
  );
}

// The "Little projects" book. Hovering flips through the sprite sheet.
export function BookCard({ variant = 'home', tilt = '1.2deg', style }) {
  const isHome = variant === 'home';
  return (
    <a
      href="/little-projects"
      className={isHome ? 'sk-book' : 'sk-wk sc-hs-card sk-bookc'}
      aria-label="Little projects: open the book of smaller projects"
      style={{ '--r': tilt, ...style }}
    >
      <div className="sk-book-art">
        <div
          className="bk-sprite"
          aria-hidden="true"
          style={isHome ? { width: '316px', height: '220px', left: '-15px', top: '9px' } : undefined}
        />
      </div>
      <div style={titleRow}>
        <span className="sk-hand" style={titleStyle}>Little projects</span>
      </div>
      <p style={blurbStyle}>A growing collection of smaller projects and experiments.</p>
      <div style={chipRow}>
        <span className="sk-chip" style={{ background: '#FFF6D6' }}>Open the book</span>
      </div>
    </a>
  );
}
