import dynamic from 'next/dynamic';
import Image from 'next/image';
import Link from 'next/link';
import Nav from '@/components/Nav';
import Ticker from '@/components/Ticker';
import ServiceAlerts from '@/components/home/ServiceAlerts';
import LazyOnView from '@/components/LazyOnView';
import './home-v2.css';

export const metadata = {
  title: 'RaiLoversPK | Pakistan Railways Reviews, Train Journeys & Locomotives',
  description: 'Explore Pakistan Railways through independent train reviews, journey videos, locomotive profiles and railway stories from RaiLoversPK.',
  alternates: { canonical: 'https://therails.pk/' },
  keywords: ['Pakistan Railways', 'Pakistan train reviews', 'train journeys Pakistan', 'Pakistan railway locomotives', 'RaiLoversPK'],
  openGraph: {
    title: 'RaiLoversPK | Pakistan Railways Reviews & Journeys',
    description: 'Independent railway stories, train reviews, journey videos and locomotive profiles from Pakistan.',
    url: 'https://therails.pk/',
    siteName: 'RaiLoversPK',
    type: 'website',
    images: [{ url: 'https://therails.pk/og-image.webp', width: 1200, height: 630, alt: 'RaiLoversPK — Pakistan railway journeys and reviews' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'RaiLoversPK | Pakistan Railways Reviews & Journeys',
    description: 'Independent railway stories, train reviews, journey videos and locomotive profiles from Pakistan.',
    images: ['https://therails.pk/og-image.webp'],
  },
};

const LatestVlogsSection = dynamic(() => import('@/components/home/LatestVlogsSection'));
const TopRatedSection = dynamic(() => import('@/components/home/TopRatedSection'));
const RecentPostsSection = dynamic(() => import('@/components/home/RecentPostsSection'));

const STATS = [
  { num: '3M+', label: 'Video views' },
  { num: '10+', label: 'Train reviews' },
  { num: '7.5K', label: 'Subscribers' },
  { num: '7+', label: 'Years on track' },
];

const EXPLORE = [
  { icon: '🚆', number: '01', title: 'Train journeys', text: 'Ride along and discover the routes, stations and stories behind every journey.', href: '/trains', tone: 'journeys' },
  { icon: '★', number: '02', title: 'Honest reviews', text: 'Real-world train experiences, ratings and passenger-focused scorecards.', href: '/reviews', tone: 'reviews' },
  { icon: '⚙', number: '03', title: 'Locomotives', text: 'Get closer to the machines, engineering and technology powering the rails.', href: '/locomotives', tone: 'engines' },
  { icon: '◉', number: '04', title: 'Railway stories', text: 'News, heritage, updates and perspectives from Pakistan’s railway network.', href: '/blogs', tone: 'stories' },
];

export default function HomePage() {
  return (
    <main className="home-v2">
      <Nav />
      <ServiceAlerts />

      <section className="home-hero">
        <div className="home-hero-media">
          <Image src="/images/hero-bg.webp" alt="A train journey across Pakistan" fill priority sizes="100vw" quality={85} style={{ objectFit: 'cover' }} />
        </div>
        <div className="home-hero-shade" />
        <div className="home-hero-grid" aria-hidden="true" />
        <div className="home-hero-content">
          <div className="home-kicker"><span /> INDEPENDENT RAILWAY MEDIA · PAKISTAN</div>
          <p className="home-hero-overline">Every track has a story.</p>
          <h1>BEYOND<br />THE <em>TRACKS.</em></h1>
          <p className="home-hero-copy">Journeys worth remembering. Locomotives worth knowing. Stories that bring Pakistan’s railways closer to you.</p>
          <div className="home-hero-actions">
            <Link href="/trains" className="home-btn home-btn-primary">Explore the railways <span>↗</span></Link>
            <a href="https://www.youtube.com/@railoverspkofficial" target="_blank" rel="noopener noreferrer" className="home-btn home-btn-outline"><span className="home-play">▶</span> Watch on YouTube</a>
          </div>
          <div className="home-hero-foot"><span>R A I L O V E R S P K</span><span>PAKISTAN · 2026</span></div>
        </div>
        <div className="home-hero-index" aria-hidden="true">01 <i /> 04</div>
      </section>

      <div className="home-ticker"><Ticker /></div>

      <section className="home-intro home-wrap">
        <div className="home-intro-label"><span className="home-redline" /> THE WORLD OF RAILOVERS</div>
        <div className="home-intro-main">
          <h2>NOT JUST<br />A JOURNEY.<br /><span>A PASSION.</span></h2>
          <div className="home-intro-aside">
            <p>RaiLoversPK is where railway curiosity meets storytelling. From the rhythm of a long-distance express to the details inside a locomotive cab, we document the railway experience one story at a time.</p>
            <Link href="/about" className="home-text-link">Get to know us <span>↗</span></Link>
          </div>
        </div>
        <div className="home-stats">
          {STATS.map((stat, index) => <div className="home-stat" key={stat.label}><span className="home-stat-index">0{index + 1}</span><strong>{stat.num}</strong><small>{stat.label}</small></div>)}
        </div>
      </section>

      <section className="home-explore">
        <div className="home-wrap">
          <div className="home-section-top">
            <div><div className="home-intro-label"><span className="home-redline" /> FIND YOUR NEXT STORY</div><h2>EXPLORE THE<br /><span>RAILWAY WORLD.</span></h2></div>
            <p>From the big picture to the smallest detail — choose your track.</p>
          </div>
          <div className="home-explore-grid">
            {EXPLORE.map(item => <Link href={item.href} className={`home-explore-card ${item.tone}`} key={item.number}>
              <div className="home-card-top"><span>{item.number} / 04</span><span className="home-card-icon">{item.icon}</span></div>
              <div><h3>{item.title}</h3><p>{item.text}</p></div>
              <span className="home-card-arrow">↗</span>
            </Link>)}
          </div>
        </div>
      </section>

      <div className="home-video-section"><LazyOnView minHeight={480}><LatestVlogsSection /></LazyOnView></div>
      <div className="home-rank-section"><LazyOnView minHeight={420}><TopRatedSection /></LazyOnView></div>
      <div className="home-stories-section"><LazyOnView minHeight={560}><RecentPostsSection /></LazyOnView></div>

      <section className="home-community">
        <div className="home-community-inner">
          <div className="home-intro-label"><span className="home-redline" /> ALL ABOARD</div>
          <h2>THE RAILWAY<br /><em>STORY CONTINUES.</em></h2>
          <p>Follow the journeys, share your perspective and be part of the RaiLoversPK community.</p>
          <div className="home-hero-actions">
            <a href="https://www.youtube.com/@railoverspkofficial" target="_blank" rel="noopener noreferrer" className="home-btn home-btn-primary">Join us on YouTube <span>↗</span></a>
            <Link href="/contact" className="home-btn home-btn-outline">Work with us <span>↗</span></Link>
          </div>
        </div>
        <span className="home-community-mark" aria-hidden="true">RL</span>
      </section>
    </main>
  );
}
