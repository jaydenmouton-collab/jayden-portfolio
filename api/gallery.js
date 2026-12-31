// Guest gallery API (Vercel serverless function).
// Drawings are stored as PNG files in Vercel Blob. Everything we need about a
// drawing is kept in its file name, so no database is needed:
//   gallery/<time>-<id>-<owner hash>-<title as base64url>.png
//
//   GET    /api/gallery                 → { items: [{ id, title, src, at }] }
//   POST   /api/gallery { title, image } → { item, token }   (image = PNG data URL)
//   DELETE /api/gallery?id=…            → needs header x-owner-token (your own drawing)
//                                          or x-admin-key (GALLERY_ADMIN_KEY, any drawing)
import { put, list, del } from '@vercel/blob';
import crypto from 'node:crypto';

const PREFIX = 'gallery/';
const MAX_BYTES = 1024 * 1024; // 1 MB per drawing
const MAX_ITEMS = 300;

const sha = (s) => crypto.createHash('sha256').update(String(s)).digest('hex').slice(0, 16);
const b64u = (s) => Buffer.from(s, 'utf8').toString('base64url');
const unb64u = (s) => {
  try {
    return Buffer.from(s, 'base64url').toString('utf8');
  } catch (e) {
    return '';
  }
};

function parse(blob) {
  const name = blob.pathname.slice(PREFIX.length).replace(/\.png$/, '');
  const m = name.match(/^([0-9a-z]+)-([0-9a-f]+)-([0-9a-f]+)-(.*)$/);
  if (!m) return null;
  return {
    id: m[2],
    hash: m[3],
    title: unb64u(m[4]) || 'Untitled doodle',
    src: blob.url,
    at: parseInt(m[1], 36) || new Date(blob.uploadedAt).getTime(),
    url: blob.url,
  };
}

async function all() {
  const out = [];
  let cursor;
  do {
    const page = await list({ prefix: PREFIX, cursor, limit: 1000 });
    page.blobs.forEach((b) => {
      const it = parse(b);
      if (it) out.push(it);
    });
    cursor = page.hasMore ? page.cursor : undefined;
  } while (cursor && out.length < 5000);
  return out.sort((a, b) => b.at - a.at);
}

function cleanTitle(t) {
  return (
    String(t || '')
      .replace(/[\u0000-\u001f<>]/g, '')
      .replace(/\s+/g, ' ')
      .trim()
      .slice(0, 40) || 'Untitled doodle'
  );
}

export default async function handler(req, res) {
  res.setHeader('Content-Type', 'application/json');
  try {
    if (req.method === 'GET') {
      const items = (await all()).slice(0, MAX_ITEMS).map(({ id, title, src, at }) => ({ id, title, src, at }));
      res.setHeader('Cache-Control', 'public, s-maxage=5, stale-while-revalidate=30');
      return res.status(200).json({ items });
    }

    if (req.method === 'POST') {
      const body = typeof req.body === 'string' ? JSON.parse(req.body || '{}') : req.body || {};
      const image = String(body.image || '');
      const prefix = 'data:image/png;base64,';
      if (!image.startsWith(prefix)) return res.status(400).json({ error: 'Expected a PNG drawing.' });
      const bytes = Buffer.from(image.slice(prefix.length), 'base64');
      if (bytes.length < 100 || bytes.length > MAX_BYTES) return res.status(413).json({ error: 'Drawing is too large.' });
      if (bytes.readUInt32BE(0) !== 0x89504e47) return res.status(400).json({ error: 'Not a PNG.' });
      const title = cleanTitle(body.title);
      const id = crypto.randomBytes(6).toString('hex');
      const token = crypto.randomBytes(18).toString('hex');
      const at = Date.now();
      const pathname = `${PREFIX}${at.toString(36)}-${id}-${sha(token)}-${b64u(title)}.png`;
      const blob = await put(pathname, bytes, { access: 'public', contentType: 'image/png', addRandomSuffix: false });
      return res.status(201).json({ item: { id, title, src: blob.url, at }, token });
    }

    if (req.method === 'DELETE') {
      const id = String(req.query.id || '');
      const owner = String(req.headers['x-owner-token'] || '');
      const admin = String(req.headers['x-admin-key'] || '');
      const isAdmin = !!process.env.GALLERY_ADMIN_KEY && admin === process.env.GALLERY_ADMIN_KEY;
      const item = (await all()).find((x) => x.id === id);
      if (!item) return res.status(404).json({ error: 'Not found.' });
      if (!isAdmin && (!owner || sha(owner) !== item.hash))
        return res.status(403).json({ error: 'You can only delete your own drawings.' });
      await del(item.url);
      return res.status(200).json({ ok: true });
    }

    if (req.method === 'OPTIONS') return res.status(204).end();
    res.setHeader('Allow', 'GET, POST, DELETE');
    return res.status(405).json({ error: 'Method not allowed.' });
  } catch (e) {
    console.error(e);
    return res.status(500).json({ error: 'Gallery storage is not available.' });
  }
}
