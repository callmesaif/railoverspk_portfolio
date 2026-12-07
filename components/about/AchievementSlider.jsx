'use client';

import { useState } from 'react';

const ACHIEVEMENTS = [
  {
    date: '06 DEC 2026',
    number: '3M+',
    label: 'Views milestone',
    title: 'Three million views — and counting',
    description: 'The RaiLoversPK community crossed 3 million total video views. Every watch, share and kind comment helped make this milestone possible.',
    icon: '▶',
  },
  {
    date: '2024 — ONGOING',
    number: '04',
    label: 'Platforms',
    title: 'Railway stories across platforms',
    description: 'Train journeys, railway encounters and creator updates reach railfans through YouTube, Instagram, TikTok and Facebook.',
    icon: '◎',
  },
  {
    date: '2026',
    number: '01',
    label: 'Digital platform',
    title: 'TheRails.pk takes shape',
    description: 'A dedicated railway platform bringing train reviews, locomotive information, railway stories and useful resources together.',
    icon: '⌘',
  },
  {
    date: '2026 — IN DEVELOPMENT',
    number: '01',
    label: 'Android project',
    title: 'Taking RaiLoversPK to Android',
    description: 'A native Android app project is underway to make railway videos and the RaiLoversPK experience easier to access on mobile.',
    icon: '▣',
  },
];

export default function AchievementSlider() {
  const [active, setActive] = useState(0);
  const current = ACHIEVEMENTS[active];
  const previous = () => setActive((index) => (index - 1 + ACHIEVEMENTS.length) % ACHIEVEMENTS.length);
  const next = () => setActive((index) => (index + 1) % ACHIEVEMENTS.length);

  return (
    <section className="container about-achievements" aria-label="RaiLoversPK achievements">
      <div className="about-achievements-heading">
        <div>
          <div className="sec-label">Milestones & memories</div>
          <h2 className="sec-title">Achievements</h2>
        </div>
        <div className="about-slider-controls">
          <button type="button" onClick={previous} aria-label="Previous achievement">←</button>
          <span aria-live="polite">{String(active + 1).padStart(2, '0')} / {String(ACHIEVEMENTS.length).padStart(2, '0')}</span>
          <button type="button" onClick={next} aria-label="Next achievement">→</button>
        </div>
      </div>

      <div className="about-achievement-card" aria-live="polite">
        <div className="about-achievement-icon" aria-hidden="true">{current.icon}</div>
        <div className="about-achievement-copy">
          <div className="about-achievement-date">{current.date}</div>
          <div className="about-achievement-number">{current.number}</div>
          <div className="about-achievement-label">{current.label}</div>
          <h3>{current.title}</h3>
          <p>{current.description}</p>
        </div>
      </div>

      <div className="about-slider-dots" role="group" aria-label="Choose an achievement">
        {ACHIEVEMENTS.map((item, index) => (
          <button
            key={item.title}
            type="button"
            className={index === active ? 'is-active' : ''}
            onClick={() => setActive(index)}
            aria-label={`Show achievement ${index + 1}: ${item.title}`}
            aria-pressed={index === active}
          />
        ))}
      </div>
    </section>
  );
}
