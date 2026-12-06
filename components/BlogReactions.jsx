'use client';

import { useEffect, useMemo, useState } from 'react';
import {
  collection, deleteDoc, doc, onSnapshot, serverTimestamp, setDoc,
} from 'firebase/firestore';
import { db } from '@/lib/firebase';

const REACTIONS = [
  { type: 'like', emoji: '👍', label: 'Like' },
  { type: 'love', emoji: '❤️', label: 'Love' },
  { type: 'care', emoji: '🤗', label: 'Care' },
  { type: 'haha', emoji: '😂', label: 'Haha' },
  { type: 'wow', emoji: '😮', label: 'Wow' },
  { type: 'sad', emoji: '😢', label: 'Sad' },
  { type: 'angry', emoji: '😡', label: 'Angry' },
];

function getVisitorId() {
  const key = 'railoverspk_reaction_visitor';
  let id = window.localStorage.getItem(key);
  if (!id) {
    id = window.crypto?.randomUUID?.()
      || `visitor_${Date.now()}_${Math.random().toString(36).slice(2)}`;
    window.localStorage.setItem(key, id);
  }
  return id;
}

export default function BlogReactions({ postId }) {
  const [visitorId, setVisitorId] = useState('');
  const [reactions, setReactions] = useState([]);
  const [pickerOpen, setPickerOpen] = useState(false);
  const [saving, setSaving] = useState(false);
  const [loadError, setLoadError] = useState(false);

  useEffect(() => {
    try { setVisitorId(getVisitorId()); }
    catch { setLoadError(true); }
  }, []);

  useEffect(() => {
    if (!postId) return;
    const reactionsRef = collection(db, 'posts', postId, 'reactions');
    const unsubscribe = onSnapshot(reactionsRef, (snapshot) => {
      setReactions(snapshot.docs.map((item) => ({ id: item.id, ...item.data() })));
      setLoadError(false);
    }, () => setLoadError(true));
    return unsubscribe;
  }, [postId]);

  const selected = useMemo(
    () => reactions.find((reaction) => reaction.id === visitorId)?.type || null,
    [reactions, visitorId],
  );
  const counts = useMemo(() => reactions.reduce((all, reaction) => {
    if (REACTIONS.some((item) => item.type === reaction.type)) {
      all[reaction.type] = (all[reaction.type] || 0) + 1;
    }
    return all;
  }, {}), [reactions]);
  const selectedReaction = REACTIONS.find((reaction) => reaction.type === selected) || REACTIONS[0];

  async function chooseReaction(type) {
    if (!visitorId || saving) return;
    setSaving(true);
    setPickerOpen(false);
    const reactionRef = doc(db, 'posts', postId, 'reactions', visitorId);
    try {
      if (selected === type) {
        await deleteDoc(reactionRef);
      } else {
        await setDoc(reactionRef, { type, createdAt: serverTimestamp() });
      }
    } catch {
      setLoadError(true);
    } finally {
      setSaving(false);
    }
  }

  const total = Object.values(counts).reduce((sum, count) => sum + count, 0);

  return (
    <section className="rl-reactions" aria-label="Post reactions">
      <div className="rl-reactions-top">
        <div>
          <span className="rl-reactions-eyebrow">Your reaction</span>
          <h2>What do you think?</h2>
        </div>
        {total > 0 && <span className="rl-reactions-total">{total.toLocaleString()} {total === 1 ? 'reaction' : 'reactions'}</span>}
      </div>

      <div className="rl-reactions-controls">
        <button
          type="button"
          className={`rl-reaction-main${selected ? ' is-selected' : ''}`}
          onClick={() => chooseReaction(selected || 'like')}
          disabled={!visitorId || saving}
          aria-label={selected ? `Remove your ${selectedReaction.label} reaction` : 'Like this post'}
        >
          <span className="rl-reaction-main-emoji">{selected ? selectedReaction.emoji : '👍'}</span>
          {saving ? 'Saving…' : selected ? selectedReaction.label : 'Like'}
        </button>

        <div className="rl-reaction-picker-wrap">
          <button
            type="button"
            className="rl-reaction-more"
            onClick={() => setPickerOpen((open) => !open)}
            aria-expanded={pickerOpen}
            aria-label="Choose an emoji reaction"
            disabled={!visitorId || saving}
          >
            ☺ <span>React</span>
          </button>
          {pickerOpen && (
            <div className="rl-reaction-picker" role="group" aria-label="Choose your reaction">
              {REACTIONS.map((reaction) => (
                <button
                  type="button"
                  key={reaction.type}
                  title={reaction.label}
                  aria-label={reaction.label}
                  className={selected === reaction.type ? 'is-selected' : ''}
                  onClick={() => chooseReaction(reaction.type)}
                >
                  {reaction.emoji}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {total > 0 && (
        <div className="rl-reaction-summary" aria-label="Reaction breakdown">
          {REACTIONS.filter((reaction) => counts[reaction.type]).map((reaction) => (
            <span key={reaction.type} title={reaction.label} className={selected === reaction.type ? 'is-mine' : ''}>
              <span>{reaction.emoji}</span> {counts[reaction.type]}
            </span>
          ))}
        </div>
      )}
      {loadError && <p className="rl-reactions-note">Reactions are temporarily unavailable. Please try again.</p>}

      <style>{`
        .rl-reactions{position:relative;margin:2rem 0;padding:20px 22px;border:1px solid var(--border);border-radius:20px;background:var(--bg2);font-family:'Inter',sans-serif}
        .rl-reactions-top{display:flex;align-items:flex-end;justify-content:space-between;gap:12px;margin-bottom:16px}
        .rl-reactions-eyebrow{display:block;margin-bottom:5px;color:var(--accent);font-size:9px;font-weight:900;letter-spacing:.18em;text-transform:uppercase}
        .rl-reactions-top h2{margin:0;color:var(--text);font-size:16px;font-weight:800}
        .rl-reactions-total{color:var(--muted);font-size:11px;font-weight:700;white-space:nowrap}
        .rl-reactions-controls{display:flex;align-items:center;gap:9px}
        .rl-reaction-main,.rl-reaction-more{display:inline-flex;align-items:center;justify-content:center;gap:8px;min-height:42px;padding:0 16px;border:1px solid var(--border2);border-radius:999px;background:var(--bg);color:var(--text);font:700 12px 'Inter',sans-serif;cursor:pointer;transition:background .18s,border-color .18s,transform .18s}
        .rl-reaction-main:hover,.rl-reaction-more:hover{border-color:var(--accent);transform:translateY(-1px)}
        .rl-reaction-main.is-selected{color:var(--accent);background:var(--accent-dim);border-color:var(--accent-border)}
        .rl-reaction-main-emoji{font-size:18px;line-height:1}
        .rl-reaction-picker-wrap{position:relative}
        .rl-reaction-more{color:var(--muted)}
        .rl-reaction-picker{position:absolute;z-index:5;left:0;bottom:calc(100% + 10px);display:flex;gap:5px;padding:8px;border:1px solid var(--border2);border-radius:999px;background:var(--bg2);box-shadow:0 12px 35px rgba(0,0,0,.28);animation:rlReactionIn .16s ease-out}
        .rl-reaction-picker button{display:grid;place-items:center;width:38px;height:38px;border:0;border-radius:50%;background:transparent;font-size:23px;cursor:pointer;transition:transform .15s,background .15s}
        .rl-reaction-picker button:hover,.rl-reaction-picker button.is-selected{background:var(--accent-dim);transform:translateY(-5px) scale(1.12)}
        .rl-reaction-summary{display:flex;flex-wrap:wrap;gap:7px;margin-top:14px}
        .rl-reaction-summary span{display:inline-flex;align-items:center;gap:5px;padding:5px 9px;border:1px solid var(--border);border-radius:999px;background:var(--bg);color:var(--muted);font-size:11px;font-weight:700}
        .rl-reaction-summary span.is-mine{border-color:var(--accent-border);background:var(--accent-dim);color:var(--text)}
        .rl-reaction-summary span span{padding:0;border:0;background:none;font-size:14px}
        .rl-reactions-note{margin:10px 0 0;color:#f97070;font-size:11px}
        @keyframes rlReactionIn{from{opacity:0;transform:translateY(6px) scale(.96)}to{opacity:1;transform:translateY(0) scale(1)}}
        @media(max-width:520px){.rl-reactions{padding:16px}.rl-reactions-top{align-items:flex-start;flex-direction:column;gap:5px}.rl-reaction-picker{left:auto;right:0;gap:2px;padding:6px}.rl-reaction-picker button{width:34px;height:34px;font-size:20px}}
        @media(prefers-reduced-motion:reduce){.rl-reaction-picker,.rl-reaction-picker button,.rl-reaction-main,.rl-reaction-more{animation:none;transition:none}}
      `}</style>
    </section>
  );
}
