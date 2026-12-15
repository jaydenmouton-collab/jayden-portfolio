// Soft PIN gate for locked case studies (ported from the design prototype).
// Note: this is a client-side "please ask me for the PIN" gate, not real security.

const KEY = 'pin-ok:';

export function isUnlocked(id) {
  try { return window.sessionStorage.getItem(KEY + id) === '1'; } catch (e) { return false; }
}

export function markUnlocked(id) {
  try { window.sessionStorage.setItem(KEY + id, '1'); } catch (e) { /* private mode */ }
}

// Opens the PIN dialog. Returns a function that removes it.
export function openPinGate({ pin, onSuccess, onCancel }) {
  const wrap = document.createElement('div');
  wrap.className = 'sk-pin';
  wrap.hidden = true;
  wrap.setAttribute('role', 'dialog');
  wrap.setAttribute('aria-modal', 'true');
  wrap.setAttribute('aria-label', 'Enter PIN');
  wrap.innerHTML =
    '<div class="sk-pin-card sk-box"><p class="sk-pin-title">This one’s locked</p>' +
    '<p class="sk-pin-sub">Enter the 4-digit PIN to open this case study.</p>' +
    '<div class="sk-pin-boxes"><div class="sk-pin-cell"><span></span></div><div class="sk-pin-cell"><span></span></div>' +
    '<div class="sk-pin-cell"><span></span></div><div class="sk-pin-cell"><span></span></div>' +
    '<input class="sk-pin-input" type="text" inputmode="numeric" pattern="[0-9]*" maxlength="4" autocomplete="one-time-code" aria-label="4-digit PIN"></div>' +
    '<p class="sk-pin-msg" aria-live="polite"></p><button type="button" class="sk-pin-close">Cancel</button></div>';
  document.body.appendChild(wrap);

  const input = wrap.querySelector('.sk-pin-input');
  const boxes = wrap.querySelector('.sk-pin-boxes');
  const cells = wrap.querySelectorAll('.sk-pin-cell');
  const msg = wrap.querySelector('.sk-pin-msg');
  let gone = false;

  function paint() {
    const v = input.value;
    for (let i = 0; i < cells.length; i++) {
      cells[i].querySelector('span').textContent = v[i] ? '*' : '';
      cells[i].classList.toggle('is-filled', !!v[i]);
      cells[i].classList.toggle('is-active', i === Math.min(v.length, 3) && v.length < 4);
    }
  }
  function destroy() {
    if (gone) return;
    gone = true;
    window.removeEventListener('keydown', onKey);
    wrap.classList.remove('is-open');
    setTimeout(() => wrap.remove(), 200);
  }
  function cancel() {
    destroy();
    if (onCancel) onCancel();
  }
  function onKey(e) {
    if (e.key === 'Escape') cancel();
  }

  input.addEventListener('input', () => {
    input.value = input.value.replace(/\D/g, '').slice(0, 4);
    boxes.classList.remove('is-wrong');
    msg.textContent = '';
    paint();
    if (input.value.length !== 4) return;
    if (input.value === String(pin)) {
      boxes.classList.add('is-ok');
      msg.classList.add('is-ok');
      msg.textContent = 'Unlocked! Opening…';
      setTimeout(() => { destroy(); if (onSuccess) onSuccess(); }, 450);
    } else {
      void boxes.offsetWidth;
      boxes.classList.add('is-wrong');
      msg.textContent = 'Not quite. Try again.';
      setTimeout(() => { input.value = ''; paint(); }, 450);
    }
  });
  wrap.addEventListener('click', (e) => { if (e.target === wrap) cancel(); });
  wrap.querySelector('.sk-pin-close').addEventListener('click', cancel);
  boxes.addEventListener('click', () => input.focus());
  window.addEventListener('keydown', onKey);

  paint();
  wrap.hidden = false;
  requestAnimationFrame(() => wrap.classList.add('is-open'));
  setTimeout(() => { try { input.focus(); } catch (e) { /* ignore */ } }, 30);
  return destroy;
}

// Gate every link inside `root` that carries data-pin="1234".
// Returns a cleanup function.
export function attachPinGates(root) {
  if (!root) return () => {};
  let close = null;
  const cards = Array.from(root.querySelectorAll('a[data-pin]'));
  const handlers = cards.map((card) => {
    const handler = (e) => {
      const id = card.getAttribute('href');
      if (isUnlocked(id)) return;
      e.preventDefault();
      e.stopPropagation();
      if (e.stopImmediatePropagation) e.stopImmediatePropagation();
      close = openPinGate({
        pin: card.getAttribute('data-pin'),
        onSuccess: () => { markUnlocked(id); card.click(); },
      });
    };
    card.addEventListener('click', handler, true);
    return [card, handler];
  });
  return () => {
    handlers.forEach(([card, h]) => card.removeEventListener('click', h, true));
    if (close) close();
  };
}
