// Shared guest gallery: talks to /api/gallery (see api/gallery.js).
//
// localStorage keys:
//   sk-gallery-mine   drawings saved on this device that haven't reached the
//                     shared gallery yet (offline, or running without the API)
//   sk-gallery-owned  { [id]: token } proof that this device made a drawing,
//                     so it can delete it later
//   sk-gallery-admin  your admin key (set by visiting /gallery?admin=YOUR_KEY)

const API = '/api/gallery';

function read(key, fallback) {
  try {
    return JSON.parse(window.localStorage.getItem(key) || '') || fallback;
  } catch (e) {
    return fallback;
  }
}
function write(key, value) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch (e) {
    /* private mode */
  }
}

export const getPending = () => {
  const l = read('sk-gallery-mine', []);
  return Array.isArray(l) ? l : [];
};
export const setPending = (list) => write('sk-gallery-mine', list);
export const getOwned = () => read('sk-gallery-owned', {});
export const getAdminKey = () => {
  try {
    return window.localStorage.getItem('sk-gallery-admin') || '';
  } catch (e) {
    return '';
  }
};
export function setAdminKey(key) {
  try {
    if (key) window.localStorage.setItem('sk-gallery-admin', key);
    else window.localStorage.removeItem('sk-gallery-admin');
  } catch (e) {
    /* ignore */
  }
}

// Everyone's drawings, newest first. Resolves to null if the API isn't reachable.
export async function fetchShared() {
  try {
    const r = await fetch(API, { headers: { Accept: 'application/json' } });
    if (!r.ok) return null;
    const data = await r.json();
    return Array.isArray(data.items) ? data.items : null;
  } catch (e) {
    return null;
  }
}

// Uploads one drawing. Resolves to the shared item, or null if it failed.
export async function uploadDrawing({ title, src }) {
  try {
    const r = await fetch(API, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title, image: src }),
    });
    if (!r.ok) return null;
    const { item, token } = await r.json();
    const owned = getOwned();
    owned[item.id] = token;
    write('sk-gallery-owned', owned);
    return item;
  } catch (e) {
    return null;
  }
}

// Saves a new drawing: kept on this device first, then shared.
export async function saveDrawing(item) {
  setPending([item].concat(getPending()).slice(0, 40));
  return flushPending();
}

let flushing = null;
// Tries to upload anything still waiting on this device.
export function flushPending() {
  if (flushing) return flushing;
  flushing = (async () => {
    let uploaded = 0;
    for (const p of getPending().slice().reverse()) {
      const item = await uploadDrawing(p);
      if (!item) break;
      setPending(getPending().filter((x) => x.id !== p.id));
      uploaded++;
    }
    return uploaded;
  })().finally(() => {
    flushing = null;
  });
  return flushing;
}

export async function deleteShared(id) {
  const headers = {};
  const token = getOwned()[id];
  const admin = getAdminKey();
  if (token) headers['x-owner-token'] = token;
  if (admin) headers['x-admin-key'] = admin;
  try {
    const r = await fetch(API + '?id=' + encodeURIComponent(id), { method: 'DELETE', headers });
    if (!r.ok && r.status !== 404) return false;
    const owned = getOwned();
    delete owned[id];
    write('sk-gallery-owned', owned);
    return true;
  } catch (e) {
    return false;
  }
}
