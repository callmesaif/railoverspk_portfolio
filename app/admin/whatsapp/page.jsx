'use client';

import { useEffect, useMemo, useState } from 'react';
import { collection, onSnapshot } from 'firebase/firestore';
import { db } from '@/lib/firebase';

const CHANNEL_URL = 'https://whatsapp.com/channel/0029VbDjTc17YSd5HM7rzp1M';
const STORAGE_KEY = 'rlpk_whatsapp_channel_drafts_v1';
const SITE_URL = 'https://therails.pk';

function makePostText(title, message, url) {
  const cleanTitle = title.trim();
  const cleanMessage = message.trim();
  return [
    cleanTitle ? `🚆 *${cleanTitle}*` : '',
    cleanMessage,
    url.trim(),
    '',
    'Follow RaiLoversPK for more railway updates!',
    CHANNEL_URL,
    '',
    '#RaiLoversPK #PakistanRailways #RailwayUpdates',
  ].filter(Boolean).join('\n');
}

export default function WhatsAppPublishingHub() {
  const [posts, setPosts] = useState([]);
  const [title, setTitle] = useState('');
  const [message, setMessage] = useState('');
  const [url, setUrl] = useState(SITE_URL);
  const [drafts, setDrafts] = useState([]);
  const [selectedPost, setSelectedPost] = useState('');
  const [notice, setNotice] = useState('');

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
      if (Array.isArray(saved)) setDrafts(saved);
    } catch { setDrafts([]); }

    const unsubscribe = onSnapshot(collection(db, 'posts'), snapshot => {
      setPosts(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })).filter(post => post.published));
    }, () => setPosts([]));
    return () => unsubscribe();
  }, []);

  const preview = useMemo(() => makePostText(title, message, url), [title, message, url]);

  function persist(next) {
    setDrafts(next);
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(next)); }
    catch { setNotice('Could not save drafts in this browser.'); }
  }

  function loadPost(id) {
    const post = posts.find(item => item.id === id);
    if (!post) return;
    const slug = post.slug || post.id;
    setTitle(post.title || '');
    setMessage((post.excerpt || post.description || post.summary || '').toString());
    setUrl(`${SITE_URL}/blogs/${slug}`);
    setSelectedPost(id);
    setNotice('Published post loaded into the composer.');
  }

  function saveDraft() {
    if (!title.trim() && !message.trim()) {
      setNotice('Add a title or message before saving.');
      return;
    }
    const draft = { id: `${Date.now()}`, title, message, url, updatedAt: new Date().toISOString() };
    persist([draft, ...drafts].slice(0, 50));
    setNotice('Draft saved on this device.');
  }

  async function copyText(text = preview) {
    try {
      await navigator.clipboard.writeText(text);
      setNotice('Post copied. Open your WhatsApp Channel and paste it there.');
    } catch {
      setNotice('Clipboard access was blocked. Select the preview and copy it manually.');
    }
  }

  function openSaved(draft) {
    setTitle(draft.title || '');
    setMessage(draft.message || '');
    setUrl(draft.url || SITE_URL);
    setNotice('Draft loaded.');
  }

  const panel = { background: 'rgba(13,17,27,.82)', border: '1px solid rgba(255,255,255,.1)', borderRadius: 18, padding: 22 };
  const input = { width: '100%', boxSizing: 'border-box', background: '#090d16', color: '#fff', border: '1px solid rgba(255,255,255,.14)', borderRadius: 10, padding: '12px 14px', font: 'inherit', outlineColor: '#25D366' };
  const label = { display: 'block', fontSize: 11, fontWeight: 800, letterSpacing: '.12em', textTransform: 'uppercase', color: 'rgba(255,255,255,.58)', marginBottom: 8 };
  const button = { border: 0, borderRadius: 999, padding: '11px 17px', background: '#25D366', color: '#062b16', fontWeight: 900, cursor: 'pointer', textDecoration: 'none', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', fontSize: 12 };

  return (
    <div className="gl-page" style={{ maxWidth: 1050 }}>
      <header className="gl-head">
        <div className="gl-eyebrow">Audience &amp; publishing</div>
        <h1 className="gl-h1">WhatsApp Channel Hub</h1>
        <p className="gl-sub">Prepare, save and publish RaiLoversPK updates with a simple copy-and-post workflow.</p>
      </header>

      <section style={{ ...panel, marginBottom: 20, display: 'flex', gap: 16, alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap' }}>
        <div>
          <div style={{ color: '#25D366', fontSize: 11, fontWeight: 900, letterSpacing: '.14em', textTransform: 'uppercase', marginBottom: 7 }}>Connected destination</div>
          <div style={{ color: '#fff', fontWeight: 800 }}>RaiLoversPK WhatsApp Channel</div>
          <div style={{ color: 'rgba(255,255,255,.48)', fontSize: 12, marginTop: 5 }}>Channel link is configured. Publishing still requires your confirmation inside WhatsApp.</div>
        </div>
        <a href={CHANNEL_URL} target="_blank" rel="noopener noreferrer" style={button}>Open Channel ↗</a>
      </section>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,390px),1fr))', gap: 20 }}>
        <section style={panel}>
          <h2 style={{ color: '#fff', fontSize: 20, margin: '0 0 18px' }}>Create channel update</h2>
          <div style={{ marginBottom: 16 }}>
            <label style={label} htmlFor="source-post">Start from a published blog (optional)</label>
            <select id="source-post" value={selectedPost} onChange={e => loadPost(e.target.value)} style={input}>
              <option value="">Choose a published post…</option>
              {posts.map(post => <option key={post.id} value={post.id}>{post.title || 'Untitled post'}</option>)}
            </select>
          </div>
          <div style={{ marginBottom: 16 }}>
            <label style={label} htmlFor="wa-title">Post title</label>
            <input id="wa-title" value={title} onChange={e => setTitle(e.target.value)} placeholder="e.g. New railway update" style={input} />
          </div>
          <div style={{ marginBottom: 16 }}>
            <label style={label} htmlFor="wa-message">Message</label>
            <textarea id="wa-message" value={message} onChange={e => setMessage(e.target.value)} rows={7} placeholder="Write a short, engaging update for your followers…" style={{ ...input, resize: 'vertical', lineHeight: 1.6 }} />
          </div>
          <div style={{ marginBottom: 18 }}>
            <label style={label} htmlFor="wa-url">Website link</label>
            <input id="wa-url" type="url" value={url} onChange={e => setUrl(e.target.value)} placeholder="https://therails.pk/…" style={input} />
          </div>
          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
            <button type="button" onClick={saveDraft} style={{ ...button, background: 'rgba(255,255,255,.1)', color: '#fff' }}>Save draft</button>
            <button type="button" onClick={() => copyText()} style={button}>Copy post</button>
            <a href={CHANNEL_URL} target="_blank" rel="noopener noreferrer" style={{ ...button, background: '#128C7E', color: '#fff' }}>Open WhatsApp ↗</a>
          </div>
          {notice && <p role="status" style={{ color: '#9de8b8', fontSize: 12, margin: '14px 0 0' }}>{notice}</p>}
        </section>

        <section style={panel}>
          <h2 style={{ color: '#fff', fontSize: 20, margin: '0 0 8px' }}>Live preview</h2>
          <p style={{ color: 'rgba(255,255,255,.45)', fontSize: 12, margin: '0 0 14px' }}>Review the formatting before copying it to WhatsApp.</p>
          <pre style={{ whiteSpace: 'pre-wrap', overflowWrap: 'anywhere', background: '#07110d', border: '1px solid rgba(37,211,102,.2)', borderRadius: 12, padding: 16, color: '#e6fff0', font: '13px/1.7 Inter, sans-serif', minHeight: 240 }}>{preview}</pre>
          <div style={{ color: 'rgba(255,255,255,.45)', fontSize: 12, lineHeight: 1.6 }}>
            Note: WhatsApp does not provide a supported public API for automatically publishing Channel updates. This hub prepares the post and opens your Channel; you remain in control of the final publish action.
          </div>
        </section>
      </div>

      <section style={{ ...panel, marginTop: 20 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', gap: 12, alignItems: 'center', marginBottom: 14 }}>
          <h2 style={{ color: '#fff', fontSize: 20, margin: 0 }}>Saved drafts <span style={{ color: 'rgba(255,255,255,.4)', fontSize: 13 }}>({drafts.length})</span></h2>
          <button type="button" onClick={() => persist([])} disabled={!drafts.length} style={{ ...button, background: 'rgba(255,255,255,.08)', color: '#ddd', opacity: drafts.length ? 1 : .4 }}>Clear drafts</button>
        </div>
        {drafts.length === 0 ? <p style={{ color: 'rgba(255,255,255,.45)', fontSize: 13 }}>No drafts saved on this device yet.</p> : (
          <div style={{ display: 'grid', gap: 10 }}>
            {drafts.map(draft => (
              <article key={draft.id} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12, flexWrap: 'wrap', borderTop: '1px solid rgba(255,255,255,.08)', paddingTop: 12 }}>
                <div style={{ minWidth: 0, flex: 1 }}>
                  <div style={{ color: '#fff', fontWeight: 700 }}>{draft.title || 'Untitled update'}</div>
                  <div style={{ color: 'rgba(255,255,255,.42)', fontSize: 11, marginTop: 4 }}>{new Date(draft.updatedAt).toLocaleString()} · {(draft.message || '').slice(0, 90)}</div>
                </div>
                <div style={{ display: 'flex', gap: 8 }}>
                  <button type="button" onClick={() => openSaved(draft)} style={{ ...button, background: 'rgba(255,255,255,.1)', color: '#fff' }}>Edit</button>
                  <button type="button" onClick={() => copyText(makePostText(draft.title || '', draft.message || '', draft.url || SITE_URL))} style={button}>Copy</button>
                  <button type="button" aria-label="Delete draft" onClick={() => persist(drafts.filter(item => item.id !== draft.id))} style={{ ...button, background: 'rgba(249,112,112,.16)', color: '#ff9a9a' }}>Delete</button>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
