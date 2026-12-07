import Image from 'next/image';
import Link from 'next/link';
import Nav from '@/components/Nav';
import AchievementSlider from '@/components/about/AchievementSlider';

const TAGS = [
  { label: 'Filmmaker', accent: true },
  { label: 'Train Reviewer', accent: true },
  { label: 'Pakistan Railways', accent: false },
  { label: 'Travel Blogger', accent: true },
  { label: 'YouTube Creator', accent: true },
  { label: 'Next.js Dev', accent: false },
];

const TIMELINE = [
  {
    date: '15 JAN 2024',
    title: 'RaiLoversPK officially takes shape',
    desc: 'The RaiLoversPK YouTube channel was created, giving a lifelong railway passion a dedicated home to share journeys, trains and railway moments.',
  },
  {
    date: '2024 — ONGOING',
    title: 'Railway stories reach more platforms',
    desc: 'The creator journey expanded beyond YouTube, sharing train journeys, travel experiences, railway encounters and technology with the railfan community across social platforms.',
  },
  {
    date: '2026',
    title: 'Building TheRails.pk',
    desc: 'The journey expanded into a dedicated digital railway platform, bringing train reviews, locomotive information, railway stories and useful resources together.',
  },
  {
    date: '05 DEC 2026',
    title: 'A connected railway platform',
    desc: 'RaiLoversPK continued documenting Pakistan Railways while developing TheRails.pk and a native Android app project — connecting video storytelling with digital railway resources.',
  },
  {
    date: '06 DEC 2026',
    title: '3 million views milestone',
    desc: 'RaiLoversPK crossed 3 million total video views — a major community milestone made possible by every viewer, subscriber, share and supporter.',
  },
];

export const metadata = {
  title: 'About | RaiLoversPK',
  description: 'Discover the RaiLoversPK journey, milestones and achievements — from railway videos to TheRails.pk and 3 million views.',
};

export default function AboutPage() {
  return (
    <main className="rl-page-v2 page-about" style={{ background: 'var(--bg)', color: 'var(--text)', minHeight: '100vh' }}>
      <Nav />

      <section className="container about-hero animate-in">
        <div className="about-portrait">
          <Image
            src="https://i.ibb.co/FkmQKpJq/portrait.jpg"
            alt="RaiLoversPK creator"
            fill
            priority
            sizes="(max-width: 768px) 100vw, 50vw"
            style={{ objectFit: 'cover' }}
          />
          <div className="about-portrait-badge">
            <span className="about-live-dot" />
            <div>
              <div className="about-badge-title">RaiLoversPK · Creator</div>
              <div className="about-badge-subtitle">Pakistan's Railway Vlogger</div>
            </div>
          </div>
        </div>

        <div className="about-intro">
          <div className="eyebrow"><span className="eyebrow-line" />The Story</div>
          <h1 className="font-display about-title">BORN ON<br />THE <span>TRACKS</span></h1>
          <p className="about-copy">
            I'm a filmmaker and railway enthusiast from Pakistan, documenting the soul of Pakistan Railways through cinematic video and honest reviews. What started as a passion for trains has grown into a community of millions of views and a digital railway platform.
          </p>
          <p className="about-copy">
            From memorable train journeys and railway encounters to locomotive stories and technology, RaiLoversPK is here to bring the world of railways closer to everyone.
          </p>
          <div className="about-tags">
            {TAGS.map(({ label, accent }) => (
              <span key={label} className={accent ? 'about-tag about-tag-accent' : 'about-tag'}>{label}</span>
            ))}
          </div>
          <Link href="/contact" className="btn-primary">Work With Me</Link>
        </div>
      </section>

      <section className="container about-timeline-section">
        <div className="about-section-heading">
          <div className="sec-label">The journey so far</div>
          <h2 className="sec-title">Timeline</h2>
          <p>Every milestone marks another step in bringing railway stories to the community.</p>
        </div>

        <div className="about-timeline">
          {TIMELINE.map(({ date, title, desc }, index) => (
            <article className="about-timeline-item" key={date}>
              <div className="about-timeline-marker">
                <span>{String(index + 1).padStart(2, '0')}</span>
              </div>
              <div className="about-timeline-date font-display">{date}</div>
              <div className="about-timeline-content">
                <h3>{title}</h3>
                <p>{desc}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <AchievementSlider />

      <style>{`
        .about-hero{display:grid;grid-template-columns:1fr 1fr;gap:5rem;align-items:center;padding:5rem 2.5rem}
        .about-portrait{position:relative;border-radius:28px;overflow:hidden;aspect-ratio:4/5;background:var(--bg2);border:1px solid var(--border)}
        .about-portrait-badge{position:absolute;bottom:20px;left:20px;right:20px;background:rgba(5,5,8,.82);backdrop-filter:blur(12px);border:1px solid var(--border2);border-radius:16px;padding:16px 20px;display:flex;align-items:center;gap:12px;color:#fff}
        .about-live-dot{width:8px;height:8px;border-radius:50%;background:var(--accent);flex-shrink:0;animation:about-pulse 1.4s ease-in-out infinite}
        .about-badge-title{font-size:11px;font-weight:800;letter-spacing:.08em;text-transform:uppercase}
        .about-badge-subtitle{font-size:10px;color:rgba(255,255,255,.62);margin-top:3px}
        .about-title{font-size:clamp(3rem,7vw,5.5rem);line-height:.9;text-transform:uppercase;margin:0 0 1.5rem}
        .about-title span{color:var(--accent)}
        .about-copy{font-size:14px;line-height:1.85;color:var(--muted);margin:0 0 1rem}
        .about-tags{display:flex;flex-wrap:wrap;gap:8px;margin:1.5rem 0 2rem}
        .about-tag{font-size:10px;font-weight:800;letter-spacing:.1em;text-transform:uppercase;padding:7px 14px;border-radius:100px;border:1px solid var(--border2);color:var(--muted)}
        .about-tag-accent{border-color:var(--accent-border);color:var(--accent);background:var(--accent-dim)}
        .about-timeline-section{padding:1rem 2.5rem 4rem}
        .about-section-heading{margin-bottom:1.5rem}
        .about-section-heading>p{font-size:13px;color:var(--muted);line-height:1.7;margin-top:12px}
        .about-timeline{position:relative}
        .about-timeline:before{content:'';position:absolute;left:19px;top:22px;bottom:22px;width:1px;background:var(--border2)}
        .about-timeline-item{position:relative;display:grid;grid-template-columns:40px 150px 1fr;gap:1.25rem;align-items:start;padding:1.5rem 0;border-bottom:1px solid var(--border)}
        .about-timeline-marker{width:40px;height:40px;border-radius:50%;display:grid;place-items:center;background:var(--bg2);border:1px solid var(--accent-border);color:var(--accent);font-size:10px;font-weight:900;z-index:1}
        .about-timeline-date{font-size:1.55rem;line-height:1.05;color:var(--accent);padding-top:5px}
        .about-timeline-content h3{font-size:15px;font-weight:800;margin:3px 0 7px}
        .about-timeline-content p{font-size:13px;line-height:1.75;color:var(--muted)}
        .about-achievements{padding:1rem 2.5rem 6rem}
        .about-achievements-heading{display:flex;align-items:end;justify-content:space-between;gap:1rem;margin-bottom:1.5rem}
        .about-slider-controls{display:flex;align-items:center;gap:12px;color:var(--muted);font-size:11px;font-weight:800;letter-spacing:.1em}
        .about-slider-controls button{width:42px;height:42px;border-radius:50%;border:1px solid var(--border2);background:var(--bg2);color:var(--text);font-size:20px;cursor:pointer;transition:.2s}
        .about-slider-controls button:hover{background:var(--accent);border-color:var(--accent);color:#fff}
        .about-achievement-card{min-height:270px;display:grid;grid-template-columns:130px 1fr;gap:2rem;align-items:center;padding:2.5rem;border-radius:28px;border:1px solid var(--border2);background:linear-gradient(135deg,var(--bg2),var(--bg3));}
        .about-achievement-icon{width:104px;height:104px;border-radius:28px;display:grid;place-items:center;background:var(--accent-dim);border:1px solid var(--accent-border);color:var(--accent);font-size:48px}
        .about-achievement-date{font-size:10px;font-weight:900;letter-spacing:.18em;color:var(--accent)}
        .about-achievement-number{font-family:'Bebas Neue','Bebas Neue Fallback','Arial Black',sans-serif;font-size:clamp(3.5rem,8vw,5.5rem);line-height:.95;margin-top:8px}
        .about-achievement-label{font-size:10px;font-weight:900;letter-spacing:.15em;text-transform:uppercase;color:var(--muted);margin:4px 0 14px}
        .about-achievement-copy h3{font-size:19px;font-weight:800;margin-bottom:8px}
        .about-achievement-copy p{max-width:680px;font-size:13px;line-height:1.75;color:var(--muted)}
        .about-slider-dots{display:flex;justify-content:center;gap:8px;margin-top:18px}
        .about-slider-dots button{width:8px;height:8px;border:0;border-radius:20px;background:var(--border2);padding:0;cursor:pointer;transition:width .2s,background .2s}
        .about-slider-dots button.is-active{width:28px;background:var(--accent)}
        @keyframes about-pulse{0%,100%{opacity:1}50%{opacity:.3}}
        @media(max-width:768px){
          .about-hero{grid-template-columns:1fr;gap:2rem;padding:3rem 1.25rem}
          .about-portrait{max-height:560px}
          .about-timeline-section{padding:0 1.25rem 3rem}
          .about-timeline-item{grid-template-columns:34px 1fr;gap:0 12px;padding:1.25rem 0}
          .about-timeline-marker{width:32px;height:32px;font-size:9px;grid-row:1/3}
          .about-timeline:before{left:15px}
          .about-timeline-date{font-size:1.35rem;padding-top:0}
          .about-timeline-content{grid-column:2;margin-top:8px}
          .about-achievements{padding:0 1.25rem 4rem}
          .about-achievements-heading{align-items:center}
          .about-achievement-card{grid-template-columns:1fr;gap:1.25rem;padding:1.5rem;min-height:0}
          .about-achievement-icon{width:68px;height:68px;border-radius:20px;font-size:32px}
        }
        @media(prefers-reduced-motion:reduce){.about-live-dot{animation:none}.about-slider-controls button,.about-slider-dots button{transition:none}}
      `}</style>
    </main>
  );
}
