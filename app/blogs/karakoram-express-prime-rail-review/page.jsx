import Link from 'next/link';
import Nav from '@/components/Nav';

const VIDEO_ID = 'enHWuHfkE6A';
const VIDEO_URL = `https://www.youtube.com/watch?v=${VIDEO_ID}`;

export const metadata = {
  title: 'New Karakoram Express Review: Karachi to Lahore on Prime Rail | RaiLoversPK',
  description: 'A first-hand Karachi–Lahore journey review of the new Karakoram Express: Business Class coach, onboard meal, washrooms, route observations and the delay seen in RaiLoversPK footage.',
  alternates: { canonical: 'https://therails.pk/blogs/karakoram-express-prime-rail-review' },
  keywords: ['Karakoram Express review', 'Prime Rail Karakoram Express', 'Karachi to Lahore train journey', 'Pakistan Railways Business Class', 'Karakoram Express facilities'],
  openGraph: {
    title: 'New Karakoram Express: A First-Hand Karachi to Lahore Review',
    description: 'What the journey showed about the Business Class coach, onboard service, washrooms and punctuality.',
    url: 'https://therails.pk/blogs/karakoram-express-prime-rail-review',
    siteName: 'RaiLoversPK',
    type: 'article',
    publishedTime: '2026-11-04T16:22:56Z',
    images: [{ url: `https://i.ytimg.com/vi/${VIDEO_ID}/maxresdefault.jpg`, width: 1280, height: 720, alt: 'Karakoram Express journey review by RaiLoversPK' }],
  },
};

function Section({ title, children }) {
  return <section style={{ margin: '2.4rem 0' }}><h2 style={styles.h2}>{title}</h2><div style={styles.body}>{children}</div></section>;
}

function Note({ children }) {
  return <div style={styles.note}>{children}</div>;
}

export default function KarakoramExpressReviewPage() {
  return (
    <main className="rl-page-v2" style={{ minHeight: '100vh', background: 'var(--bg)', color: 'var(--text)' }}>
      <Nav />
      <article style={styles.article}>
        <div style={styles.eyebrow}>FIRST-HAND JOURNEY REVIEW · PAKISTAN RAILWAYS</div>
        <h1 className="font-display" style={styles.title}>NEW KARAKORAM EXPRESS:<br /><span style={{ color: 'var(--accent)' }}>A REAL JOURNEY</span> REVIEW</h1>
        <p style={styles.dek}>Karachi to Lahore in Business Class — what we observed onboard, what worked, what needs attention, and how an operational disruption affected the trip.</p>
        <div style={styles.meta}>By RaiLoversPK · Video published November 4, 2026 · Article updated December 22, 2026</div>

        <div style={styles.videoFrame}>
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${VIDEO_ID}`}
            title="My First Travel on New Karakoram Express — Dining Services and Train Review"
            loading="lazy"
            referrerPolicy="strict-origin-when-cross-origin"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
            style={{ width: '100%', aspectRatio: '16 / 9', border: 0, display: 'block' }}
          />
        </div>
        <p style={styles.caption}>Watch the complete journey video. This written review adds a structured passenger-focused summary to the original footage.</p>

        <Note><strong>How to read this review:</strong> This is an account of one journey documented by RaiLoversPK, not a guarantee of the service on every departure. Conditions, rolling stock, catering, routes and timings can change. We distinguish what was observed in the video from information that passengers should reconfirm before travelling.</Note>

        <Section title="Journey at a glance">
          <div style={styles.facts}>
            <Fact label="Train" value="Karakoram Express — 41 Up" />
            <Fact label="Journey" value="Karachi Cantt to Lahore" />
            <Fact label="Class reviewed" value="Business Class" />
            <Fact label="Coach observed" value="Coach 4 · No. 11303" />
            <Fact label="Departure shown" value="6:25 PM from Karachi Cantt" />
            <Fact label="Arrival shown" value="Around 3:05 PM at Lahore" />
          </div>
          <p>The video records the train leaving Karachi Cantt from Platform 7. The creator notes that the departure was later than the 3:00 PM time he expected. The journey also encountered disruption associated with a freight-train derailment. The video describes the train reaching Lahore at approximately 3:05 PM, later than the 10:30 AM arrival time mentioned during the journey.</p>
          <p>These are the times discussed in this particular video. They should not be treated as the current published timetable. Always check the date-specific schedule with Pakistan Railways before departure.</p>
        </Section>

        <Section title="What the Business Class coach was like">
          <p>The review follows the creator in Business Class coach number 4, identified in the video as coach 11303. The footage shows the coach interior and the passenger space during the journey. The creator also points out curtains fitted for privacy in the AC Standard area, a practical detail worth noting where visible.</p>
          <p>The train formation shown in the video included an older sleeper coach as well as the Business Class coach. That is a description of the rake seen on this trip; formations can vary and should not be assumed for every service.</p>
          <p>For anyone comparing classes, the most useful next step is to confirm the exact class and coach allocated to the date of travel. A train name alone does not guarantee that a particular coach or interior arrangement will be attached.</p>
        </Section>

        <Section title="Onboard meal and service">
          <p>The video documents complimentary food service being brought to the Business Class passengers. The creator records the meal being served and discusses the onboard experience as it unfolds. This is useful first-hand evidence that catering was provided on the reviewed trip.</p>
          <p>However, a single meal shown in a vlog is not a published menu or a promise that the same items, quantity, timing or complimentary service will be available on every journey. Passengers with dietary requirements should confirm the current catering arrangement before travelling and carry any essentials they may need.</p>
        </Section>

        <Section title="Washrooms: an area that needs attention">
          <p>One of the clearest critical observations in the footage concerns the Business Class washrooms. The creator points out damaged or depressed floor areas around the toilet fixtures and reports water availability problems. He also says a Muslim shower would have been more convenient.</p>
          <p>These are specific issues observed and discussed during this journey. They matter because washroom condition and reliable water supply have a direct effect on passenger comfort on a long-distance trip. The footage does not establish whether the same condition exists today or on other coaches.</p>
          <Note><strong>Passenger tip:</strong> If washroom condition is important to your journey, check the coach when boarding and raise any serious maintenance issue with onboard staff. Do not assume every coach in the train is in identical condition.</Note>
        </Section>

        <Section title="Route and station observations">
          <p>The journey begins at Karachi Cantt and the video shows or discusses several points along the way, including Drigh Road Junction, Landhi, Rohri, Bahawalpur, Khanewal, Sahiwal and Raiwind before reaching Lahore. The creator explains that the train was operating on an alternative route at the time and mentions the possibility of returning to its Faisalabad route after the relevant work and inspection were completed.</p>
          <p>Because route arrangements can change, this list is a record of the journey commentary rather than a current official stopping pattern. Confirm the route and booked stops for your own travel date using the official booking channel or railway enquiry service.</p>
          <p>The video also highlights a practical infrastructure issue at some stations: the platform was not long enough to accommodate the full length of the train, leaving some coaches beyond the platform edge. This can make boarding more difficult, particularly for passengers carrying luggage or needing assistance.</p>
        </Section>

        <Section title="Punctuality and the disruption">
          <p>The creator attributes the major delay on this trip to a freight-train derailment that affected the movement of trains. The video records the Karakoram Express departing Karachi later than expected and arriving in Lahore well behind the arrival time discussed in the vlog.</p>
          <p>It is important to separate the cause of this particular delay from a general judgement about the train operator. One disrupted journey cannot establish the normal punctuality performance of a service. A fair assessment needs repeated, dated observations across multiple trips.</p>
        </Section>

        <Section title="Our assessment">
          <ul style={styles.list}>
            <li><strong>What looked promising:</strong> the Business Class coach and the onboard meal service shown in the video.</li>
            <li><strong>What needs improvement:</strong> the washroom condition and water availability observed by the creator.</li>
            <li><strong>Network-level issue:</strong> short platforms can complicate access to coaches that stop beyond the platform.</li>
            <li><strong>Journey reliability:</strong> this trip was heavily affected by an external rail disruption, so it should not be used alone to judge normal punctuality.</li>
          </ul>
          <p>Our view is that a premium service should be judged by the complete passenger experience, not just the appearance of its coaches. Clean and functional washrooms, dependable water, clear passenger information, consistent catering and reliable operations all matter. The footage captures both positive service elements and shortcomings that deserve attention.</p>
        </Section>

        <Section title="Before you book">
          <ul style={styles.list}>
            <li>Confirm the train's current route, departure and arrival times for your travel date.</li>
            <li>Check that the class you book is available on that specific departure.</li>
            <li>Ask about current catering and whether meals are included in the fare.</li>
            <li>Keep some drinking water and essential travel items with you.</li>
            <li>Allow flexibility for delays, especially when network disruptions are reported.</li>
          </ul>
          <Note>RaiLoversPK is an independent railway content platform and is not affiliated with Pakistan Railways or the train's commercial operator. This review is based on the creator's recorded journey and is not an official service announcement.</Note>
        </Section>

        <Section title="Video source and editorial notes">
          <p>Primary source: RaiLoversPK's video, <em>My First Travel on New Karakoram Express | Dining Services and Train Review | Prime Rail</em>, published November 4, 2026. The observations in this article are drawn from the video's narration and footage. Where the video does not establish a current fare, official timetable, full station list or present-day coach condition, this article does not invent one.</p>
          <p><a href={VIDEO_URL} target="_blank" rel="noopener noreferrer" style={styles.link}>Watch the original RaiLoversPK video on YouTube ↗</a></p>
        </Section>

        <div style={styles.bottomLinks}>
          <Link href="/trains" style={styles.pill}>Explore train information →</Link>
          <Link href="/reviews" style={styles.pill}>Browse passenger scorecards →</Link>
          <Link href="/blogs" style={styles.pill}>More railway stories →</Link>
        </div>
      </article>
    </main>
  );
}

function Fact({ label, value }) {
  return <div style={styles.fact}><span>{label}</span><strong>{value}</strong></div>;
}

const styles = {
  article: { maxWidth: 920, margin: '0 auto', padding: '4rem 24px 6rem' },
  eyebrow: { color: 'var(--accent)', fontSize: 11, fontWeight: 900, letterSpacing: '.16em', textTransform: 'uppercase', marginBottom: 18 },
  title: { fontSize: 'clamp(2.8rem, 8vw, 6.3rem)', lineHeight: .94, margin: '0 0 20px', textTransform: 'uppercase' },
  dek: { maxWidth: 760, color: 'var(--muted)', fontSize: 18, lineHeight: 1.7, margin: '0 0 16px' },
  meta: { color: 'var(--muted)', fontSize: 12, letterSpacing: '.04em', marginBottom: 28 },
  videoFrame: { overflow: 'hidden', borderRadius: 20, border: '1px solid var(--border)', background: '#000' },
  caption: { color: 'var(--muted)', fontSize: 12, marginTop: 10, lineHeight: 1.6 },
  h2: { fontSize: 25, fontWeight: 800, margin: '0 0 14px', letterSpacing: '-.02em' },
  body: { color: 'var(--muted)', fontSize: 15, lineHeight: 1.9 },
  note: { padding: '17px 20px', borderRadius: 14, background: 'var(--bg2)', border: '1px solid var(--border2)', color: 'var(--muted)', fontSize: 14, lineHeight: 1.8, margin: '24px 0' },
  facts: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(220px,1fr))', gap: 10, margin: '18px 0 22px' },
  fact: { padding: '14px 16px', borderRadius: 12, background: 'var(--bg2)', border: '1px solid var(--border)', display: 'flex', flexDirection: 'column', gap: 6 },
  list: { paddingLeft: 22, display: 'grid', gap: 10 },
  link: { color: 'var(--accent)', fontWeight: 700 },
  bottomLinks: { display: 'flex', flexWrap: 'wrap', gap: 10, borderTop: '1px solid var(--border)', paddingTop: 24, marginTop: 42 },
  pill: { color: 'var(--accent)', border: '1px solid var(--border2)', borderRadius: 999, padding: '11px 16px', fontSize: 12, fontWeight: 800, textDecoration: 'none' },
};
