import React from 'react';
import { withPageStyle } from '../lib/pageStyle.jsx';
import css from '../styles/home.css?inline';
import { WorkCard, BookCard } from '../components/WorkCard.jsx';
import { CASE_STUDIES } from '../content/caseStudies/index.js';
import { attachPinGates } from '../lib/pinGate.js';
import { saveDrawing, flushPending } from '../lib/galleryApi.js';

const isSmallScreen = () => window.matchMedia && window.matchMedia('(max-width: 760px)').matches;

// Ported from the "Home" design. Logic is kept as close to the design prototype as possible.
class Home extends React.Component {
  constructor(props) {
    super(props);
    this.state = {};
  }

  componentDidMount() {
    var self = this;
    this.lastLeft = 0;
    this.stopTimer = 0;
    this.onWheel = function (e) {
      var root = self.root;
      if (!root || window.matchMedia('(max-width: 760px)').matches) return;
      if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
        root.style.scrollBehavior = 'auto';
        root.scrollLeft += e.deltaY;
        e.preventDefault();
        clearTimeout(self.sbTimer);
        self.sbTimer = setTimeout(function () {
          root.style.scrollBehavior = '';
        }, 120);
      }
    };
    this.onScroll = function () {
      self.measure();
    };
    this.goTo = function (id, smooth) {
      var root = self.root;
      if (!root || !id) return false;
      var el = root.querySelector('#' + id);
      if (!el) return false;
      if (window.matchMedia('(max-width: 760px)').matches || root.scrollWidth <= root.clientWidth + 2) {
        el.scrollIntoView({ behavior: smooth ? 'smooth' : 'auto', block: 'start' });
      } else {
        root.style.scrollBehavior = '';
        var x = root.scrollLeft + el.getBoundingClientRect().left - root.getBoundingClientRect().left;
        root.scrollTo({ left: Math.max(0, x), behavior: smooth ? 'smooth' : 'auto' });
      }
      return true;
    };
    this.onNavClick = function (e) {
      var a = e.target && e.target.closest ? e.target.closest('a[href]') : null;
      if (!a) return;
      var href = a.getAttribute('href') || '';
      var m = href.match(/^(?:Sketchbook\.dc\.html)?#([\w-]+)$/);
      if (!m) return;
      if (self.goTo(m[1], true)) {
        e.preventDefault();
        e.stopPropagation();
      }
    };
    this.attach();
    var hash = (window.location.hash || '').replace('#', '');
    if (hash)
      setTimeout(function () {
        self.goTo(hash, false);
      }, 250);
    this.measure();
    this.initStickers();
    this.initDraw();
    this.setupPin();
    this.setupBook();
    flushPending(); // finish sharing any drawing that didn't upload last time
  }
  initDraw() {
    var self = this;
    if (!this.drawReady) {
      this.drawReady = true;
      this.ink = '#141414';
      this.strokes = 0;
      var saved = [];
      try {
        saved = JSON.parse(window.localStorage.getItem('sk-gallery-mine') || '[]') || [];
      } catch (e) {
        saved = [];
      }
      this.mine = Array.isArray(saved) ? saved : [];
      this.onDrawMove = function (e) {
        var d = self.pen;
        if (!d || e.pointerId !== d.pid) return;
        var c = self.canvas;
        if (!c) return;
        var pt = self.canvasPoint(e);
        var ctx = c.getContext('2d');
        ctx.strokeStyle = self.ink;
        ctx.lineWidth = Math.max(3, c.width / 110);
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        ctx.beginPath();
        ctx.moveTo(d.x, d.y);
        ctx.lineTo(pt.x, pt.y);
        ctx.stroke();
        d.x = pt.x;
        d.y = pt.y;
      };
      this.onDrawUp = function (e) {
        if (!self.pen || e.pointerId !== self.pen.pid) return;
        self.pen = null;
        if ((self.state || {}).inking) self.setState({ inking: false });
      };
      window.addEventListener('pointermove', this.onDrawMove);
      window.addEventListener('pointerup', this.onDrawUp);
      window.addEventListener('pointercancel', this.onDrawUp);
      this.onResize = function () {
        self.sizeCanvas();
      };
      window.addEventListener('resize', this.onResize);
      if (this.mine.length) this.setState({ galleryN: this.mine.length });
    }
    this.bindCanvas();
  }
  canvasPoint(e) {
    var c = this.canvas;
    var r = c.getBoundingClientRect();
    var ang = (-1.5 * Math.PI) / 180;
    var cx = r.left + r.width / 2,
      cy = r.top + r.height / 2;
    var dx = e.clientX - cx,
      dy = e.clientY - cy;
    var rx = dx * Math.cos(-ang) - dy * Math.sin(-ang);
    var ry = dx * Math.sin(-ang) + dy * Math.cos(-ang);
    var w = c.offsetWidth || r.width,
      h = c.offsetHeight || r.height;
    var k = r.width / (w * (Math.abs(Math.cos(ang)) + Math.abs(Math.sin(ang))) || 1);
    return { x: (rx / k + w / 2) * (c.width / w), y: (ry / k + h / 2) * (c.height / h) };
  }
  sizeCanvas() {
    var c = this.canvas;
    if (!c) return;
    var w = c.offsetWidth,
      h = c.offsetHeight;
    if (!w || !h) return;
    var scale = Math.min(2, window.devicePixelRatio || 1);
    var W = Math.round(w * scale),
      H = Math.round(h * scale);
    if (c.width === W && c.height === H) return;
    var keep = null;
    if (c.width && c.height && this.strokes) {
      try {
        keep = c.toDataURL();
      } catch (e) {
        keep = null;
      }
    }
    c.width = W;
    c.height = H;
    if (keep) {
      var im = new Image();
      im.onload = function () {
        c.getContext('2d').drawImage(im, 0, 0, W, H);
      };
      im.src = keep;
    }
  }
  bindCanvas() {
    var self = this;
    var c = this.canvas;
    if (!c || c._skBound) return;
    c._skBound = true;
    this.sizeCanvas();
    c.addEventListener('pointerdown', function (e) {
      if (e.button !== undefined && e.button !== 0) return;
      e.preventDefault();
      self.sizeCanvas();
      try {
        c.setPointerCapture(e.pointerId);
      } catch (err) {}
      var pt = self.canvasPoint(e);
      try {
        self.history = self.history || [];
        self.history.push(c.getContext('2d').getImageData(0, 0, c.width, c.height));
        if (self.history.length > 25) self.history.shift();
      } catch (err) {}
      self.pen = { pid: e.pointerId, x: pt.x, y: pt.y };
      var ctx = c.getContext('2d');
      ctx.fillStyle = self.ink;
      ctx.beginPath();
      ctx.arc(pt.x, pt.y, Math.max(1.5, c.width / 220), 0, Math.PI * 2);
      ctx.fill();
      self.strokes++;
      var s = self.state || {};
      if (!s.hasInk || !s.inking) self.setState({ hasInk: true, inking: true });
    });
  }
  saveMine() {
    try {
      window.localStorage.setItem('sk-gallery-mine', JSON.stringify(this.mine));
    } catch (e) {}
  }
  initStickers() {
    var self = this;
    if (!this.stk) {
      this.slotPos = [
        [13, 24],
        [87, 24],
        [13, 78],
        [87, 78],
      ];
      this.pilePos = [
        [41, 40, -9],
        [59, 38, 8],
        [42, 66, 5],
        [58, 64, -6],
      ];
      this.stk = [0, 1, 2, 3].map(function () {
        return { placed: false, dx: 0, dy: 0 };
      });
      this.onStkMove = function (e) {
        var d = self.drag;
        if (!d || e.pointerId !== d.pid) return;
        if (e.pointerType === 'mouse' && e.buttons === 0) {
          self.onStkUp({ pointerId: d.pid });
          return;
        }
        var st = self.stk[d.i];
        st.dx = e.clientX - d.sx;
        st.dy = e.clientY - d.sy;
        self.applyStickers();
        self.hotCheck(d.i);
      };
      this.onStkUp = function (e) {
        var d = self.drag;
        if (!d || e.pointerId !== d.pid) return;
        self.drag = null;
        var i = d.i,
          st = self.stk[i];
        var near = self.nearSlot(i);
        if (near) st.placed = true;
        st.lift = false;
        st.dx = 0;
        st.dy = 0;
        self.applyStickers();
        var placed = self.stk.filter(function (x) {
          return x.placed;
        }).length;
        var done = placed === 4 && near;
        self.setState({
          holding: null,
          linger: i,
          bubbleOut: false,
          placed: placed,
          justPlaced: near ? i : null,
          cheerKey: done ? Date.now() : (self.state || {}).cheerKey,
        });
        clearTimeout(self.lingerT);
        clearTimeout(self.fadeT);
        self.lingerT = setTimeout(function () {
          self.setState({ bubbleOut: true });
          self.fadeT = setTimeout(function () {
            self.setState({ linger: null, bubbleOut: false });
          }, 320);
        }, 1000);
        if (done)
          setTimeout(function () {
            self.confetti();
          }, 380);
      };
      this.resetStickers = function () {
        self.stk.forEach(function (x) {
          x.placed = false;
          x.lift = false;
          x.dx = 0;
          x.dy = 0;
        });
        self.applyStickers();
        clearTimeout(self.lingerT);
        clearTimeout(self.fadeT);
        self.setState({ holding: null, linger: null, bubbleOut: false, placed: 0, justPlaced: null, cheerKey: null });
      };
      window.addEventListener('pointermove', this.onStkMove);
      window.addEventListener('pointerup', this.onStkUp);
      window.addEventListener('pointercancel', this.onStkUp);
      this.onStkAbort = function () {
        if (self.drag) self.onStkUp({ pointerId: self.drag.pid });
      };
      window.addEventListener('blur', this.onStkAbort);
      document.addEventListener('visibilitychange', this.onStkAbort);
    }
    this.bindStickers();
    this.applyStickers();
  }
  confetti() {
    var root = this.root;
    if (!root || (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches)) return;
    var stage = root.querySelector('[data-sk="stage"]');
    if (!stage) return;
    var r = stage.getBoundingClientRect();
    var cx = r.left + r.width / 2,
      cy = r.top + r.height * 0.52;
    var cols = ['#E5F0FF', '#FFF6D6', '#FFE4DE', '#E7F2E2', '#EFE7FB'];
    var spread = Math.min(r.width, r.height) * 0.75;
    for (var k = 0; k < 46; k++) {
      var p = document.createElement('i');
      p.className = 'sk-confetti';
      var a = Math.random() * Math.PI * 2;
      var d = spread * (0.45 + Math.random() * 0.6);
      var w = 7 + Math.random() * 9,
        h = Math.random() < 0.35 ? w : w * (0.45 + Math.random() * 0.4);
      p.style.left = cx + 'px';
      p.style.top = cy + 'px';
      p.style.width = w + 'px';
      p.style.height = h + 'px';
      p.style.background = cols[k % cols.length];
      p.style.borderRadius = Math.random() < 0.4 ? '50%' : Math.random() < 0.5 ? '2px' : '40% 10% 40% 10%';
      p.style.setProperty('--x', (Math.cos(a) * d).toFixed(1) + 'px');
      p.style.setProperty('--y', (Math.sin(a) * d * 0.8 + 40 + Math.random() * 60).toFixed(1) + 'px');
      p.style.setProperty('--r', ((Math.random() * 2 - 1) * 540).toFixed(0) + 'deg');
      p.style.setProperty('--t', (1.2 + Math.random() * 0.8).toFixed(2) + 's');
      p.style.animationDelay = (Math.random() * 0.15).toFixed(2) + 's';
      document.body.appendChild(p);
      (function (el) {
        setTimeout(function () {
          if (el.parentNode) el.parentNode.removeChild(el);
        }, 2400);
      })(p);
    }
  }
  bindStickers() {
    var self = this;
    var root = this.root;
    if (!root) return;
    root.querySelectorAll('[data-stk]').forEach(function (el) {
      if (el._skBound) return;
      el._skBound = true;
      el.addEventListener('click', function () {
        if (isSmallScreen()) self.onStkTap(+el.getAttribute('data-stk'));
      });
      el.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); self.onStkTap(+el.getAttribute('data-stk')); }
      });
      el.addEventListener('lostpointercapture', function (e) {
        if (self.drag && self.drag.pid === e.pointerId) self.onStkUp(e);
      });
      el.addEventListener('pointerdown', function (e) {
        var i = +el.getAttribute('data-stk');
        if (e.button !== undefined && e.button !== 0) return;
        if (isSmallScreen()) return; // phones: tap to place (see onStkTap)
        if (self.drag) self.onStkUp({ pointerId: self.drag.pid });
        var wasPlaced = self.stk[i].placed;
        self.stk[i].placed = false;
        self.stk[i].lift = wasPlaced;
        e.preventDefault();
        try {
          el.setPointerCapture(e.pointerId);
        } catch (err) {}
        self.drag = { i: i, pid: e.pointerId, sx: e.clientX, sy: e.clientY };
        self.applyStickers();
        clearTimeout(self.lingerT);
        clearTimeout(self.fadeT);
        var placedNow = self.stk.filter(function (x) {
          return x.placed;
        }).length;
        self.setState({
          holding: i,
          justPlaced: null,
          linger: null,
          bubbleOut: false,
          placed: placedNow,
          cheerKey: wasPlaced ? null : (self.state || {}).cheerKey,
        });
      });
    });
  }
  // Phones get a simpler sticker game: tap a sticker and it hops into its
  // spot, and the note under the stage tells you about it.
  onStkTap(i) {
    var self = this;
    var st = this.stk && this.stk[i];
    if (!st) return;
    var wasPlaced = st.placed;
    st.placed = true;
    st.lift = false;
    this.applyStickers();
    var placed = this.stk.filter(function (x) { return x.placed; }).length;
    var done = placed === 4 && !wasPlaced;
    this.setState({ holding: null, linger: i, bubbleOut: false, placed: placed, justPlaced: wasPlaced ? null : i, cheerKey: done ? Date.now() : (this.state || {}).cheerKey });
    if (done) setTimeout(function () { self.confetti(); }, 380);
  }
  nearSlot(i) {
    var root = this.root;
    if (!root) return false;
    var el = root.querySelector('[data-stk="' + i + '"]');
    var sl = root.querySelector('[data-slot="' + i + '"]');
    if (!el || !sl) return false;
    var a = el.getBoundingClientRect(),
      b = sl.getBoundingClientRect();
    var dx = a.left + a.width / 2 - (b.left + b.width / 2);
    var dy = a.top + a.height / 2 - (b.top + b.height / 2);
    return Math.sqrt(dx * dx + dy * dy) < b.width * 0.6;
  }
  hotCheck(i) {
    var root = this.root;
    if (!root) return;
    var sl = root.querySelector('[data-slot="' + i + '"]');
    if (sl) sl.classList.toggle('is-hot', this.nearSlot(i));
  }
  applyStickers() {
    var root = this.root;
    if (!root || !this.stk) return;
    var self = this;
    this.stk.forEach(function (st, i) {
      var el = root.querySelector('[data-stk="' + i + '"]');
      var sl = root.querySelector('[data-slot="' + i + '"]');
      if (!el) return;
      var p = st.placed || st.lift ? self.slotPos[i] : self.pilePos[i];
      var r = st.placed || st.lift ? 0 : self.pilePos[i][2];
      var dragging = self.drag && self.drag.i === i;
      el.style.left = p[0] + '%';
      el.style.top = p[1] + '%';
      el.style.transform =
        'translate(-50%,-50%) translate(' +
        st.dx +
        'px,' +
        st.dy +
        'px) rotate(' +
        (dragging ? r * 0.3 : r) +
        'deg) scale(' +
        (dragging ? 1.08 : 1) +
        ')';
      el.classList.toggle('is-drag', !!dragging);
      el.classList.toggle('is-placed', st.placed);
      if (sl) {
        sl.style.left = self.slotPos[i][0] + '%';
        sl.style.top = self.slotPos[i][1] + '%';
        sl.classList.toggle('is-filled', st.placed);
        if (!dragging) sl.classList.remove('is-hot');
      }
    });
  }
  attach() {
    if (this.attached === this.root || !this.root) return;
    if (this.attached) {
      this.attached.removeEventListener('wheel', this.onWheel);
      this.attached.removeEventListener('scroll', this.onScroll);
      this.attached.removeEventListener('click', this.onNavClick, true);
    }
    this.root.addEventListener('wheel', this.onWheel, { passive: false });
    this.root.addEventListener('click', this.onNavClick, true);
    this.root.addEventListener('scroll', this.onScroll, { passive: true });
    this.attached = this.root;
  }
  componentDidUpdate() {
    this.attach();
    this.placeProgress();
    this.placeExp();
    this.placeFlight();
    this.bindCanvas();
    this.sizeCanvas();
    this.bindStickers();
    this.applyStickers();
    this.setupPin();
    this.setupBook();
  }
  setupBook() {
    var root = this.root;
    var bs = root && root.querySelector('.sk-book');
    if (bs && bs.querySelector('.bk-sprite') && !bs._bkArm) {
      bs._bkArm = true;
      bs.addEventListener('mouseenter', function () {
        bs.classList.add('bk-armed');
      });
      bs.addEventListener(
        'touchstart',
        function () {
          bs.classList.add('bk-armed');
        },
        { passive: true },
      );
    }
    if (!root || this.bookOn) return;
    var bk = root.querySelector('.sk-book');
    var v = bk && bk.querySelector('video[data-book]');
    if (!v) return;
    this.bookOn = true;
    v.muted = true;
    v.loop = false;
    var raf = 0,
      open = false;
    function stop() {
      if (raf) cancelAnimationFrame(raf);
      raf = 0;
    }
    function fwd() {
      stop();
      open = true;
      var p = v.play();
      if (p && p.catch) p.catch(function () {});
    }
    function back() {
      stop();
      open = false;
      v.pause();
      var last = performance.now();
      raf = requestAnimationFrame(function step(t) {
        var dt = Math.max(0, (t - last) / 1000);
        last = t;
        var nt = Math.max(0, v.currentTime - dt);
        try {
          v.currentTime = nt;
        } catch (x) {}
        raf = nt > 0 ? requestAnimationFrame(step) : 0;
      });
    }
    bk.addEventListener('mouseenter', fwd);
    bk.addEventListener('mouseleave', back);
    bk.addEventListener('click', function (e) {
      if (e.pointerType === 'mouse' || (window.matchMedia && window.matchMedia('(hover: hover)').matches)) return;
      open ? back() : fwd();
    });
  }
  setupPin() {
    // Locked case study cards (data-pin) ask for a PIN first. See src/lib/pinGate.js
    if (this.unpin || !this.root) return;
    this.unpin = attachPinGates(this.root);
  }
  componentWillUnmount() {
    if (this.unpin) this.unpin();
    this.unpin = null;
    if (this.attached) {
      this.attached.removeEventListener('wheel', this.onWheel);
      this.attached.removeEventListener('scroll', this.onScroll);
      this.attached.removeEventListener('click', this.onNavClick, true);
    }
    clearTimeout(this.stopTimer);
    clearTimeout(this.sbTimer);
    if (this.onDrawMove) {
      window.removeEventListener('pointermove', this.onDrawMove);
      window.removeEventListener('pointerup', this.onDrawUp);
      window.removeEventListener('pointercancel', this.onDrawUp);
      window.removeEventListener('resize', this.onResize);
    }
    if (this.onStkMove) {
      window.removeEventListener('pointermove', this.onStkMove);
      window.removeEventListener('pointerup', this.onStkUp);
      window.removeEventListener('pointercancel', this.onStkUp);
      window.removeEventListener('blur', this.onStkAbort);
      document.removeEventListener('visibilitychange', this.onStkAbort);
    }
  }
  placeFlight() {
    var root = this.root;
    if (!root) return;
    var svg = root.querySelector('.sk-flight');
    if (!svg) return;
    var reveal = svg.querySelector('.sk-flight-reveal');
    var p = 1;
    var still =
      window.matchMedia &&
      (window.matchMedia('(prefers-reduced-motion: reduce)').matches || window.matchMedia('(max-width: 760px)').matches);
    if (!still) {
      var cw = root.clientWidth;
      var max = root.scrollWidth - cw;
      var x = svg.getBoundingClientRect().left - root.getBoundingClientRect().left;
      var xRest = x - (max - root.scrollLeft);
      var startAt = cw * 0.92;
      p = (startAt - x) / Math.max(1, startAt - xRest);
      p = Math.max(0, Math.min(1, p));
    }
    if (reveal) reveal.style.strokeDashoffset = (1 - p).toFixed(4);
    var arrived = p >= 0.985;
    if (arrived !== svg.classList.contains('is-arrived')) svg.classList.toggle('is-arrived', arrived);
  }
  placeExp() {
    var root = this.root;
    if (!root) return;
    var grid = root.querySelector('.sk-exp-grid');
    var panel = root.querySelector('#experience');
    if (!grid || !panel) return;
    var reveal = grid.querySelector('.sk-exp-reveal');
    var line = grid.querySelector('.sk-exp-line');
    var dots = grid.querySelectorAll('.sk-exp-dot');
    var p = 1;
    var still =
      window.matchMedia &&
      (window.matchMedia('(prefers-reduced-motion: reduce)').matches || window.matchMedia('(max-width: 760px)').matches);
    if (!still) {
      var cw = root.clientWidth;
      var g = grid.getBoundingClientRect().left - panel.getBoundingClientRect().left;
      var gridLeft = panel.offsetLeft - root.scrollLeft + g;
      var startAt = cw * 0.85;
      var span = Math.max(1, startAt - g);
      p = ((startAt - gridLeft) / span) * 1.15;
      p = Math.max(0, Math.min(1, p));
    }
    if (reveal) reveal.setAttribute('stroke-dashoffset', (1 - p).toFixed(4));
    var gl = grid.getBoundingClientRect().left;
    var last = dots.length ? dots[dots.length - 1] : null;
    if (line && last) {
      var lr = last.getBoundingClientRect();
      var endX = (lr.left + lr.right) / 2 - (last.offsetWidth || 26) / 2 - gl;
      if (endX > 40) {
        var want = Math.round((endX * 1040) / 1030) + 'px';
        if (line.style.width !== want) line.style.width = want;
      }
    }
    var lw = line ? line.getBoundingClientRect().width : 736;
    for (var i = 0; i < dots.length; i++) {
      var r = dots[i].getBoundingClientRect();
      var at = Math.min(0.98, Math.max(0, ((r.left + r.right) / 2 - gl) / (lw || 1)));
      var on = still || p >= at;
      if (on !== dots[i].classList.contains('is-pop')) dots[i].classList.toggle('is-pop', on);
    }
  }
  placeProgress() {
    var root = this.root;
    if (!root) return;
    var bar = root.querySelector('[data-sk="progress"]');
    if (bar) bar.style.width = ((this.progress || 0) * 100).toFixed(1) + '%';
  }
  measure() {
    var self = this;
    var root = this.root;
    if (!root) return;
    var left = root.scrollLeft;
    var max = root.scrollWidth - root.clientWidth;
    this.progress = max > 0 ? left / max : 0;
    this.placeProgress();
    this.placeExp();
    this.placeFlight();
    var panels = root.querySelectorAll('[data-panel]');
    var active = 0;
    var line = left + root.clientWidth * 0.45;
    for (var i = 0; i < panels.length; i++) {
      if (panels[i].offsetLeft <= line) active = i;
    }
    var delta = left - this.lastLeft;
    this.lastLeft = left;
    var s = this.state || {};
    var next = { active: active };
    if (Math.abs(delta) > 0.5) {
      next.walking = true;
      next.dir = delta < 0 ? -1 : 1;
      clearTimeout(this.stopTimer);
      this.stopTimer = setTimeout(function () {
        self.setState({ walking: false });
      }, 180);
    }
    if (s.active !== next.active || (next.walking && !s.walking) || (next.dir && next.dir !== s.dir)) this.setState(next);
  }
  renderVals() {
    var self = this;
    var s = this.state || {};
    var lines = [
      'Hi! I’m Jayden. Walk with me →',
      'Here’s my work. Pick one, look at all! 0-0',
      'Four years so far. Three chapters.',
      'What I bring to the metaphorical table.',
      'Grab a sticker and I’ll tell you about it.',
      'That’s the tour. Say hello!',
    ];
    var active = s.active || 0;
    if (active === 5 && !s.flown)
      setTimeout(function () {
        if (!(self.state || {}).flown) self.setState({ flown: true });
      }, 0);
    var about = [
      'You could say I dabble in doodling. My mom’s an artist, which sparked my passion for creativity.',
      'Call me a witch! But I like spiritual goodies: sage, crystals… I even have a diploma as a Crystal Reiki Master.',
      'Happily engaged, with my 4 kids.',
      'Some of my biggest achievements is getting (Cum Laude) in Design Techniques, and winning awards for art, acting, modelling… and being so cool.',
    ];
    var bubble = lines[active] || lines[0];
    if (active === 0) {
      if (s.naming) bubble = 'Ooh, a masterpiece! Give it a name.';
      else if (s.justSaved) bubble = 'Saved! It’s hanging in the Gallery now (top right).';
      else if (s.hasInk) bubble = 'Hey, that tickles! Hit save when you’re done.';
    }
    if (active === 4) {
      if (s.holding !== null && s.holding !== undefined) bubble = about[s.holding];
      else if (s.linger !== null && s.linger !== undefined) bubble = about[s.linger];
      else if (s.placed === 4) bubble = 'That’s me, all stuck together. Nice work!';
      else if (s.justPlaced !== null && s.justPlaced !== undefined) bubble = 'Perfect fit! ' + (4 - (s.placed || 0)) + ' to go.';
    }
    var stickerNote = 'Tap a sticker to find out more.';
    if (s.linger !== null && s.linger !== undefined) stickerNote = about[s.linger];
    if (s.placed === 4 && (s.linger === null || s.linger === undefined)) stickerNote = 'That’s me, all stuck together. Nice work!';
    var cls = 'guy';
    if (s.walking) cls += ' walking';
    else if (active === 0 || active === 5) cls += ' waving';
    if (!this.setRoot)
      this.setRoot = function (el) {
        self.root = el;
      };
    if (!this.onPeel)
      this.onPeel = function () {
        if (self.resetStickers) self.resetStickers();
      };
    if (!this.setCanvas) {
      this.setCanvas = function (el) {
        self.canvas = el;
      };
      this.clearInk = function () {
        var c = self.canvas;
        if (c) c.getContext('2d').clearRect(0, 0, c.width, c.height);
        self.strokes = 0;
        self.history = [];
        self.setState({ hasInk: false, justSaved: false });
      };
      this.undoInk = function () {
        var c = self.canvas;
        var h = self.history || [];
        if (!c || !h.length) return;
        var snap = h.pop();
        var ctx = c.getContext('2d');
        if (snap.width === c.width && snap.height === c.height) ctx.putImageData(snap, 0, 0);
        else ctx.clearRect(0, 0, c.width, c.height);
        self.strokes = Math.max(0, self.strokes - 1);
        if (!h.length || !self.strokes) {
          self.strokes = 0;
          self.history = [];
          ctx.clearRect(0, 0, c.width, c.height);
          self.setState({ hasInk: false });
        }
      };
      this.openSave = function () {
        var c = self.canvas;
        if (!c || !self.strokes) return;
        var src = '';
        try {
          src = c.toDataURL('image/png');
        } catch (e) {
          src = '';
        }
        self.pendingSrc = src;
        self.setState({ naming: true, titleDraft: '', previewSrc: src });
        setTimeout(function () {
          var i = document.getElementById('sk-name-input');
          if (i) i.focus();
        }, 60);
      };
      this.cancelSave = function () {
        self.setState({ naming: false });
      };
      this.onTitle = function (e) {
        self.setState({ titleDraft: (e && e.target ? e.target.value : '').slice(0, 40) });
      };
      this.confirmSave = function () {
        var st = self.state || {};
        var title = (st.titleDraft || '').trim() || 'Untitled doodle';
        var item = {
          id: 'd' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6),
          title: title,
          src: self.pendingSrc || '',
          at: Date.now(),
        };
        // Shared with everyone through /api/gallery (kept on this device until it uploads).
        if (item.src) saveDrawing(item);
        var c = self.canvas;
        if (c) c.getContext('2d').clearRect(0, 0, c.width, c.height);
        self.strokes = 0;
        self.history = [];
        self.setState({ naming: false, hasInk: false, justSaved: true, galleryN: (self.state.galleryN || 0) + 1 });
      };
      this.onTitleKey = function (e) {
        if (!e) return;
        if (e.key === 'Enter') {
          e.preventDefault();
          self.confirmSave();
        } else if (e.key === 'Escape') {
          e.preventDefault();
          self.cancelSave();
        }
      };
    }
    var palette = [
      ['Red', '#E2462B'],
      ['Orange', '#F28C28'],
      ['Yellow', '#FFD84D'],
      ['Green', '#2F9E57'],
      ['Blue', '#3B6FE0'],
      ['Purple', '#8A4FD8'],
      ['Black', '#141414'],
      ['White', '#FFFFFF'],
    ];
    var ink = s.ink || '#141414';
    var swatches = palette.map(function (p) {
      return {
        name: p[0],
        hex: p[1],
        cls: 'sk-sw' + (p[1] === ink ? ' is-on' : ''),
        pick: function () {
          self.ink = p[1];
          self.setState({ ink: p[1] });
        },
      };
    });
    var rots = ['-2deg', '1.5deg', '-1deg', '2deg', '-1.5deg', '1deg'];
    var gallery = (this.mine || []).map(function (g, k) {
      return {
        id: g.id,
        title: g.title,
        src: g.src,
        alt: 'Drawing: ' + g.title,
        rot: rots[k % rots.length],
        mine: true,
        delLabel: 'Delete your drawing ' + g.title,
        del: function () {
          self.mine = (self.mine || []).filter(function (x) {
            return x.id !== g.id;
          });
          self.saveMine();
          self.setState({ galleryN: self.mine.length });
        },
      };
    });
    return {
      setRoot: this.setRoot,
      bubble: bubble,
      stickerNote: stickerNote,
      flightClass: active === 5 || s.flown ? 'sk-fly' : '',
      setCanvas: this.setCanvas,
      clearInk: this.clearInk,
      undoInk: this.undoInk,
      openSave: this.openSave,
      cancelSave: this.cancelSave,
      confirmSave: this.confirmSave,
      onTitle: this.onTitle,
      onTitleKey: this.onTitleKey,
      titleDraft: s.titleDraft || '',
      previewSrc: s.previewSrc || '',
      naming: !!s.naming,
      swatches: swatches,
      gallery: gallery,
      galleryEmpty: gallery.length === 0,
      polarClass: (s.hasInk ? 'has-ink' : '') + (s.inking ? ' is-inking' : ''),
      resetStickers: this.onPeel,
      peelClass: (s.placed || 0) > 0 ? '' : 'is-off',
      cheerClass: s.cheerKey ? 'is-on' : '',
      petsClass: active === 4 && (s.holding === 2 || (s.holding == null && s.linger === 2)) ? 'is-on' : '',
      bubbleClass: s.bubbleOut ? 'is-out' : '',
      cheerSrc: '/media/27dce355bb2e8500dab1493b76859c0b.gif' + (s.cheerKey ? '#play' + s.cheerKey : ''),
      guyClass: cls,
      guyFlip: s.dir === -1 ? 'none' : 'scaleX(-1)',
    };
  }

  render() {
    const v = this.renderVals();
    return (
      <>
        <div className="sk-root" ref={v.setRoot}>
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
              padding: '0 40px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '20px',
              background: '#FBFAF6',
            }}
          >
            <a
              href="#hello"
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
              <a href="#work" className="sk-navlink">
                The work
              </a>
              <a href="#experience" className="sk-navlink sk-nav-x">
                Experience
              </a>
              <a href="#glance" className="sk-navlink sk-nav-x">
                Toolbox
              </a>
              <a href="#person" className="sk-navlink sk-nav-x">
                The person
              </a>
              <a href="/gallery" className="sk-navlink sk-nav-x">
                Gallery
              </a>
              <a href="#contact" className="sk-navlink">
                Contact
              </a>
            </nav>
            <div
              style={{
                position: 'absolute',
                left: '40px',
                right: '40px',
                bottom: '6px',
                height: '3px',
                borderRadius: '3px',
                background: 'rgba(20,20,20,0.08)',
              }}
            >
              <div data-sk="progress" style={{ width: '0%', height: '100%', borderRadius: '3px', background: '#141414' }} />
            </div>
          </header>
          <div className="sk-track">
            <section id="hello" data-panel="0" className="sk-panel">
              <div
                className="sk-hero"
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'auto minmax(0, 1fr)',
                  alignItems: 'center',
                  gap: 'clamp(32px, 5vw, 80px)',
                  maxWidth: '1180px',
                }}
              >
                <div className={`sk-polar-wrap ${v.polarClass}`} style={{ position: 'relative', zIndex: '3', justifySelf: 'end' }}>
                  <div
                    className="sk-box sk-polar"
                    style={{
                      position: 'relative',
                      width: 'min(300px, 34vh, 24vw)',
                      minWidth: '170px',
                      padding: '14px 14px 50px',
                      transform: 'rotate(-3deg)',
                      boxShadow: '6px 6px 0 #141414',
                    }}
                  >
                    <div style={{ position: 'relative' }}>
                      <img
                        src="/media/e87881a86fcaf17758b80d59b9577a8c.jpg"
                        alt="Photo of Jayden"
                        draggable="false"
                        style={{
                          display: 'block',
                          width: '100%',
                          aspectRatio: '1',
                          height: 'auto',
                          objectFit: 'cover',
                          border: '2px solid #141414',
                          borderRadius: '6px',
                          background: '#E6E6E6',
                        }}
                      />
                      <canvas className="sk-draw" ref={v.setCanvas} aria-label="Drawing area on the polaroid" />
                    </div>
                    <span
                      className="sk-hand sk-cap"
                      style={{
                        position: 'absolute',
                        left: '0',
                        right: '0',
                        bottom: '14px',
                        textAlign: 'center',
                        fontWeight: '700',
                        fontSize: '18px',
                      }}
                    >
                      {'Draw on me <3'}
                    </span>
                    <div className="sk-swatches" role="group" aria-label="Pencil colour">
                      {(v.swatches || []).map((sw, sw_i) => (
                        <React.Fragment key={sw_i}>
                          <button type="button" className={sw.cls} style={{ background: sw.hex }} aria-label={sw.name} onClick={sw.pick} />
                        </React.Fragment>
                      ))}
                    </div>
                  </div>
                  <div className="sk-tools">
                    <div className="sk-draw-actions">
                      <button type="button" className="sk-hand sk-tool-btn sk-ghost" onClick={v.clearInk}>
                        Clear
                      </button>
                      <button
                        type="button"
                        className="sk-btn sk-box sk-box-alt sk-hand sk-tool-btn"
                        onClick={v.undoInk}
                        aria-label="Undo last stroke"
                      >
                        <svg className="sk-ink" width="22" height="18" viewBox="0 0 26 20" aria-hidden="true" style={{ flex: 'none' }}>
                          <path d="M23 16 C 22 8, 16 5, 8 6.5" fill="none" stroke="currentColor" strokeWidth="3.6" strokeLinecap="round" />
                          <path
                            d="M11.5 1.5 L 4 6.8 L 11 12"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="3.6"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                        Undo
                      </button>
                      <button type="button" className="sk-btn sk-btn-dark sk-box sk-hand sk-tool-btn" onClick={v.openSave}>
                        Save
                      </button>
                    </div>
                  </div>
                </div>
                <div
                  className="sk-indent sk-gap"
                  style={{ display: 'flex', flexDirection: 'column', gap: '22px', maxWidth: '760px', marginLeft: '24%' }}
                >
                  <span className="sk-hand sk-loc">
                    <svg className="sk-loc-pin" width="18" height="24" viewBox="0 0 18 24" aria-hidden="true">
                      <ellipse className="sk-loc-sh" cx="9" cy="22" rx="4.5" ry="1.4" fill="#141414" opacity="0.28" />
                      <g className="sk-loc-head">
                        <path
                          d="M9 20.5 C 6 16.5, 2.2 12.6, 2.4 8.4 C 2.6 4.6, 5.6 2, 9.1 2.1 C 12.7 2.2, 15.6 4.9, 15.5 8.5 C 15.4 12.5, 11.8 16.6, 9 20.5 Z"
                          fill="#FFB3A6"
                          stroke="#141414"
                          strokeWidth="2"
                          strokeLinejoin="round"
                        />
                        <circle cx="9" cy="8.4" r="2.4" fill="#FFFFFF" stroke="#141414" strokeWidth="1.6" />
                      </g>
                    </svg>
                    <span>
                      {'Based in '}
                      <span className="sk-loc-place">
                        Johannesburg
                        <svg viewBox="0 0 100 9" preserveAspectRatio="none" aria-hidden="true">
                          <path
                            d="M2 5 C 14 2, 24 8, 36 5 S 60 2, 72 5 S 92 7, 98 4"
                            fill="none"
                            stroke="#FFD84D"
                            strokeWidth="3.5"
                            strokeLinecap="round"
                            vectorEffect="non-scaling-stroke"
                          />
                        </svg>
                      </span>
                      .
                    </span>
                  </span>
                  <h1
                    className="sk-hand sk-h1"
                    style={{
                      margin: '0',
                      display: 'block',
                      fontSize: '80px',
                      fontWeight: '800',
                      lineHeight: '0.98',
                      letterSpacing: '-0.02em',
                    }}
                  >
                    {'Hey there, '}
                    <br />
                    I’m Jayden.
                  </h1>
                  <p
                    className="sk-body"
                    style={{ margin: '0', maxWidth: '680px', fontSize: '20px', lineHeight: '30px', width: '100%', textWrap: 'balance' }}
                  >
                    I am a UX/UI designer by day and Gamer by night. I can non-awkwardly talk about every topic except myself. So enjoy my
                    efforts in doing so!
                  </p>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '14px' }}>
                    <a href="#work" className="sk-btn sk-btn-dark sk-box sk-hand">
                      See the work →
                    </a>
                    <a
                      href="/Jayden-Mouton-CV.pdf"
                      download="Jayden Mouton - UX-UI Designer CV.pdf"
                      className="sk-btn sk-box sk-box-alt sk-hand"
                    >
                      Download CV ↓
                    </a>
                  </div>
                </div>
              </div>
              <svg
                className="sk-ink"
                width="420"
                height="300"
                viewBox="0 0 420 300"
                aria-hidden="true"
                style={{ position: 'absolute', left: '3%', top: '120px' }}
              >
                <g className="sk-drift">
                  <g transform="translate(60 60) scale(0.712)">
                    <path
                      d="M-32 18 C -44 18, -44 2, -30 2 C -28 -11, -10 -14, -4 -4 C 3 -18, 25 -16, 26 0 C 40 -1, 42 18, 29 18 Z"
                      fill="#FFFFFF"
                      stroke="#141414"
                      strokeWidth="4.49"
                      strokeLinejoin="round"
                    />
                  </g>
                </g>
                <g className="sk-drift sk-drift-2">
                  <g transform="translate(110 112) scale(0.310)">
                    <path
                      d="M-32 18 C -44 18, -44 2, -30 2 C -28 -11, -10 -14, -4 -4 C 3 -18, 25 -16, 26 0 C 40 -1, 42 18, 29 18 Z"
                      fill="#FFFFFF"
                      stroke="#141414"
                      strokeWidth="7.11"
                      strokeLinejoin="round"
                    />
                  </g>
                </g>
              </svg>
              <svg
                className="sk-ink"
                width="200"
                height="200"
                viewBox="0 0 200 200"
                aria-hidden="true"
                style={{ position: 'absolute', right: '8%', top: '22%' }}
              >
                <g className="sk-drift sk-drift-3">
                  <g transform="translate(120 80) scale(0.931)">
                    <path
                      d="M-32 18 C -44 18, -44 2, -30 2 C -28 -11, -10 -14, -4 -4 C 3 -18, 25 -16, 26 0 C 40 -1, 42 18, 29 18 Z"
                      fill="#FFFFFF"
                      stroke="#141414"
                      strokeWidth="3.44"
                      strokeLinejoin="round"
                    />
                  </g>
                </g>
                <g className="sk-drift">
                  <g transform="translate(70 140) scale(0.438)">
                    <path
                      d="M-32 18 C -44 18, -44 2, -30 2 C -28 -11, -10 -14, -4 -4 C 3 -18, 25 -16, 26 0 C 40 -1, 42 18, 29 18 Z"
                      fill="#FFFFFF"
                      stroke="#141414"
                      strokeWidth="6.39"
                      strokeLinejoin="round"
                    />
                  </g>
                </g>
              </svg>
              <div
                className="sk-hint sk-hand"
                style={{
                  position: 'absolute',
                  right: '64px',
                  bottom: '116px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px',
                  fontWeight: '700',
                  fontSize: '18px',
                }}
              >
                {'scroll to walk along\n'}
                <svg className="sk-ink" width="70" height="30" viewBox="0 0 70 30" aria-hidden="true">
                  <path
                    d="M3 18 C 20 10, 40 22, 62 14 M 50 4 L 64 14 L 52 25"
                    fill="none"
                    stroke="#141414"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
              <svg
                className="sk-ground sk-ink"
                viewBox="0 0 1440 40"
                preserveAspectRatio="none"
                aria-hidden="true"
                style={{ position: 'absolute', left: '0', right: '0', bottom: '44px', width: '100%', height: '40px' }}
              >
                <path d="M0 20 C 200 14, 380 26, 620 19 S 1060 14, 1440 21" fill="none" stroke="#141414" strokeWidth="3" />
                <path
                  d="M300 20 l -6 -10 M306 20 l 0 -12 M312 20 l 6 -10 M1100 18 l -5 -9 M1105 18 l 0 -11 M1110 18 l 5 -9"
                  stroke="#141414"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />
              </svg>
            </section>
            <section id="work" data-panel="1" className="sk-panel sk-wide">
              <div style={{ display: 'flex', flexDirection: 'column', gap: 'clamp(16px, 3.4vh, 30px)' }}>
                <div className="sk-work-intro" style={{ display: 'flex', alignItems: 'flex-end', gap: '40px' }}>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                    <span className="sk-hand" style={{ fontWeight: '700', fontSize: '18px', color: '#C2361E' }}>
                      01 · The work
                    </span>
                    <h2
                      className="sk-hand sk-h2"
                      style={{ margin: '0', fontWeight: '800', fontSize: '64px', lineHeight: '1', letterSpacing: '-0.02em' }}
                    >
                      Cutting to the chase
                    </h2>
                  </div>
                  <p style={{ margin: '0 0 6px', maxWidth: '360px', fontSize: '16px', lineHeight: '24px', width: '410px' }}>
                    My proudest work. Between problem solving, bonding with clients, and being able to creatively design and experiment.
                  </p>
                </div>
                <div className="sk-cards" style={{ display: 'flex', gap: 'clamp(28px, 3vw, 44px)', alignItems: 'flex-start' }}>
                  {CASE_STUDIES.map((study, i) => (
                    <WorkCard key={study.slug} study={study} variant="home" style={{ marginTop: i % 2 === 0 ? 'min(16px, 2vh)' : '0px' }} />
                  ))}
                  <BookCard variant="home" tilt="1.2deg" style={{ marginTop: '0px' }} />
                </div>
              </div>
              <svg
                className="sk-ground sk-ink"
                viewBox="0 0 1440 40"
                preserveAspectRatio="none"
                aria-hidden="true"
                style={{ position: 'absolute', left: '0', right: '0', bottom: '44px', width: '100%', height: '40px' }}
              >
                <path d="M0 20 C 300 15, 600 24, 900 19 S 1250 16, 1440 21" fill="none" stroke="#141414" strokeWidth="3" />
                <path d="M420 19 l -6 -10 M426 19 l 0 -12 M432 19 l 6 -10" stroke="#141414" strokeWidth="2.5" strokeLinecap="round" />
              </svg>
            </section>
            <section id="experience" data-panel="2" className="sk-panel">
              <div style={{ display: 'flex', flexDirection: 'column', gap: 'clamp(18px, 4vh, 34px)' }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  <span className="sk-hand" style={{ fontWeight: '700', fontSize: '18px', color: '#C2361E' }}>
                    02 · Experience
                  </span>
                  <h2
                    className="sk-hand sk-h2"
                    style={{ margin: '0', fontWeight: '800', fontSize: '64px', lineHeight: '1', letterSpacing: '-0.02em' }}
                  >
                    Four years, three chapters.
                  </h2>
                </div>
                <div
                  className="sk-exp-grid"
                  style={{
                    position: 'relative',
                    display: 'grid',
                    gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
                    gap: '30px',
                    maxWidth: 'min(1040px, 100%)',
                  }}
                >
                  <svg
                    className="sk-ink sk-exp-line"
                    viewBox="0 0 1040 40"
                    preserveAspectRatio="none"
                    aria-hidden="true"
                    style={{ position: 'absolute', left: '0', right: '0', top: '4px', width: '736px', height: '40px' }}
                  >
                    <defs>
                      <mask id="sk-exp-mask" maskUnits="userSpaceOnUse" x="0" y="0" width="1040" height="40">
                        <path
                          className="sk-exp-reveal"
                          d="M10 20 C 200 8, 380 32, 560 18 S 900 10, 1030 22"
                          fill="none"
                          stroke="#FFFFFF"
                          strokeWidth="14"
                          pathLength="1"
                          strokeDasharray="1 1"
                          strokeDashoffset="1"
                        />
                      </mask>
                    </defs>
                    <path
                      d="M10 20 C 200 8, 380 32, 560 18 S 900 10, 1030 22"
                      fill="none"
                      stroke="#141414"
                      strokeWidth="3"
                      strokeDasharray="10 9"
                      mask="url(#sk-exp-mask)"
                    />
                  </svg>
                  <div style={{ position: 'relative', display: 'flex', flexDirection: 'column', gap: '12px' }}>
                    <span
                      className="sk-exp-dot"
                      style={{
                        width: '26px',
                        height: '26px',
                        margin: '8px 0 6px',
                        border: '3px solid #141414',
                        borderRadius: '50%',
                        background: '#E2462B',
                      }}
                    />
                    <span className="sk-hand" style={{ fontSize: '15px', fontWeight: '700' }}>
                      2022 — 2024
                    </span>
                    <span className="sk-hand" style={{ fontWeight: '800', fontSize: '26px' }}>
                      Square 1
                    </span>
                    <span style={{ fontWeight: '600' }}>Sole UX/UI Designer</span>
                    <p style={{ margin: '0', fontSize: '15px', lineHeight: '22px' }}>
                      My first job, and the one that showed me how big this industry is. Research, flows, interfaces and brand systems.
                    </p>
                  </div>
                  <div style={{ position: 'relative', display: 'flex', flexDirection: 'column', gap: '12px' }}>
                    <span
                      className="sk-exp-dot"
                      style={{
                        width: '26px',
                        height: '26px',
                        margin: '8px 0 6px',
                        border: '3px solid #141414',
                        borderRadius: '50%',
                        background: '#FFD84D',
                      }}
                    />
                    <span className="sk-hand" style={{ fontSize: '15px', fontWeight: '700' }}>
                      2024 — Present
                    </span>
                    <span className="sk-hand" style={{ fontWeight: '800', fontSize: '26px' }}>
                      Inkblot
                    </span>
                    <span style={{ fontWeight: '600' }}>Junior UX/UI Designer</span>
                    <p style={{ margin: '0', fontSize: '15px', lineHeight: '22px' }}>
                      Owned client projects end to end and built the agency’s shared design system.
                    </p>
                  </div>
                  <div style={{ position: 'relative', display: 'flex', flexDirection: 'column', gap: '12px' }}>
                    <span
                      className="sk-exp-dot"
                      style={{
                        width: '26px',
                        height: '26px',
                        margin: '8px 0 6px',
                        border: '3px solid #141414',
                        borderRadius: '50%',
                        background: '#7FB2FF',
                      }}
                    />
                    <span className="sk-hand" style={{ fontSize: '15px', fontWeight: '700' }}>
                      2022 — 2026
                    </span>
                    <span className="sk-hand" style={{ fontWeight: '800', fontSize: '26px' }}>
                      Freelance
                    </span>
                    <span style={{ fontWeight: '600' }}>UX/UI Designer</span>
                    <p style={{ margin: '0', fontSize: '15px', lineHeight: '22px' }}>
                      Design systems, app and web design, Framer builds, branding and social for my own clients.
                    </p>
                  </div>
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '12px' }}>
                  <span className="sk-hand" style={{ fontWeight: '700' }}>
                    Worked with:
                  </span>
                  <span className="sk-chip">Absa</span>
                  <span className="sk-chip">Eskom</span>
                  <span className="sk-chip">Manzi</span>
                  <span className="sk-chip">Octoco</span>
                  <span className="sk-chip">Teljoy</span>
                  <span className="sk-chip">Soulō</span>
                </div>
              </div>
              <svg
                className="sk-ground sk-ink"
                viewBox="0 0 1440 40"
                preserveAspectRatio="none"
                aria-hidden="true"
                style={{ position: 'absolute', left: '0', right: '0', bottom: '44px', width: '100%', height: '40px' }}
              >
                <path d="M0 21 C 260 16, 560 25, 840 19 S 1200 15, 1440 20" fill="none" stroke="#141414" strokeWidth="3" />
                <circle cx="1150" cy="15" r="5" fill="none" stroke="#141414" strokeWidth="2.5" />
              </svg>
            </section>
            <section id="glance" data-panel="3" className="sk-panel">
              <div
                className="sk-glance"
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'minmax(0, 1fr) minmax(300px, 420px)',
                  gap: 'clamp(28px, 4vw, 56px)',
                  alignItems: 'center',
                  maxWidth: '1040px',
                }}
              >
                <div className="sk-gap" style={{ display: 'flex', flexDirection: 'column', gap: '22px', maxWidth: '520px' }}>
                  <span className="sk-hand" style={{ fontWeight: '700', fontSize: '18px', color: '#C2361E' }}>
                    03 · For recruiters
                  </span>
                  <h2
                    className="sk-hand sk-h2"
                    style={{ margin: '0', fontWeight: '800', fontSize: '64px', lineHeight: '1', letterSpacing: '-0.02em' }}
                  >
                    The toolbox.
                  </h2>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                    <span className="sk-hand" style={{ fontWeight: '700' }}>
                      Hard skills
                    </span>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                      <span className="sk-chip">User research</span>
                      <span className="sk-chip">Flows & wireframes</span>
                      <span className="sk-chip">Usability</span>
                      <span className="sk-chip">UI & interaction</span>
                      <span className="sk-chip">Design systems</span>
                      <span className="sk-chip">Prototyping</span>
                      <span className="sk-chip">Branding</span>
                      <span className="sk-chip">Illustration</span>
                    </div>
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                    <span className="sk-hand" style={{ fontWeight: '700' }}>
                      Soft skills
                    </span>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                      <span className="sk-chip" style={{ background: 'rgb(237, 235, 230)', borderStyle: 'dashed' }}>
                        Client communication
                      </span>
                      <span className="sk-chip" style={{ background: 'rgb(237, 235, 230)', borderStyle: 'dashed' }}>
                        Problem-solving
                      </span>
                      <span className="sk-chip" style={{ background: 'rgb(237, 235, 230)', borderStyle: 'dashed' }}>
                        Developer handoff
                      </span>
                      <span className="sk-chip" style={{ background: 'rgb(237, 235, 230)', borderStyle: 'dashed' }}>
                        Assertive
                        <br />
                      </span>
                      <span className="sk-chip" style={{ background: 'rgb(237, 235, 230)', borderStyle: 'dashed' }}>
                        Pro-active
                        <br />
                      </span>
                    </div>
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                    <span className="sk-hand" style={{ fontWeight: '700' }}>
                      Tools
                    </span>
                    <div
                      style={{
                        display: 'flex',
                        flexWrap: 'wrap',
                        gap: '12px',
                        paddingTop: '0px',
                        paddingRight: '0px',
                        paddingBottom: '0px',
                        paddingLeft: '0px',
                        flexGrow: '0',
                      }}
                    >
                      <span className="sk-chip" style={{ background: 'rgb(20, 20, 20)', color: 'rgb(251, 250, 246)' }}>
                        Figma
                      </span>
                      <span className="sk-chip" style={{ background: 'rgb(20, 20, 20)', color: 'rgb(251, 250, 246)' }}>
                        Adobe Suite
                        <br />
                      </span>
                      <span className="sk-chip" style={{ background: 'rgb(20, 20, 20)', color: 'rgb(251, 250, 246)' }}>
                        Click-up
                        <br />
                      </span>
                      <span className="sk-chip" style={{ background: 'rgb(20, 20, 20)', color: 'rgb(251, 250, 246)' }}>
                        Claude
                      </span>
                      <span className="sk-chip" style={{ background: 'rgb(20, 20, 20)', color: 'rgb(251, 250, 246)' }}>
                        Framer
                      </span>
                    </div>
                  </div>
                </div>
                <div
                  className="sk-box sk-box-alt"
                  style={{
                    maxWidth: '100%',
                    padding: 'clamp(18px, 3vh, 26px) 28px',
                    background: '#FFFFFF',
                    boxShadow: '6px 6px 0 #141414',
                    transform: 'rotate(1.2deg)',
                    backgroundImage: 'repeating-linear-gradient(transparent 0 33px, rgba(46,110,200,0.18) 33px 34px)',
                  }}
                >
                  <div className="sk-hand" style={{ fontWeight: '800', fontSize: '24px', marginBottom: '14px' }}>
                    At a glance
                  </div>
                  <dl
                    style={{
                      margin: '0',
                      display: 'grid',
                      gridTemplateColumns: '120px minmax(0,1fr)',
                      rowGap: 'clamp(6px, 1.4vh, 12px)',
                      columnGap: '12px',
                      fontSize: '15px',
                      lineHeight: '22px',
                    }}
                  >
                    <dt className="sk-hand" style={{ fontWeight: '700' }}>
                      Looking for
                    </dt>
                    <dd style={{ margin: '0' }}>UX/UI design role</dd>
                    <dt className="sk-hand" style={{ fontWeight: '700' }}>
                      Experience
                    </dt>
                    <dd style={{ margin: '0' }}>4 years · 2022 - 2026</dd>
                    <dt className="sk-hand" style={{ fontWeight: '700' }}>
                      Based in
                    </dt>
                    <dd style={{ margin: '0' }}>Johannesburg · GMT+2</dd>
                    <dt className="sk-hand" style={{ fontWeight: '700' }}>
                      Work setup
                    </dt>
                    <dd style={{ margin: '0' }}>Remote / hybrid / on-site</dd>
                    <dt className="sk-hand" style={{ fontWeight: '700' }}>
                      Available
                    </dt>
                    <dd style={{ margin: '0' }}>30 Day notice</dd>
                    <dt className="sk-hand" style={{ fontWeight: '700' }}>
                      Languages
                    </dt>
                    <dd style={{ margin: '0' }}>English, Afrikaanse</dd>
                  </dl>
                  <a
                    href="/Jayden-Mouton-CV.pdf"
                    download="Jayden Mouton - UX-UI Designer CV.pdf"
                    className="sk-btn sk-btn-dark sk-box sk-hand"
                    style={{ marginTop: '22px' }}
                  >
                    Download full CV ↓
                  </a>
                </div>
              </div>
              <svg
                className="sk-ground sk-ink"
                viewBox="0 0 1440 40"
                preserveAspectRatio="none"
                aria-hidden="true"
                style={{ position: 'absolute', left: '0', right: '0', bottom: '44px', width: '100%', height: '40px' }}
              >
                <path d="M0 20 C 280 24, 600 14, 880 21 S 1220 23, 1440 19" fill="none" stroke="#141414" strokeWidth="3" />
                <path d="M560 19 l -6 -10 M566 19 l 0 -12 M572 19 l 6 -10" stroke="#141414" strokeWidth="2.5" strokeLinecap="round" />
              </svg>
            </section>
            <section id="person" data-panel="4" className="sk-panel">
              <div
                className="sk-indent sk-person"
                style={{ display: 'flex', flexDirection: 'column', gap: 'clamp(10px, 2vh, 18px)', width: '100%', maxWidth: '1080px' }}
              >
                <div
                  style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'flex-end', justifyContent: 'space-between', gap: '12px 32px' }}
                >
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    <span className="sk-hand" style={{ fontWeight: '700', fontSize: '18px', color: '#C2361E' }}>
                      04 · The person
                    </span>
                    <h2
                      className="sk-hand sk-h2"
                      style={{ margin: '0', fontWeight: '800', fontSize: '64px', lineHeight: '1', letterSpacing: '-0.02em' }}
                    >
                      Stick me together.
                    </h2>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
                    <p className="sk-body" style={{ margin: '0', maxWidth: '340px', fontSize: '16px', lineHeight: '24px' }}>
                      <span className="sk-only-big">Drag each sticker to its spot. Hold one and I’ll tell you about it.</span>
                      <span className="sk-only-small">Tap each sticker to stick it in its spot.</span>
                    </p>
                    <button type="button" className={`sk-peel sk-hand sk-box ${v.peelClass}`} onClick={v.resetStickers}>
                      Peel off ↺
                    </button>
                  </div>
                </div>
                <p className="sk-stk-note sk-hand" aria-live="polite">{v.stickerNote}</p>
                <div className="sk-stage" data-sk="stage">
                  <div className={`sk-cheer ${v.cheerClass}`} role="img" aria-label="Thumbs up" />
                  <div className="sk-slot" data-slot="0">
                    <img src="/media/cd9f0443ca874bcad3daa9a45f178ddd.png" alt="" draggable="false" />
                    <span className="sk-hand">Illustrator</span>
                  </div>
                  <div className="sk-slot" data-slot="1">
                    <img src="/media/4e69577c0d9a0ca06e463d00628ef731.png" alt="" draggable="false" />
                    <span className="sk-hand">Reiki practitioner</span>
                  </div>
                  <div className="sk-slot" data-slot="2">
                    <img src="/media/7d5abfa29aee36f36b19a938b08151e7.png" alt="" draggable="false" />
                    <span className="sk-hand">Engaged</span>
                  </div>
                  <div className="sk-slot" data-slot="3">
                    <img src="/media/a1bc83eae5a4e62f10f6b13c8e6c45ef.png" alt="" draggable="false" />
                    <span className="sk-hand">Proud wins</span>
                  </div>
                  <div
                    className="sk-stk"
                    data-stk="0"
                    role="button"
                    tabIndex="0"
                    aria-label="Sketchbook drawing sticker: drag to Illustrator"
                  >
                    <img src="/media/aa5647c15d6c787f2b33b7f2cb2d5254.png" alt="" draggable="false" />
                  </div>
                  <div className="sk-stk" data-stk="1" role="button" tabIndex="0" aria-label="Crystal sticker: drag to Reiki practitioner">
                    <img src="/media/9cafc1099bee2e634ff4e55516b5eaae.png" alt="" draggable="false" />
                  </div>
                  <div className="sk-stk" data-stk="2" role="button" tabIndex="0" aria-label="Ring sticker: drag to Engaged">
                    <img src="/media/187e1a4166ba1537fea46dc9473586b9.png" alt="" draggable="false" />
                  </div>
                  <div className="sk-stk" data-stk="3" role="button" tabIndex="0" aria-label="Trophy sticker: drag to Proud wins">
                    <img src="/media/ee3c0b32154083fc49494db3ab4754cd.png" alt="" draggable="false" />
                  </div>
                </div>
              </div>
              <svg
                className="sk-ground sk-ink"
                viewBox="0 0 1440 40"
                preserveAspectRatio="none"
                aria-hidden="true"
                style={{ position: 'absolute', left: '0', right: '0', bottom: '44px', width: '100%', height: '40px' }}
              >
                <path d="M0 21 C 240 26, 520 13, 760 20 S 1180 25, 1440 20" fill="none" stroke="#141414" strokeWidth="3" />
                <circle cx="640" cy="16" r="6" fill="none" stroke="#141414" strokeWidth="2.5" />
                <path d="M980 20 l -5 -9 M985 20 l 0 -11 M990 20 l 5 -9" stroke="#141414" strokeWidth="2.5" strokeLinecap="round" />
              </svg>
            </section>
            <section id="contact" data-panel="5" className="sk-panel">
              <div className="sk-gap" style={{ display: 'flex', flexDirection: 'column', gap: '26px', maxWidth: '760px' }}>
                <span className="sk-hand" style={{ fontWeight: '700', fontSize: '18px', color: '#C2361E' }}>
                  05 · Contact
                </span>
                <h2
                  className="sk-hand sk-contact-h"
                  style={{ margin: '0', fontWeight: '800', fontSize: '92px', lineHeight: '0.98', letterSpacing: '-0.02em' }}
                >
                  Got a role
                  <br />
                  <span className={v.flightClass} style={{ position: 'relative', display: 'inline-block' }}>
                    in mind?
                    <svg className="sk-flight sk-ink" viewBox="0 -200 640 280" aria-hidden="true">
                      <defs>
                        <mask id="sk-flight-draw" maskUnits="userSpaceOnUse" x="-20" y="-220" width="700" height="320">
                          <path
                            className="sk-flight-reveal"
                            d="M6 30 C 64 32, 128 28, 168 6 C 196 -16, 180 -54, 152 -46 C 124 -38, 134 4, 188 8 C 282 14, 372 -36, 452 -84 C 492 -108, 524 -126, 556 -142"
                            pathLength="1"
                            fill="none"
                            stroke="#FFFFFF"
                            strokeWidth="12"
                            strokeLinecap="round"
                          />
                        </mask>
                      </defs>
                      <g className="sk-flight-star sk-clouds">
                        <g className="sk-cloud sk-cloud-a" transform="translate(436 -196) scale(1.05)">
                          <path
                            d="M-32 9 C -44 9, -44 -7, -30 -7 C -28 -20, -10 -23, -4 -13 C 3 -27, 25 -25, 26 -9 C 40 -10, 42 9, 29 9 Z"
                            fill="#FFFFFF"
                            stroke="#141414"
                            strokeWidth="3.2"
                            strokeLinejoin="round"
                          />
                        </g>
                        <g className="sk-cloud sk-cloud-b" transform="translate(632 -48) scale(.62)" opacity="0.75">
                          <path
                            d="M-32 9 C -44 9, -44 -7, -30 -7 C -28 -20, -10 -23, -4 -13 C 3 -27, 25 -25, 26 -9 C 40 -10, 42 9, 29 9 Z"
                            fill="#FFFFFF"
                            stroke="#141414"
                            strokeWidth="3.6"
                            strokeLinejoin="round"
                          />
                        </g>
                      </g>
                      <path
                        d="M6 30 C 64 32, 128 28, 168 6 C 196 -16, 180 -54, 152 -46 C 124 -38, 134 4, 188 8 C 282 14, 372 -36, 452 -84 C 492 -108, 524 -126, 556 -142"
                        fill="none"
                        stroke="#141414"
                        strokeWidth="3.2"
                        strokeDasharray="8 9"
                        strokeLinecap="round"
                        mask="url(#sk-flight-draw)"
                      />
                      <g transform="translate(556 -142)">
                        <g className="sk-plane">
                          <g transform="rotate(17) scale(.62) translate(-110 -120)">
                            <path
                              d="M20 100 L 200 30 L 140 170 L 110 120 Z M 110 120 L 200 30"
                              fill="#FFFFFF"
                              stroke="#141414"
                              strokeWidth="5"
                              strokeLinejoin="round"
                            />
                          </g>
                        </g>
                      </g>
                    </svg>
                  </span>
                </h2>
                <p style={{ margin: '0', fontSize: '20px', lineHeight: '30px' }}>
                  I reply within a day or two. Happy to walk you through any case study on a call.
                </p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '14px' }}>
                  <a href="mailto:jaydenmouton@gmail.com" className="sk-btn sk-btn-dark sk-box sk-hand">
                    Email Me!
                  </a>
                  <a href="https://www.linkedin.com/in/jayden-mouton-b68513225/" className="sk-btn sk-box sk-box-alt sk-hand">
                    LinkedIn ↗
                  </a>
                </div>
                <span style={{ fontSize: '14px', color: 'rgba(20,20,20,0.7)' }}>© 2026 Jayden Mouton · drawn by hand, built with care</span>
              </div>
              <svg
                className="sk-ground sk-ink"
                viewBox="0 0 1440 40"
                preserveAspectRatio="none"
                aria-hidden="true"
                style={{ position: 'absolute', left: '0', right: '0', bottom: '44px', width: '100%', height: '40px' }}
              >
                <path d="M0 20 C 240 16, 520 24, 820 19 S 1200 17, 1440 20" fill="none" stroke="#141414" strokeWidth="3" />
                <path d="M1180 20 l -6 -10 M1186 20 l 0 -12 M1192 20 l 6 -10" stroke="#141414" strokeWidth="2.5" strokeLinecap="round" />
              </svg>
            </section>
          </div>
          {v.naming && (
            <>
              <div className="sk-modal-back" onClick={v.cancelSave} />
              <div className="sk-modal sk-box" role="dialog" aria-modal="true" aria-labelledby="sk-name-title">
                <svg
                  className="sk-ink"
                  width="34"
                  height="34"
                  viewBox="-14 -14 28 28"
                  aria-hidden="true"
                  style={{ position: 'absolute', right: '-12px', top: '-14px' }}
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
                <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
                  <img src={v.previewSrc} alt="" className="sk-modal-thumb" />
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', minWidth: '0' }}>
                    <span className="sk-hand" style={{ fontWeight: '700', fontSize: '15px', color: '#C2361E' }}>
                      Into the gallery it goes
                    </span>
                    <h3
                      id="sk-name-title"
                      className="sk-hand"
                      style={{ margin: '0', fontWeight: '800', fontSize: '26px', lineHeight: '1.1' }}
                    >
                      Name your masterpiece
                    </h3>
                  </div>
                </div>
                <label className="sk-hand" htmlFor="sk-name-input" style={{ fontWeight: '700', fontSize: '15px', marginTop: '6px' }}>
                  Title or your name
                </label>
                <input
                  id="sk-name-input"
                  className="sk-input sk-box"
                  type="text"
                  maxLength="40"
                  placeholder="e.g. Jayden with a moustache"
                  value={v.titleDraft}
                  onChange={v.onTitle}
                  onKeyDown={v.onTitleKey}
                />
                <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '12px', marginTop: '6px' }}>
                  <button type="button" className="sk-btn sk-box sk-box-alt sk-hand sk-tool-btn" onClick={v.cancelSave}>
                    Cancel
                  </button>
                  <button type="button" className="sk-btn sk-btn-dark sk-box sk-hand sk-tool-btn" onClick={v.confirmSave}>
                    Done
                  </button>
                </div>
              </div>
            </>
          )}
          <div
            className="sk-walker"
            aria-hidden="true"
            style={{ position: 'fixed', left: '28px', bottom: '60px', zIndex: '8', pointerEvents: 'none' }}
          >
            <div
              className={`sk-bubble sk-hand sk-box ${v.bubbleClass}`}
              style={{
                position: 'absolute',
                left: '0',
                bottom: '232px',
                boxSizing: 'border-box',
                width: '226px',
                maxWidth: '226px',
                padding: '10px 16px',
                textWrap: 'pretty',
                fontWeight: '700',
                fontSize: '16px',
                lineHeight: '21px',
                boxShadow: '3px 3px 0 #141414',
              }}
            >
              <span>{v.bubble}</span>
              <svg className={`sk-pets sk-ink ${v.petsClass}`} viewBox="2 26 182 68" aria-hidden="true">
                <g fill="#FFFFFF" stroke="#141414" strokeWidth="2.4" strokeLinejoin="round" strokeLinecap="round">
                  <g transform="translate(22 92) scale(0.84) translate(-22 -92)">
                    <path d="M5 92 C3 78,7 62,14 51 L30 51 C37 62,41 78,39 92 Z" />
                    <path d="M8 72 C11 65,19 66,18 73 C17 79,9 79,8 72 Z" fill="#141414" strokeWidth="1" />
                    <path d="M28 56 C33 54,36 61,33 64 C30 66,26 62,28 56 Z" fill="#141414" strokeWidth="1" />
                    <path d="M30 80 C34 78,38 83,37 88 C34 89,30 86,30 80 Z" fill="#141414" strokeWidth="1" />
                    <path d="M10 48 C9 40,9 35,11 29 L17 35 C20 34,24 34,27 35 L33 29 C35 35,35 40,34 48 C31 55,13 55,10 48 Z" />
                    <path d="M10.6 30.5 L16.5 35.4 C16 40,12 42,9.4 40 C9.2 36,9.6 33,10.6 30.5 Z" fill="#141414" strokeWidth="1" />
                    <path d="M13 34 L14 38" fill="none" strokeWidth="1.6" />
                    <path d="M31 34 L30 38" fill="none" strokeWidth="1.6" />
                    <path d="M22 90 C24 79,31 71,29 61" fill="none" stroke="#141414" strokeWidth="7.5" />
                    <path d="M22 90 C24 79,31 71,29 61" fill="none" stroke="#FFFFFF" strokeWidth="2.9000000000000004" />
                  </g>
                  <g transform="translate(60 92) scale(0.84) translate(-60 -92)">
                    <path d="M43 92 C41 78,45 62,52 51 L68 51 C75 62,79 78,77 92 Z" />
                    <path d="M48 48 C47 40,47 35,49 29 L55 35 C58 34,62 34,65 35 L71 29 C73 35,73 40,72 48 C69 55,51 55,48 48 Z" />
                    <path d="M51 34 L52 38" fill="none" strokeWidth="1.6" />
                    <path d="M69 34 L68 38" fill="none" strokeWidth="1.6" />
                    <path d="M60 90 C58 79,51 71,53 61" fill="none" stroke="#141414" strokeWidth="7.5" />
                    <path d="M60 90 C58 79,51 71,53 61" fill="none" stroke="#FFFFFF" strokeWidth="2.9000000000000004" />
                  </g>
                  <path d="M93 92 C91 76,95 60,103 52 L121 52 C129 60,133 76,131 92 Z" />
                  <path d="M100 43 C100 34,106 30,112 30 C118 30,124 34,124 43 C124 51,118 54,112 54 C106 54,100 51,100 43 Z" />
                  <path d="M103 33 C95 34,93 46,96 54 C99 56,102 51,103 45" fill="#141414" />
                  <path d="M121 33 C129 34,131 46,128 54 C125 56,122 51,121 45" fill="#141414" />
                  <path d="M112 90 C111 80,108 71,104 64" fill="none" stroke="#141414" strokeWidth="8" />
                  <path d="M112 90 C111 80,108 71,104 64" fill="none" stroke="#FFFFFF" strokeWidth="3.4000000000000004" />
                  <path d="M143 92 C141 76,145 60,153 52 L171 52 C179 60,183 76,181 92 Z" fill="#141414" />
                  <path
                    d="M150 43 C150 34,156 30,162 30 C168 30,174 34,174 43 C174 51,168 54,162 54 C156 54,150 51,150 43 Z"
                    fill="#141414"
                  />
                  <path d="M153 33 C145 34,143 46,146 54 C149 56,152 51,153 45" fill="#141414" stroke="#6E6E6E" strokeWidth="1.4" />
                  <path d="M171 33 C179 34,181 46,178 54 C175 56,172 51,171 45" fill="#141414" stroke="#6E6E6E" strokeWidth="1.4" />
                  <path d="M162 90 C163 80,166 71,170 64" fill="none" stroke="#6E6E6E" strokeWidth="8" />
                  <path d="M162 90 C163 80,166 71,170 64" fill="none" stroke="#141414" strokeWidth="5.4" />
                </g>
              </svg>
            </div>
            <div className={v.guyClass} style={{ position: 'relative', width: '63px', height: '218px', transform: v.guyFlip }}>
              <div className="g2-frame">
                <div className="g2-profile">
                  <div className="g2-bob">
                    <img
                      className="g2-part g2-arm g2-arm-f g2-far"
                      src="/media/589719d547fa18e55ff2442b7a082169.svg"
                      alt=""
                      style={{ left: '84px', top: '367px', width: '239px', height: '737px' }}
                    />
                    <img
                      className="g2-part g2-leg g2-leg-f g2-far"
                      src="/media/a3a55adac95db282b9524d65ec4367bb.svg"
                      alt=""
                      style={{ left: '0px', top: '805px', width: '339px', height: '1176px' }}
                    />
                    <img
                      className="g2-part g2-leg g2-leg-n"
                      src="/media/53fab97a6362adb52b78ce037226fc2b.svg"
                      alt=""
                      style={{ left: '0px', top: '805px', width: '339px', height: '1176px' }}
                    />
                    <img
                      className="g2-part "
                      src="/media/ccd4b2fe3156947c6d32a570213ef8d1.svg"
                      alt=""
                      style={{ left: '52px', top: '0px', width: '243px', height: '345px' }}
                    />
                    <img
                      className="g2-part "
                      src="/media/fb3bfbca7518e8a68e0d23205926dad9.svg"
                      alt=""
                      style={{ left: '47px', top: '257px', width: '323px', height: '689px' }}
                    />
                    <img
                      className="g2-part g2-arm g2-arm-n"
                      src="/media/589719d547fa18e55ff2442b7a082169.svg"
                      alt=""
                      style={{ left: '84px', top: '367px', width: '239px', height: '737px' }}
                    />
                  </div>
                </div>
                <img
                  className="g2-part g2-still"
                  src="/media/5c33e6dbfba2ba18019ee26696c530a5.svg"
                  alt=""
                  style={{ left: '-71px', top: '-14px', width: '716px', height: '2009px' }}
                />
              </div>
            </div>
          </div>
        </div>
      </>
    );
  }
}

export default withPageStyle(Home, css, 'home');
