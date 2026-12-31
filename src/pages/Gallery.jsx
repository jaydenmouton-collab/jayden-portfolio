import React from 'react';
import { withPageStyle } from '../lib/pageStyle.jsx';
import css from '../styles/gallery.css?inline';
import { fetchShared, flushPending, getPending, setPending, getOwned, getAdminKey, setAdminKey, deleteShared } from '../lib/galleryApi.js';

// Ported from the "Gallery" design. Logic is kept as close to the design prototype as possible.
class Gallery extends React.Component {
  constructor(props) {
    super(props);
    this.state = {};
  }

  componentDidMount() {
    var self = this;
    // /gallery?admin=YOUR_KEY turns on delete buttons for every drawing (this browser only).
    var q = new URLSearchParams(window.location.search);
    if (q.has('admin')) {
      setAdminKey(q.get('admin'));
      window.history.replaceState(null, '', window.location.pathname);
    }
    this.load();
    flushPending().then(function (n) {
      if (n) self.load(true);
    });
    this.onStorage = function (e) {
      if (!e || e.key === 'sk-gallery-mine') self.load();
    };
    window.addEventListener('storage', this.onStorage);
    this.onFocus = function () {
      self.load(true);
    };
    window.addEventListener('focus', this.onFocus);
    this.poll = setInterval(function () {
      self.load();
    }, 2500);
    this.sharedPoll = setInterval(function () {
      self.load(true);
    }, 15000);
    this.onResize = function () {
      self.measureCols();
    };
    window.addEventListener('resize', this.onResize);
    this.measureCols();
  }
  componentDidUpdate() {
    this.measureCols();
  }
  measureCols() {
    var grid = document.querySelector('.sk-gal');
    if (!grid) return;
    var t = window.getComputedStyle(grid).gridTemplateColumns || '';
    var cols =
      t.split(' ').filter(function (x) {
        return x && x !== '0px';
      }).length || 4;
    if (cols !== (this.state || {}).cols) this.setState({ cols: cols });
  }
  componentWillUnmount() {
    window.removeEventListener('storage', this.onStorage);
    window.removeEventListener('focus', this.onFocus);
    window.removeEventListener('resize', this.onResize);
    clearInterval(this.poll);
    clearInterval(this.sharedPoll);
    this.gone = true;
  }
  // Drawings = everyone's shared drawings + any of yours still waiting to upload.
  load(refreshShared) {
    var self = this;
    var pending = getPending();
    var raw = JSON.stringify(pending);
    if (raw !== this.raw) {
      this.raw = raw;
      this.setState({ pending: pending });
    }
    if (refreshShared || !this.loadedShared) {
      this.loadedShared = true;
      fetchShared().then(function (items) {
        if (self.gone) return;
        if (items) self.setState({ shared: items, offline: false });
        else self.setState({ offline: true });
      });
    }
  }
  remove(g) {
    var self = this;
    if (g.pending) {
      setPending(
        getPending().filter(function (x) {
          return x.id !== g.id;
        }),
      );
      this.load();
      return;
    }
    // Hide straight away, then delete on the server.
    this.setState({
      shared: ((this.state || {}).shared || []).filter(function (x) {
        return x.id !== g.id;
      }),
    });
    deleteShared(g.id).then(function (ok) {
      if (!ok) self.load(true);
    });
  }
  renderVals() {
    var self = this;
    var st = this.state || {};
    var owned = getOwned();
    var admin = !!getAdminKey();
    var items = (st.pending || [])
      .map(function (g) {
        return Object.assign({}, g, { pending: true });
      })
      .concat(st.shared || []);
    var rots = ['-2deg', '1.5deg', '-1deg', '2deg', '-1.5deg', '1deg'];
    var gallery = items
      .filter(function (g) {
        return g && g.src;
      })
      .map(function (g, k) {
        var mine = !!(g.pending || owned[g.id]);
        return {
          id: g.id,
          title: g.title || 'Untitled doodle',
          src: g.src,
          alt: 'Drawing: ' + (g.title || 'Untitled doodle'),
          rot: rots[k % rots.length],
          mine: mine || admin,
          delLabel: (mine ? 'Delete your drawing ' : 'Delete drawing ') + (g.title || 'Untitled doodle'),
          del: function () {
            self.remove(g);
          },
        };
      });
    var n = gallery.length;
    var cols = Math.max(1, (this.state || {}).cols || 5);
    var rows = Math.max(4, Math.ceil(n / cols) + 3);
    var tilts = ['-2.5deg', '1.5deg', '-1deg', '2.5deg', '-1.8deg', '1deg', '2deg', '-1.4deg'];
    var slots = [];
    for (var s = n; s < rows * cols; s++) slots.push({ k: s, rot: tilts[(s * 3) % tilts.length] });
    return {
      gallery: gallery,
      slots: slots,
      galleryEmpty: n === 0,
      countLabel: n === 0 ? 'No drawings yet' : n === 1 ? '1 drawing in the gallery' : n + ' drawings in the gallery',
    };
  }

  render() {
    const v = this.renderVals();
    return (
      <>
        <div className="gl-root">
          <svg width="0" height="0" aria-hidden="true" style={{ position: 'absolute' }}>
            <filter id="sk-wobble">
              <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="7" />
              <feDisplacementMap in="SourceGraphic" scale="3.2" />
            </filter>
          </svg>
          <header
            style={{
              position: 'fixed',
              top: '0',
              left: '0',
              right: '0',
              zIndex: '10',
              height: '76px',
              boxSizing: 'border-box',
              padding: '0 clamp(20px, 3vw, 40px)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '20px',
              background: '#FBFAF6',
            }}
          >
            <a
              href="/"
              className="sk-logo-link"
              aria-label="Jayden Mouton, home"
              style={{ display: 'flex', alignItems: 'center', padding: '10px 0' }}
            >
              <svg
                className="sk-logo"
                width="46"
                height="34"
                viewBox="0 0 48 35"
                fill="none"
                aria-hidden="true"
                style={{ display: 'block' }}
              >
                <path
                  d="M25.6264 0.701249C28.1678 -0.742333 31.4175 0.11435 32.8848 2.61471L47.2872 27.1576C48.7545 29.658 47.8838 32.8552 45.3424 34.2988C42.801 35.7423 39.5513 34.8856 38.084 32.3853L26.357 12.4016C26.2583 12.322 25.9484 12.1116 25.5868 12.2627C25.147 12.4465 25.1301 12.8808 25.1301 12.8808V29.6772C25.1311 29.7362 25.1311 29.795 25.1301 29.8539V30.0574C25.1301 30.1372 25.1211 30.215 25.1042 30.2898C24.939 31.9064 24.0127 33.4243 22.4733 34.2987C19.9319 35.7423 16.6822 34.8856 15.2149 32.3852L11.8227 26.6046C11.721 26.5234 11.4135 26.3183 11.0552 26.468C10.9122 26.5278 10.8138 26.6141 10.7463 26.7033C10.7256 26.7352 10.7087 26.7669 10.6949 26.7973C10.667 26.8592 10.635 26.918 10.627 26.959V27.0225L10.627 29.4854C10.627 29.5153 10.6257 29.5448 10.6232 29.574C10.6257 29.6395 10.627 29.7053 10.627 29.7714C10.627 32.6586 8.24805 34.9991 5.3135 34.9991C2.37894 34.9991 1.22927e-05 32.6586 0 29.7714C0 26.8843 2.37893 24.5438 5.3135 24.5438C6.21558 24.5438 7.06512 24.765 7.80921 25.1552C7.87602 25.1649 7.99359 25.1525 8.18178 25.0447C8.39144 24.9247 8.55577 24.6932 8.56958 24.5438L8.56958 18.9497C8.76836 17.3798 9.68627 15.9168 11.1863 15.0648C13.7277 13.6212 16.9773 14.4779 18.4446 16.9782L21.7561 22.6212C21.8701 22.7082 22.1664 22.8898 22.5092 22.7466C22.948 22.5633 22.9659 22.1306 22.9659 22.1285V5.49209C22.9659 5.45668 22.9677 5.42168 22.9711 5.38716C22.9154 3.52699 23.8735 1.69697 25.6264 0.701249Z"
                  fill="#141414"
                />
              </svg>
            </a>
            <nav className="sk-hand" style={{ display: 'flex', gap: '22px', fontWeight: '600', fontSize: '16px' }}>
              <a href="/" className="sk-navlink">
                ← Back to the walk
              </a>
              <span className="gl-nav-extra" style={{ display: 'flex', gap: '22px' }}>
                <a href="/gallery" className="sk-navlink is-here">
                  Gallery
                </a>
              </span>
            </nav>
          </header>
          <main className="gl-wrap">
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <span className="sk-hand" style={{ fontWeight: '700', fontSize: '18px', color: '#C2361E' }}>
                Community art
              </span>
              <div
                style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'flex-start', justifyContent: 'space-between', gap: '18px 40px' }}
              >
                <h1
                  className="sk-hand"
                  style={{
                    margin: '0',
                    fontWeight: '800',
                    fontSize: 'clamp(48px, 7vw, 96px)',
                    lineHeight: '0.98',
                    letterSpacing: '-0.02em',
                  }}
                >
                  Guest Gallery
                  <br />
                </h1>
                <div
                  className="gl-cta"
                  style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '12px', marginTop: '0.6vw' }}
                >
                  <a href="/" className="sk-btn sk-btn-dark sk-box sk-hand">
                    Draw another ✎
                  </a>
                  <span
                    className="sk-hand"
                    aria-live="polite"
                    style={{ paddingRight: '4px', fontWeight: '600', fontSize: '14px', color: 'rgba(20,20,20,0.5)' }}
                  >
                    {v.countLabel}
                  </span>
                </div>
              </div>
              <p style={{ margin: '6px 0 0', maxWidth: '100%', fontSize: '18px', lineHeight: '1.55' }}>
                Doodles visitors left on my polaroid. You can delete your own, and only your own.
              </p>
            </div>
            {v.galleryEmpty && (
              <>
                <div className="sk-box sk-box-alt sk-gal-empty">
                  <span className="sk-hand" style={{ fontWeight: '800', fontSize: '22px' }}>
                    No drawings yet.
                  </span>
                  <span style={{ fontSize: '15px', lineHeight: '22px' }}>
                    Be the first: head back to my polaroid and give me a moustache.
                  </span>
                  <a href="/" className="sk-btn sk-btn-dark sk-box sk-hand" style={{ alignSelf: 'flex-start', marginTop: '6px' }}>
                    ← Draw on me
                  </a>
                </div>
              </>
            )}
            <div className="sk-gal">
              {(v.gallery || []).map((g, g_i) => (
                <React.Fragment key={g_i}>
                  <figure className="sk-gal-item sk-box" style={{ transform: `rotate(${g.rot})` }}>
                    <svg className="sk-gal-pin" viewBox="0 0 26 30" aria-hidden="true">
                      <ellipse cx="15" cy="27" rx="5" ry="1.8" fill="#141414" opacity="0.18" />
                      <path d="M13 15 L 15 27" stroke="#141414" strokeWidth="2.2" strokeLinecap="round" />
                      <circle cx="13" cy="10" r="8.5" fill="#E2462B" stroke="#141414" strokeWidth="2.2" />
                      <circle cx="10" cy="7.2" r="2.4" fill="#FFFFFF" opacity="0.75" />
                    </svg>
                    <div className="sk-gal-pic">
                      <img src="/media/e87881a86fcaf17758b80d59b9577a8c.jpg" alt="" draggable="false" />
                      <img src={g.src} alt={g.alt} draggable="false" />
                    </div>
                    <figcaption className="sk-hand">{g.title}</figcaption>
                    {g.mine && (
                      <>
                        <button type="button" className="sk-gal-del sk-hand" aria-label={g.delLabel} onClick={g.del}>
                          Delete
                        </button>
                      </>
                    )}
                  </figure>
                </React.Fragment>
              ))}
              {(v.slots || []).map((s, s_i) => (
                <React.Fragment key={s_i}>
                  <figure className="sk-gal-slot" aria-hidden="true" style={{ transform: `rotate(${s.rot})` }} />
                </React.Fragment>
              ))}
            </div>
          </main>
          <img
            src="/media/6268ab0acadde14ef341f4ad1d8d8502.webp"
            alt=""
            aria-hidden="true"
            style={{ position: 'absolute', left: 'clamp(20px, 6vw, 110px)', bottom: '63px', height: '112px', width: 'auto' }}
          />
          <svg
            className="sk-ink"
            width="30"
            height="30"
            viewBox="-14 -14 28 28"
            aria-hidden="true"
            style={{ position: 'absolute', right: '12%', bottom: '150px' }}
          >
            <g transform="scale(0.310)">
              <path
                d="M-32 18 C -44 18, -44 2, -30 2 C -28 -11, -10 -14, -4 -4 C 3 -18, 25 -16, 26 0 C 40 -1, 42 18, 29 18 Z"
                fill="#FFFFFF"
                stroke="#141414"
                strokeWidth="7.11"
                strokeLinejoin="round"
              />
            </g>
          </svg>
          <svg
            className="sk-ink"
            viewBox="0 0 1440 40"
            preserveAspectRatio="none"
            aria-hidden="true"
            style={{ position: 'absolute', left: '0', right: '0', bottom: '44px', width: '100%', height: '40px' }}
          >
            <path d="M0 20 C 220 25, 520 14, 760 21 S 1180 16, 1440 20" fill="none" stroke="#141414" strokeWidth="3" />
            <path
              d="M700 20 l -6 -10 M706 20 l 0 -12 M712 20 l 6 -10 M1180 20 l -5 -9 M1185 20 l 0 -11 M1190 20 l 5 -9"
              stroke="#141414"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
          </svg>
        </div>
      </>
    );
  }
}

export default withPageStyle(Gallery, css, 'gallery');
