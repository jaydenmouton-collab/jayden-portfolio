import React, { useEffect, useRef, useState } from 'react';
import Frame from '../Frame.jsx';

// ---------------------------------------------------------------------------
// Building blocks for case studies. A case study is a list of sections, and
// each section is a list of blocks: { type: 'text' | 'heading' | 'label' |
// 'shot' | 'frame' | 'two' | 'beforeAfter' | 'insight' | 'quote' |
// 'learnings' | 'gallery' | 'sub' | 'custom', ... }.
// See README.md ("Case study blocks") for every option.
// ---------------------------------------------------------------------------

const rot = (deg) => (deg ? `rotate(${deg})` : undefined);

export function Media({ media }) {
  if (!media) return null;
  if (media.type === 'image') return <img src={media.src} alt={media.alt || ''} style={media.style} />;
  if (media.type === 'video') {
    const data = {};
    if (media.playInView) data['data-sc'] = 'mid-vid';
    if (media.galleryVideo) data['data-sc'] = 'g-vid';
    if (media.once) data['data-vonce'] = '1';
    if (media.keepLooping) data['data-vloop'] = '1';
    if (media.loopAlways) data['data-loop'] = '';
    return (
      <video
        ref={(el) => { if (el) { el.muted = true; el.defaultMuted = true; } }}
        autoPlay={media.autoPlay || undefined}
        loop={media.loop || undefined}
        controls={media.controls || undefined}
        muted
        playsInline
        preload="auto"
        poster={media.poster}
        aria-label={media.label}
        style={media.style}
        {...data}
      >
        {media.sources.map((s) => <source key={s.src} src={s.src} type={s.type} />)}
      </video>
    );
  }
  if (media.type === 'custom') return media.render();
  return null;
}

// A taped screenshot / video card.
export function Shot({ aspect, bg, tilt, alt, fit, tape, media, style }) {
  const cls = 'sc-shot sk-box' + (alt ? ' sk-box-alt' : '') + (fit ? ' sc-fit' : '');
  return (
    <div className={cls} style={{ aspectRatio: aspect, background: bg, transform: rot(tilt), ...style }}>
      <Media media={media} />
      {tape !== false && (<><i className="sc-tape sc-tape-l" /><i className="sc-tape sc-tape-r" /></>)}
    </div>
  );
}

// The inside of a drawn frame: a coloured fill holding an image or video.
function FrameFill({ bg, vcard, fillStyle, media, overlay }) {
  return (
    <>
      <div
        className={'sc-ph-fill' + (vcard ? ' sc-vcard' : '')}
        style={{ ...(vcard ? { backgroundImage: `url('${vcard}')` } : { background: bg }), ...fillStyle }}
      >
        <Media media={media} />
      </div>
      {overlay ? overlay() : null}
    </>
  );
}

export function FramedMedia({ frame, theme, frameStyle, ...fill }) {
  return (
    <Frame variant={frame || theme.frame} style={frameStyle}>
      <FrameFill {...fill} />
    </Frame>
  );
}

// Version / option card (sc-opt).
function OptionCard({ alt, tilt, kicker, title, subtitle, bullets, content, style }) {
  return (
    <div className={'sc-opt sk-box' + (alt ? ' sk-box-alt' : '')} style={{ background: '#FFFFFF', transform: rot(tilt), ...style }}>
      {content || (
        <>
          <span className="sk-hand" style={{ fontSize: '14px', fontWeight: 700, color: 'rgba(20,20,20,0.6)' }}>{kicker}</span>
          <div className="sk-hand" style={{ fontWeight: 800, fontSize: '24px' }}>{title}</div>
          <div style={{ fontWeight: 600 }}>{subtitle}</div>
          <ul>{(bullets || []).map((b, i) => <li key={i}>{b}</li>)}</ul>
        </>
      )}
    </div>
  );
}

// An item inside a two-up row, a before/after pair or an insight.
function Item({ item, theme }) {
  if (!item) return null;
  if (item.kind === 'card') return <OptionCard {...item} />;
  if (item.kind === 'frame') return <FramedMedia theme={theme} {...item} />;
  if (item.kind === 'custom') return item.render();
  return <Shot {...item} />;
}

const ARROW = (
  <svg className="sk-ink sc-arrow" width="90" height="48" viewBox="0 0 90 48" aria-hidden="true">
    <path d="M4 30 C 24 12, 50 40, 78 20 M 64 10 L 80 19 L 68 34" pathLength="1" fill="none" stroke="#141414" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export function Gallery({ block, theme }) {
  const { slides, frame, label = 'Gallery', style } = block;
  const [slide, setSlide] = useState(0);
  const ref = useRef(null);
  const st = useRef({ inView: false, played: false, armed: false });
  const n = slides.length;

  // Videos in the gallery play once when the gallery scrolls into view and
  // again whenever you come back to their slide. Hidden slides are paused.
  useEffect(() => {
    const el = ref.current;
    if (!el || !('IntersectionObserver' in window)) { st.current.inView = true; return undefined; }
    const io = new IntersectionObserver((es) => {
      es.forEach((e) => { if (e.isIntersecting) { st.current.inView = true; io.disconnect(); setSlide((s) => s); sync(); } });
    }, { threshold: 0.4 });
    io.observe(el);
    return () => io.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function sync() {
    const el = ref.current;
    if (!el) return;
    el.querySelectorAll('.sc-slide').forEach((sl, i) => {
      const v = sl.querySelector('video[data-sc="g-vid"]');
      if (!v) return;
      const s = st.current;
      if (i !== slideRef.current) { if (!v.paused) v.pause(); if (s.played) s.armed = true; return; }
      if (s.inView && (!s.played || s.armed)) {
        s.played = true; s.armed = false;
        try { v.currentTime = 0; } catch (e) { /* ignore */ }
        const p = v.play(); if (p && p.catch) p.catch(() => {});
      }
    });
  }
  const slideRef = useRef(0);
  slideRef.current = slide;
  useEffect(sync, [slide]);

  return (
    <div className="sc-carousel sc-rev" role="group" aria-roledescription="carousel" aria-label={label} style={style} ref={ref}>
      <Frame variant={frame || theme.frame}>
        {slides.map((s, i) => (
          <div key={i} className={'sc-ph-fill sc-slide ' + (i === slide ? 'is-on' : '')} style={{ background: s.bg }} aria-hidden={i === slide ? undefined : true}>
            <Media media={s.media} />
          </div>
        ))}
      </Frame>
      <div className="sc-car-bar">
        <button type="button" className="sk-btn sk-box sk-hand sc-car-btn" onClick={() => setSlide((s) => (s + n - 1) % n)} aria-label="Previous image">
          <svg className="sk-ink" width="26" height="18" viewBox="0 0 26 20" aria-hidden="true"><path d="M23 10 C 17 9, 11 11, 4 10" fill="none" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" /><path d="M10 3 L 3 10 L 10 17" fill="none" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" /></svg>
        </button>
        <span className="sk-hand sc-car-count" aria-live="polite">{slide + 1} / {n}</span>
        <button type="button" className="sk-btn sk-box sk-box-alt sk-hand sc-car-btn" onClick={() => setSlide((s) => (s + 1) % n)} aria-label="Next image">
          <svg className="sk-ink" width="26" height="18" viewBox="0 0 26 20" aria-hidden="true"><path d="M3 10 C 9 11, 15 9, 22 10" fill="none" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" /><path d="M16 3 L 23 10 L 16 17" fill="none" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" /></svg>
        </button>
      </div>
    </div>
  );
}

export function Block({ block, theme }) {
  const b = block;
  switch (b.type) {
    case 'text':
      return <p className={'sc-p' + (b.reveal === false ? '' : ' sc-rev')} style={b.style}>{b.text}</p>;
    case 'heading':
      return <h3 className="sc-h3 sc-rev" style={b.style}>{b.text}</h3>;
    case 'label':
      return <div className="sc-rev" style={b.style}><span className="sc-label sk-hand">{b.text}</span></div>;
    case 'sub':
      return <div className="sc-sub" style={b.style}><Blocks blocks={b.blocks} theme={theme} /></div>;
    case 'shot':
      return <div className="sc-rev" style={b.style}><Shot {...b} style={b.shotStyle} /></div>;
    case 'frame':
      return (
        <div className={b.wide ? 'sc-frame-wrap sc-rev' : 'sc-rev'} style={b.style}>
          <FramedMedia theme={theme} {...b} />
        </div>
      );
    case 'two':
      return (
        <div className="sc-two sc-rev" style={b.style}>
          {b.items.map((it, i) => <Item key={i} item={it} theme={theme} />)}
        </div>
      );
    case 'beforeAfter':
      return (
        <div className="sc-ba sc-rev" style={b.style}>
          <div className="sc-ba-col">
            <span className="sc-ba-tag sk-box sk-hand" style={{ background: b.before.tagColor || theme.tint }}>{b.before.label || 'Before'}</span>
            <Item item={b.before.item} theme={theme} />
          </div>
          {ARROW}
          <div className="sc-ba-col">
            <span className="sc-ba-tag sk-box sk-box-alt sk-hand" style={{ background: b.after.tagColor || theme.tint }}>{b.after.label || 'After'}</span>
            <Item item={b.after.item} theme={theme} />
          </div>
        </div>
      );
    case 'insight':
      return (
        <div className={'sc-insight' + (b.flip ? ' flip' : '') + ' sc-rev'} style={b.style}>
          <div className={'sc-note sk-box' + (b.noteAlt ? ' sk-box-alt' : '')} style={{ background: '#FFFFFF', transform: rot(b.noteTilt), ...b.noteStyle }}>
            <span className="sc-note-tag sk-hand">{b.tag || 'Key insight'}</span>
            <h3 className="sc-h3" style={b.titleStyle}>{b.title}</h3>
            <p className="sc-p" style={b.bodyStyle || { fontSize: '16px' }}>{b.body}</p>
            {b.extra ? b.extra() : null}
          </div>
          <Item item={b.media} theme={theme} />
        </div>
      );
    case 'quote':
      return (
        <div className="sc-quote sc-paper sk-box sc-rev" style={b.style}>
          <p style={b.textStyle || QUOTE_TEXT}>{b.text}</p>
          {b.cite ? <p className="sk-hand" style={b.citeStyle}>{b.cite}</p> : null}
        </div>
      );
    case 'learnings':
      return (
        <div className={'sc-learn' + (b.steps ? ' sc-steps' : '') + ' sc-rev'} style={b.style}>
          {b.items.map((it, i) => (
            <div key={i} className={'sk-box' + (it.alt ? ' sk-box-alt' : '')} style={{ background: '#FFFFFF', transform: rot(it.tilt) }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <span className="sc-learn-n sk-hand" style={{ flex: 'none' }}>{i + 1}</span>
                <h3 className="sk-hand" style={{ margin: 0, fontWeight: 800, fontSize: '20px', lineHeight: 1.25 }}>{it.title}</h3>
              </div>
              <p className="sc-p" style={it.bodyStyle || { fontSize: '16px' }}>{it.body}</p>
            </div>
          ))}
        </div>
      );
    case 'gallery':
      return <Gallery block={b} theme={theme} />;
    case 'custom':
      return b.render();
    default:
      if (import.meta.env.DEV) console.warn('Unknown case study block', b);
      return null;
  }
}

const QUOTE_TEXT = { margin: 0, fontFamily: "'Shantell Sans', system-ui, sans-serif", fontWeight: 700, fontSize: 'clamp(22px, 2.4vw, 30px)', lineHeight: 1.3 };

export function Blocks({ blocks, theme }) {
  return (blocks || []).map((b, i) => <Block key={i} block={b} theme={theme} />);
}
