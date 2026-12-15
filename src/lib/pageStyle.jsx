import React, { useEffect, useRef } from 'react';

// Each page ships its own stylesheet (exactly like the design prototypes did).
// The sheet is added before the page mounts (so first measurements see the
// final layout) and removed again when the last page that needs it unmounts.
const counts = {};

function acquire(key, css) {
  counts[key] = (counts[key] || 0) + 1;
  if (counts[key] === 1) {
    const el = document.createElement('style');
    el.id = 'page-style-' + key;
    el.textContent = css;
    document.head.appendChild(el);
  }
}

function release(key) {
  counts[key] = Math.max(0, (counts[key] || 0) - 1);
  if (counts[key] === 0) {
    const el = document.getElementById('page-style-' + key);
    if (el) el.remove();
  }
}

export function withPageStyle(Component, css, key) {
  function Styled(props) {
    const held = useRef(false);
    if (!held.current && typeof document !== 'undefined') {
      held.current = true;
      acquire(key, css);
    }
    useEffect(() => () => release(key), []);
    return <Component {...props} />;
  }
  Styled.displayName = 'Styled(' + (Component.displayName || Component.name) + ')';
  return Styled;
}
