import React from 'react';
import { withPageStyle } from '../lib/pageStyle.jsx';
import css from '../styles/little.css?inline';
import { LITTLE_PROJECTS } from '../content/littleProjects.js';

// Ported from the "LittleProjects" design. Logic is kept as close to the design prototype as possible.
class LittleProjects extends React.Component {
  constructor(props) {
    super(props);
    this.state = {};
  }

  componentDidMount() {
    var self = this;
    var root = document.querySelector('.lp-root');
    if (root && 'IntersectionObserver' in window) {
      this.io = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (e) {
            if (e.isIntersecting) {
              e.target.classList.add('sc-in');
              self.io.unobserve(e.target);
            }
          });
        },
        { threshold: 0.08 },
      );
      root.querySelectorAll('.sc-rev').forEach(function (el) {
        self.io.observe(el);
      });
      if (!(this.state || {}).js) this.setState({ js: true });
    }
    this.onKey = function (e) {
      var st = self.state || {};
      if (st.modal != null) {
        if (e.key === 'Escape') {
          e.preventDefault();
          self.closeModal();
        }
        return;
      }
      var a = document.activeElement;
      if ((e.key === 'Enter' || e.key === ' ') && a && a.classList && a.classList.contains('lb-pol')) {
        e.preventDefault();
        self.openModal(parseInt(a.getAttribute('data-idx'), 10));
        return;
      }
      if (e.key === 'ArrowRight') self.turn(1);
      else if (e.key === 'ArrowLeft') self.turn(-1);
    };
    window.addEventListener('keydown', this.onKey);
  }
  openModal(idx) {
    var s = this.state || {};
    if (s.turning || isNaN(idx) || !this.projects()[idx]) return;
    var proj = this.projects()[idx];
    if (proj.slot) return;
    if (proj.link) {
      window.open(proj.link, '_blank', 'noopener');
      return;
    }
    this.lastFocus = document.activeElement;
    this.setState({ modal: idx });
  }
  closeModal() {
    if ((this.state || {}).modal == null) return;
    this.setState({ modal: null });
  }
  componentDidUpdate() {
    this.syncModal();
  }
  syncModal() {
    var box = document.querySelector('[data-lb="mv"]');
    if (!box) return;
    var m = (this.state || {}).modal;
    var key = m == null ? '' : String(m);
    if (box.getAttribute('data-k') === key) return;
    box.setAttribute('data-k', key);
    var v = box.querySelector('video');
    if (v) {
      try {
        v.pause();
      } catch (e) {}
    }
    box.innerHTML = '';
    if (m == null) {
      if (this.lastFocus && this.lastFocus.focus) {
        try {
          this.lastFocus.focus();
        } catch (e) {}
      }
      return;
    }
    var p = this.projects()[m];
    if (p.video) {
      var vid = document.createElement('video');
      vid.src = p.video;
      vid.controls = true;
      vid.playsInline = true;
      vid.autoplay = true;
      vid.loop = true;
      vid.muted = true;
      vid.setAttribute('aria-label', p.title + ' video');
      box.appendChild(vid);
      var pr = vid.play && vid.play();
      if (pr && pr.catch)
        pr.catch(function () {
          vid.muted = true;
          vid.play().catch(function () {});
        });
    } else if (p.img) {
      var im = document.createElement('img');
      im.src = p.img;
      im.alt = p.title;
      box.appendChild(im);
      var soon = document.createElement('span');
      soon.className = 'lb-soon';
      soon.textContent = 'Video coming soon';
      box.appendChild(soon);
    } else {
      var em = document.createElement('div');
      em.className = 'lb-empty';
      em.textContent = 'Video coming soon';
      box.appendChild(em);
    }
    var x = document.querySelector('[data-lb="x"]');
    if (x)
      setTimeout(function () {
        try {
          x.focus();
        } catch (e) {}
      }, 60);
  }
  componentWillUnmount() {
    if (this.io) this.io.disconnect();
    window.removeEventListener('keydown', this.onKey);
    clearTimeout(this.t1);
    clearTimeout(this.t2);
  }
  projects() {
    // Content lives in src/content/littleProjects.js
    return LITTLE_PROJECTS;
  }
  turn(dir) {
    var self = this;
    var s = this.state || {};
    var n = Math.ceil(this.projects().length / 4);
    var cur = s.spread || 0,
      nxt = cur + dir;
    if (s.turning || nxt < 0 || nxt >= n) return;
    var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce || window.innerWidth <= 900) {
      this.setState({ spread: nxt });
      return;
    }
    this.setState({ turning: dir > 0 ? 'next' : 'prev', to: nxt });
    clearTimeout(this.t1);
    this.t1 = setTimeout(function () {
      self.setState({ spread: nxt, turning: null, to: null });
    }, 860);
  }
  renderVals() {
    var self = this;
    var s = this.state || {};
    var list = this.projects();
    var n = Math.ceil(list.length / 4);
    var sp = Math.min(s.spread || 0, n - 1);
    var rots = ['-2.2deg', '1.6deg', '1.8deg', '-1.4deg'];
    var pick = function (spi, k) {
      var idx = spi * 4 + k,
        p = list[idx];
      if (!p) return null;
      return {
        cls: 'lb-item' + (k % 2 ? ' flip' : '') + (p.slot ? ' is-slot' : ''),
        rot: rots[k],
        cap: p.date,
        title: p.title,
        date: p.date,
        pill1: p.pill1,
        pill2: p.pill2,
        pill2Cls: 'sk-chip' + (p.pill2 ? '' : ' is-empty'),
        pill3: p.pill3 || '',
        pill3Cls: 'sk-chip' + (p.pill3 ? '' : ' is-empty'),
        idx: String(idx),
        open: self.opener(idx),
        playLabel: (p.link ? 'Visit website (opens in a new tab): ' : 'Play video: ') + p.title,
        body: p.body,
        idea: p.idea,
        bg: p.img ? 'url(' + p.img + ')' : 'none',
      };
    };
    var two = function (spi, a) {
      return [pick(spi, a), pick(spi, a + 1)].filter(Boolean);
    };
    var to = s.to == null ? sp : s.to;
    var L = sp,
      R = sp,
      front = [],
      back = [],
      fF = '',
      fB = '';
    var fcF = 'lb-page lb-page-r lb-face front',
      fcB = 'lb-page lb-page-l lb-face back';
    if (s.turning === 'next') {
      R = to;
      front = two(sp, 2);
      back = two(to, 0);
      fF = String(sp * 2 + 2);
      fB = String(to * 2 + 1);
    } else if (s.turning === 'prev') {
      L = to;
      front = two(sp, 0);
      back = two(to, 2);
      fF = String(sp * 2 + 1);
      fB = String(to * 2 + 2);
      fcF = 'lb-page lb-page-l lb-face front';
      fcB = 'lb-page lb-page-r lb-face back';
    }
    if (!this.closeFn) {
      this.closeFn = function () {
        self.closeModal();
      };
      this.openers = {};
      this.opener = function (i) {
        if (!self.openers[i])
          self.openers[i] = function () {
            self.openModal(i);
          };
        return self.openers[i];
      };
    }
    if (!this.prevPage) {
      this.prevPage = function () {
        self.turn(-1);
      };
      this.nextPage = function () {
        self.turn(1);
      };
    }
    return {
      rootClass: 'sc-root lp-root' + (s.js ? ' sc-js' : ''),
      modalCls: 'lb-modal' + (s.modal != null ? ' is-open' : ''),
      modalLabel: s.modal != null && list[s.modal] ? list[s.modal].title + ' video' : 'Project video',
      modalTitle: s.modal != null && list[s.modal] ? list[s.modal].title : '',
      closeModal: this.closeFn,
      leftItems: two(L, 0),
      rightItems: two(R, 2),
      leafFront: front,
      leafBack: back,
      faceFrontCls: fcF,
      faceBackCls: fcB,
      folioFront: fF,
      folioBack: fB,
      contentCls: 'lb-content',
      turnCls: 'lb-turn' + (s.turning ? ' ' + s.turning : ''),
      folioL: String(L * 2 + 1),
      folioR: String(R * 2 + 2),
      spreadLabel: 'Page ' + (sp + 1) + ' of ' + n,
      prevPage: this.prevPage,
      nextPage: this.nextPage,
      prevCls: 'sk-btn sk-box sk-hand lb-btn' + (sp <= 0 ? ' is-off' : ''),
      nextCls: 'sk-btn sk-box sk-box-alt sk-hand lb-btn' + (sp >= n - 1 ? ' is-off' : ''),
    };
  }

  render() {
    const v = this.renderVals();
    return (
      <>
        <div className={v.rootClass}>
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
            <nav className="sk-hand" style={{ display: 'flex', alignItems: 'center', gap: '22px', fontWeight: '600', fontSize: '16px' }}>
              <a href="/#work" className="sk-navlink">
                ← All work
              </a>
              <span className="sc-head-nav" style={{ display: 'flex', gap: '22px' }}>
                <a href="/#person" className="sk-navlink">
                  The person
                </a>
                <a href="/#contact" className="sk-navlink">
                  Contact
                </a>
              </span>
            </nav>
          </header>
          <main className="lb-wrap">
            <div className="lb-stage">
              <div className="lb-book">
                <div className="lb-spread">
                  <section className="lb-page lb-page-l" aria-label="Left page">
                    <div
                      className={v.contentCls}
                      style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-around', gap: '34px', height: '100%' }}
                    >
                      {(v.leftItems || []).map((p, p_i) => (
                        <React.Fragment key={p_i}>
                          <div className={p.cls}>
                            <figure
                              className="lb-pol"
                              tabIndex="0"
                              role="button"
                              aria-label={p.playLabel}
                              data-idx={p.idx}
                              onClick={p.open}
                              style={{ margin: '0', transform: `rotate(${p.rot})` }}
                            >
                              <i className="sc-tape" />
                              <div className="lb-pic">
                                <div className="sc-idea">
                                  <b>Image or video</b>
                                  <p>{p.idea}</p>
                                </div>
                                <i className="lb-photo" style={{ backgroundImage: p.bg }} />
                              </div>
                              <figcaption className="lb-cap">{p.cap}</figcaption>
                            </figure>
                            <div className="lb-note">
                              <h2 className="lb-title">{p.title}</h2>
                              <div className="lb-pills">
                                <span className="sk-chip">{p.pill1}</span>
                                <span className={p.pill2Cls}>{p.pill2}</span>
                                <span className={p.pill3Cls}>{p.pill3}</span>
                              </div>
                              <p className="lb-body">{p.body}</p>
                            </div>
                          </div>
                        </React.Fragment>
                      ))}
                    </div>
                    <span className="lb-folio">{v.folioL}</span>
                  </section>
                  <section className="lb-page lb-page-r" aria-label="Right page">
                    <div
                      className={v.contentCls}
                      style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-around', gap: '34px', height: '100%' }}
                    >
                      {(v.rightItems || []).map((p, p_i) => (
                        <React.Fragment key={p_i}>
                          <div className={p.cls}>
                            <figure
                              className="lb-pol"
                              tabIndex="0"
                              role="button"
                              aria-label={p.playLabel}
                              data-idx={p.idx}
                              onClick={p.open}
                              style={{ margin: '0', transform: `rotate(${p.rot})` }}
                            >
                              <i className="sc-tape" />
                              <div className="lb-pic">
                                <div className="sc-idea">
                                  <b>Image or video</b>
                                  <p>{p.idea}</p>
                                </div>
                                <i className="lb-photo" style={{ backgroundImage: p.bg }} />
                              </div>
                              <figcaption className="lb-cap">{p.cap}</figcaption>
                            </figure>
                            <div className="lb-note">
                              <h2 className="lb-title">{p.title}</h2>
                              <div className="lb-pills">
                                <span className="sk-chip">{p.pill1}</span>
                                <span className={p.pill2Cls}>{p.pill2}</span>
                                <span className={p.pill3Cls}>{p.pill3}</span>
                              </div>
                              <p className="lb-body">{p.body}</p>
                            </div>
                          </div>
                        </React.Fragment>
                      ))}
                    </div>
                    <span className="lb-folio">{v.folioR}</span>
                  </section>
                  <div className={v.turnCls} aria-hidden="true">
                    <section className={v.faceFrontCls}>
                      <div
                        className="lb-content"
                        style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-around', gap: '34px', height: '100%' }}
                      >
                        {(v.leafFront || []).map((p, p_i) => (
                          <React.Fragment key={p_i}>
                            <div className={p.cls}>
                              <figure
                                className="lb-pol"
                                tabIndex="0"
                                role="button"
                                aria-label={p.playLabel}
                                data-idx={p.idx}
                                onClick={p.open}
                                style={{ margin: '0', transform: `rotate(${p.rot})` }}
                              >
                                <i className="sc-tape" />
                                <div className="lb-pic">
                                  <div className="sc-idea">
                                    <b>Image or video</b>
                                    <p>{p.idea}</p>
                                  </div>
                                  <i className="lb-photo" style={{ backgroundImage: p.bg }} />
                                </div>
                                <figcaption className="lb-cap">{p.cap}</figcaption>
                              </figure>
                              <div className="lb-note">
                                <h2 className="lb-title">{p.title}</h2>
                                <div className="lb-pills">
                                  <span className="sk-chip">{p.pill1}</span>
                                  <span className={p.pill2Cls}>{p.pill2}</span>
                                  <span className={p.pill3Cls}>{p.pill3}</span>
                                </div>
                                <p className="lb-body">{p.body}</p>
                              </div>
                            </div>
                          </React.Fragment>
                        ))}
                      </div>
                      <span className="lb-folio">{v.folioFront}</span>
                    </section>
                    <section className={v.faceBackCls}>
                      <div
                        className="lb-content"
                        style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-around', gap: '34px', height: '100%' }}
                      >
                        {(v.leafBack || []).map((p, p_i) => (
                          <React.Fragment key={p_i}>
                            <div className={p.cls}>
                              <figure
                                className="lb-pol"
                                tabIndex="0"
                                role="button"
                                aria-label={p.playLabel}
                                data-idx={p.idx}
                                onClick={p.open}
                                style={{ margin: '0', transform: `rotate(${p.rot})` }}
                              >
                                <i className="sc-tape" />
                                <div className="lb-pic">
                                  <div className="sc-idea">
                                    <b>Image or video</b>
                                    <p>{p.idea}</p>
                                  </div>
                                  <i className="lb-photo" style={{ backgroundImage: p.bg }} />
                                </div>
                                <figcaption className="lb-cap">{p.cap}</figcaption>
                              </figure>
                              <div className="lb-note">
                                <h2 className="lb-title">{p.title}</h2>
                                <div className="lb-pills">
                                  <span className="sk-chip">{p.pill1}</span>
                                  <span className={p.pill2Cls}>{p.pill2}</span>
                                  <span className={p.pill3Cls}>{p.pill3}</span>
                                </div>
                                <p className="lb-body">{p.body}</p>
                              </div>
                            </div>
                          </React.Fragment>
                        ))}
                      </div>
                      <span className="lb-folio">{v.folioBack}</span>
                    </section>
                  </div>
                </div>
              </div>
              <div className="lb-bar">
                <button type="button" className={v.prevCls} onClick={v.prevPage} aria-label="Previous page">
                  <svg className="sk-ink" width="26" height="18" viewBox="0 0 26 20" aria-hidden="true">
                    <path d="M23 10 C 17 9, 11 11, 4 10" fill="none" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" />
                    <path
                      d="M10 3 L 3 10 L 10 17"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="3.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </button>
                <button type="button" className={v.nextCls} onClick={v.nextPage} aria-label="Next page">
                  <svg className="sk-ink" width="26" height="18" viewBox="0 0 26 20" aria-hidden="true">
                    <path d="M3 10 C 9 11, 15 9, 22 10" fill="none" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" />
                    <path
                      d="M16 3 L 23 10 L 16 17"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="3.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </button>
              </div>
            </div>
          </main>
          <div className={v.modalCls} role="dialog" aria-modal="true" aria-label={v.modalLabel}>
            <div className="lb-modal-back" onClick={v.closeModal} />
            <div className="lb-modal-box">
              <div className="lb-mv" data-lb="mv" />
              <span className="sk-hand lb-mcap">{v.modalTitle}</span>
              <button type="button" className="lb-x" data-lb="x" onClick={v.closeModal} aria-label="Close video">
                <svg className="sk-ink" width="26" height="26" viewBox="0 0 26 26" aria-hidden="true">
                  <path d="M5 5.5 C 9 9.5, 15 15.5, 21 21" fill="none" stroke="#141414" strokeWidth="3.4" strokeLinecap="round" />
                  <path d="M20.5 4.5 C 16 9.5, 10.5 15, 5.5 21" fill="none" stroke="#141414" strokeWidth="3.4" strokeLinecap="round" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </>
    );
  }
}

export default withPageStyle(LittleProjects, css, 'little');
