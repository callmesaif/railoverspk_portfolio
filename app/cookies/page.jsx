import Nav from '@/components/Nav';
import Link from 'next/link';

export const metadata = {
  title: 'Cookie Policy — RaiLoversPK',
  description: 'Learn how RaiLoversPK uses essential storage, analytics and advertising technologies, and how to manage your preferences.',
};

const LAST_UPDATED = 'December 8, 2026';

const sectionStyle = { marginBottom: '2rem' };
const headingStyle = { fontFamily: "'Bebas Neue', sans-serif", fontSize: '1.55rem', letterSpacing: '0.04em', marginBottom: '0.65rem', color: 'var(--text)' };
const bodyStyle = { fontSize: '14px', lineHeight: 1.85, color: 'var(--muted)' };
const listStyle = { paddingLeft: '1.4rem', marginTop: '0.65rem', display: 'grid', gap: '0.5rem' };

function Section({ title, children }) {
  return <section style={sectionStyle}><h2 style={headingStyle}>{title}</h2><div style={bodyStyle}>{children}</div></section>;
}

export default function CookiesPage() {
  return (
    <main style={{ background: 'var(--bg)', color: 'var(--text)', minHeight: '100vh' }}>
      <Nav />
      <header className="container" style={{ padding: '4rem 2.5rem 2rem' }}>
        <div className="eyebrow"><span className="eyebrow-line" /> LEGAL</div>
        <h1 className="font-display" style={{ fontSize: 'clamp(3rem, 8vw, 6rem)', lineHeight: 0.9, marginBottom: '1rem' }}>
          COOKIE <span style={{ color: 'var(--accent)' }}>POLICY</span>
        </h1>
        <p style={{ fontSize: '11px', color: 'var(--muted)', fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase' }}>Last updated: {LAST_UPDATED}</p>
      </header>

      <article className="container" style={{ maxWidth: '820px', padding: '0 2.5rem 5rem' }}>
        <div style={{ height: 1, background: 'var(--border)', margin: '1.5rem 0 2rem' }} />
        <Section title="1. About this policy">
          This Cookie Policy explains how RaiLoversPK uses cookies and similar technologies, including browser local storage and third-party scripts, when you visit therails.pk. It should be read together with our <Link href="/privacy" style={{ color: 'var(--accent)' }}>Privacy Policy</Link>.
        </Section>
        <Section title="2. What are cookies and similar technologies?">
          Cookies are small text files stored by your browser. Similar technologies, such as local storage and scripts, can also store information on or access information from your device. This policy uses the word “cookies” as a convenient umbrella term for these technologies.
        </Section>
        <Section title="3. Technologies we use">
          <ul style={listStyle}>
            <li><strong>Essential preferences:</strong> We use browser local storage to remember your selected light/dark theme and your cookie-consent choices. These preferences help the site remember settings you have requested.</li>
            <li><strong>Analytics — optional:</strong> If you accept analytics, we load Google Analytics (measurement ID G-W5QBJSXND1), Microsoft Clarity (project ID zqg09vbkll), Vercel Speed Insights, and our first-party page-view counter. These help us understand visits, user interactions and site performance. Microsoft Clarity may collect interaction data such as clicks, scrolling and session recordings, subject to its privacy controls.</li>
            <li><strong>Advertising — optional:</strong> If you enable marketing in Cookie Settings, we load Google AdSense (publisher ID ca-pub-8566339481152239). Google and its partners may use cookies or similar technologies to serve, personalize, limit, and measure ads, subject to your settings and applicable Google policies.</li>
            <li><strong>Third-party links and media:</strong> Our pages may link to YouTube and other third-party websites. Opening those sites means their own privacy and cookie practices apply. We currently link to YouTube videos rather than automatically embedding a YouTube player on the homepage.</li>
          </ul>
        </Section>
        <Section title="4. Your choices">
          Essential preferences are used to remember basic site settings. Optional analytics and advertising are off unless you separately choose to enable them. You can select “Accept all”, “Reject optional” or “Customize” in the consent notice. You can change your choice later using the “Cookie settings” control in the site footer. Rejecting analytics does not prevent you from using the website.
        </Section>
        <Section title="5. Third-party providers">
          When analytics are enabled, Google Analytics is provided by Google, Microsoft Clarity is provided by Microsoft, and Vercel Speed Insights is provided by Vercel. When advertising is enabled, Google AdSense is provided by Google. These providers may process technical and usage information under their own terms and privacy documentation. Please review the providers’ policies for further details: <a href="https://www.microsoft.com/en-us/privacy/privacystatement" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--accent)' }}>Microsoft Privacy Statement</a>, <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--accent)' }}>Google Privacy Policy</a>, <a href="https://www.google.com/adsense/" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--accent)' }}>Google AdSense</a>, and <a href="https://vercel.com/docs/speed-insights" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--accent)' }}>Vercel Speed Insights documentation</a>.
        </Section>
        <Section title="6. How long choices are remembered">
          Your cookie preference is saved in this browser’s local storage until you clear browser data or change your selection. If we materially change the technologies or purposes described here, we may ask you to review your choices again.
        </Section>
        <Section title="7. Managing browser storage">
          You can clear cookies and local storage through your browser settings. If you clear the saved consent preference, the consent notice will appear again. Clearing essential preferences may also reset your theme choice.
        </Section>
        <Section title="8. Changes to this policy">
          We may update this policy when our website or the technologies it uses change. The “Last updated” date above will be revised when changes are made.
        </Section>
        <Section title="9. Contact">
          If you have questions about this policy or want to contact us about privacy, please use our <Link href="/contact" style={{ color: 'var(--accent)' }}>Contact page</Link>.
        </Section>
        <div style={{ height: 1, background: 'var(--border)', margin: '2rem 0' }} />
        <Link href="/" style={{ color: 'var(--muted)', textDecoration: 'none', fontSize: 11, fontWeight: 800, letterSpacing: '0.12em', textTransform: 'uppercase' }}>← Back to home</Link>
      </article>
    </main>
  );
}
