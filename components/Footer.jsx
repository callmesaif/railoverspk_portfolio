'use client';
import Link from 'next/link';
import Image from 'next/image';
import dynamic from 'next/dynamic';
import LazyOnView from '@/components/LazyOnView';

// Loaded (with the Firebase SDK) only when the footer is about to scroll into view
const PageViewsBadge = dynamic(() => import('@/components/PageViewsBadge'));

const NAV_LINKS = [
  { href: '/',            label: 'Home'        },
  { href: '/about',       label: 'About'       },
  { href: '/trains',      label: 'Trains'      },
  { href: '/reviews',     label: 'Reviews'     },
  { href: '/blogs',       label: 'Blog'        },
  { href: '/contact',     label: 'Contact'     },
  { href: '/locomotives', label: 'Locomotives' },
  { href: '/donate',      label: 'Donate'      },
];

const SOCIALS = [
  { label: 'YouTube',   href: 'https://www.youtube.com/@railoverspkofficial', color: '#ff0000',
    icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.4.6A3 3 0 0 0 .5 6.2 31 31 0 0 0 0 12a31 31 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.6 9.4.6 9.4.6s7.5 0 9.4-.6a3 3 0 0 0 2.1-2.1A31 31 0 0 0 24 12a31 31 0 0 0-.5-5.8zM9.7 15.5V8.5l6.3 3.5-6.3 3.5z"/></svg> },
  { label: 'Instagram', href: 'https://instagram.com/realinventivecadet', color: '#e1306c',
    icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.2c3.2 0 3.6 0 4.9.1 3.3.1 4.8 1.7 4.9 4.9.1 1.3.1 1.6.1 4.8 0 3.2 0 3.6-.1 4.8-.1 3.2-1.7 4.8-4.9 4.9-1.3.1-1.6.1-4.9.1-3.2 0-3.6 0-4.8-.1-3.3-.1-4.8-1.7-4.9-4.9C2.2 15.6 2.2 15.2 2.2 12c0-3.2 0-3.6.1-4.8C2.4 3.9 4 2.3 7.2 2.3c1.2-.1 1.6-.1 4.8-.1zM12 0C8.7 0 8.3 0 7.1.1 2.7.3.3 2.7.1 7.1.0 8.3 0 8.7 0 12c0 3.3 0 3.7.1 4.9.2 4.4 2.6 6.8 7 7C8.3 24 8.7 24 12 24c3.3 0 3.7 0 4.9-.1 4.4-.2 6.8-2.6 7-7 .1-1.2.1-1.6.1-4.9 0-3.3 0-3.7-.1-4.9C23.7 2.7 21.3.3 16.9.1 15.7 0 15.3 0 12 0zm0 5.8a6.2 6.2 0 1 0 0 12.4A6.2 6.2 0 0 0 12 5.8zm0 10.2a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.4-11.8a1.4 1.4 0 1 0 0 2.8 1.4 1.4 0 0 0 0-2.8z"/></svg> },
  { label: 'Facebook',  href: 'https://www.facebook.com/railoverspk', color: '#1877f2',
    icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M22.675 0H1.325C.593 0 0 .593 0 1.326v21.348C0 23.407.593 24 1.325 24h11.495v-9.294H9.691v-3.622h3.129V8.413c0-3.1 1.893-4.788 4.659-4.788 1.325 0 2.463.099 2.794.143v3.24l-1.918.001c-1.504 0-1.795.715-1.795 1.763v2.313h3.587l-.467 3.622h-3.12V24h6.108C23.407 24 24 23.407 24 22.674V1.326C24 .593 23.407 0 22.675 0z"/></svg> },
  { label: 'Twitter',   href: 'https://twitter.com/railoverspk', color: '#1da1f2',
    icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M22.46 6.011c-.77.342-1.598.572-2.468.676a4.316 4.316 0 0 0 1.892-2.382 8.61 8.61 0 0 1-2.732 1.044 4.298 4.298 0 0 0-7.326 3.92 12.197 12.197 0 0 1-8.854-4.49 4.289 4.289 0 0 0 1.33 5.742 4.266 4.266 0 0 1-1.947-.538v.055a4.3 4.3 0 0 0 3.445 4.213 4.303 4.303 0 0 1-1.94.074 4.302 4.302 0 0 0 4.016 2.98A8.61 8.61 0 0 1 2 19.54a12.147 12.147 0 0 0 6.598 1.933c7.917 0 12.244-6.56 12.244-12.244 0-.187-.004-.373-.012-.558a8.74 8.74 0 0 0 2.143-2.227l.001-.001z"/></svg> },
];

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="rl-footer">
      <div className="rl-footer-inner">
        <div className="rl-footer-top">
          <div className="rl-footer-left">
            <Link href="/" style={{ textDecoration: 'none', display: 'inline-flex', alignItems: 'center' }}>
              <Image src="/railoverspk_logo.webp" alt="RaiLoversPK" width={64} height={64} style={{ objectFit: 'contain' }} />
            </Link>
            <p style={{ fontSize: '13px', lineHeight: 1.7, color: 'var(--muted)', margin: 0 }}>
              Documenting the soul of Pakistan Railways through cinematic vision and modern storytelling.
            </p>
            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
              {SOCIALS.map(({ label, href, icon, color }) => (
                <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label}
                  style={{ width: '38px', height: '38px', borderRadius: '10px', border: '1px solid var(--border2)', background: 'transparent', color: 'var(--muted)', display: 'flex', alignItems: 'center', justifyContent: 'center', textDecoration: 'none', transition: 'all 0.2s' }}
                  onMouseEnter={e => { e.currentTarget.style.color = color; e.currentTarget.style.borderColor = color + '55'; e.currentTarget.style.background = color + '18'; }}
                  onMouseLeave={e => { e.currentTarget.style.color = 'var(--muted)'; e.currentTarget.style.borderColor = 'var(--border2)'; e.currentTarget.style.background = 'transparent'; }}
                >{icon}</a>
              ))}

            </div>
            <a className="rl-footer-whatsapp" href="https://whatsapp.com/channel/0029VbDjTc17YSd5HM7rzp1M" target="_blank" rel="noopener noreferrer" aria-label="Join the RaiLoversPK WhatsApp Channel">
              <span className="rl-footer-whatsapp-icon" aria-hidden="true">
                <svg viewBox="0 0 32 32" width="22" height="22" fill="currentColor">
                  <path d="M16.04 3C8.88 3 3.05 8.82 3.05 15.98c0 2.28.6 4.5 1.74 6.47L3 29l6.72-1.76a13 13 0 0 0 6.32 1.62h.01c7.16 0 12.99-5.82 12.99-12.98A12.9 12.9 0 0 0 25.24 6.7 12.9 12.9 0 0 0 16.04 3Zm0 23.66h-.01a10.8 10.8 0 0 1-5.5-1.5l-.4-.24-3.99 1.05 1.07-3.89-.26-.4a10.76 10.76 0 1 1 9.09 4.98Zm5.9-8.07c-.32-.16-1.88-.93-2.17-1.03-.29-.1-.5-.16-.71.16-.21.32-.82 1.03-1 1.24-.18.21-.37.24-.69.08-.32-.16-1.35-.5-2.57-1.6-.95-.85-1.6-1.9-1.78-2.22-.18-.32-.02-.49.14-.65.14-.14.32-.37.48-.55.16-.18.21-.32.32-.53.1-.21.05-.4-.03-.56-.08-.16-.71-1.72-.98-2.35-.26-.62-.52-.54-.71-.55h-.61c-.21 0-.56.08-.85.4-.29.32-1.11 1.08-1.11 2.64s1.14 3.06 1.3 3.27c.16.21 2.23 3.4 5.4 4.77.75.32 1.34.52 1.8.66.76.24 1.45.21 2 .13.61-.09 1.88-.77 2.14-1.51.26-.74.26-1.37.18-1.51-.08-.13-.29-.21-.61-.37Z"/>
                </svg>
              </span>
              <span className="rl-footer-whatsapp-copy">
                <strong>Join our WhatsApp Channel</strong>
                <small>Railway updates, stories &amp; videos</small>
              </span>
              <span className="rl-footer-whatsapp-arrow" aria-hidden="true">↗</span>
            </a>
          </div>

          <div className="rl-footer-nav-cols">
            <div>
              <div style={{ fontSize: '9px', fontWeight: 900, letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--muted2)', marginBottom: '1rem' }}>Pages</div>
              {NAV_LINKS.slice(0, 4).map(({ href, label }) => (
                <Link key={href} href={href} style={{ display: 'block', fontSize: '13px', fontWeight: 500, color: 'var(--muted)', textDecoration: 'none', marginBottom: '0.75rem', transition: 'color 0.2s' }}
                  onMouseEnter={e => e.currentTarget.style.color = 'var(--text)'}
                  onMouseLeave={e => e.currentTarget.style.color = 'var(--muted)'}
                >{label}</Link>
              ))}
            </div>
            <div>
              <div style={{ fontSize: '9px', fontWeight: 900, letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--muted2)', marginBottom: '1rem' }}>More</div>
              {NAV_LINKS.slice(4).map(({ href, label }) => (
                <Link key={href} href={href} style={{ display: 'block', fontSize: '13px', fontWeight: 500, color: 'var(--muted)', textDecoration: 'none', marginBottom: '0.75rem', transition: 'color 0.2s' }}
                  onMouseEnter={e => e.currentTarget.style.color = 'var(--text)'}
                  onMouseLeave={e => e.currentTarget.style.color = 'var(--muted)'}
                >{label}</Link>
              ))}
              <Link href="/privacy" style={{ display: 'block', fontSize: '13px', fontWeight: 500, color: 'var(--muted)', textDecoration: 'none', marginBottom: '0.75rem' }}>Privacy</Link>
              <Link href="/terms"   style={{ display: 'block', fontSize: '13px', fontWeight: 500, color: 'var(--muted)', textDecoration: 'none', marginBottom: '0.75rem' }}>Terms</Link>
              <Link href="/refunds" style={{ display: 'block', fontSize: '13px', fontWeight: 500, color: 'var(--muted)', textDecoration: 'none', marginBottom: '0.75rem' }}>Refund Policy</Link>
              <Link href="/cookies" style={{ display: 'block', fontSize: '13px', fontWeight: 500, color: 'var(--muted)', textDecoration: 'none', marginBottom: '0.75rem' }}>Cookie Policy</Link>
              <button type="button" onClick={() => window.dispatchEvent(new Event('rlpk:open-cookie-settings'))} style={{ display: 'block', fontSize: '13px', fontWeight: 500, color: 'var(--muted)', background: 'none', border: 0, padding: 0, marginBottom: '0.75rem', cursor: 'pointer', textAlign: 'left' }}>Cookie settings</button>
            </div>
          </div>
        </div>

        {/* Page Views Section */}
        <LazyOnView minHeight={64} rootMargin="300px"><PageViewsBadge /></LazyOnView>

        <div className="rl-footer-bottom">
          <span style={{ fontSize: '11px', fontWeight: 600, color: 'var(--muted2)' }}>© {year} RaiLoversPK. All rights reserved.</span>
          <span style={{ fontSize: '11px', fontWeight: 600, color: 'var(--muted2)' }}>Built with Next.js + Firebase</span>
        </div>
      </div>
    </footer>
  );
}