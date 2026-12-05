import { doc, getDoc } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import ReviewClient from './ReviewClient';
import { summarizeAgg, effectiveRating } from '@/lib/ratingMath';

const SITE_URL = 'https://therails.pk';

export async function generateMetadata({ params }) {
  try {
    const { id } = await params;
    const snap   = await getDoc(doc(db, 'reviews', id));

    if (!snap.exists()) {
      console.log(`[metadata] Review not found: ${id}`);
      return { title: 'Train Review — RaiLoversPK' };
    }

    const r    = snap.data();
    let pub = summarizeAgg(null);
    try {
      const rs = await getDoc(doc(db, 'review_ratings', id));
      if (rs.exists()) pub = summarizeAgg(rs.data());
    } catch {}
    const overall = effectiveRating(r, pub).overall;
    const avg     = overall ? overall.value.toFixed(1) : null;
    const who     = overall?.source === 'public' ? ` from ${overall.count} passenger rating${overall.count === 1 ? '' : 's'}` : '';

    // Cover image must be an ABSOLUTE url for previews to work (WhatsApp/FB/Google)
    const imageUrl = r.coverImage?.startsWith('http')
      ? r.coverImage
      : `${SITE_URL}/og-image.webp`;

    const routeText = r.route ? ` Route: ${r.route}.` : '';
    const ratingText = avg ? ` Overall rating: ${avg}/5${who}.` : '';
    const description = `${r.name} train review and scorecard.${routeText}${ratingText} Read the RaiLoversPK Pakistan Railways review.`.slice(0, 160);

    return {
      title:       `${r.name} Train Review | RaiLoversPK`,
      description,
      keywords: [r.name, r.route, 'Pakistan train review', 'Pakistan Railways', 'train scorecard', 'RaiLoversPK'].filter(Boolean),
      alternates: { canonical: `${SITE_URL}/reviews/${id}` },
      openGraph: {
        title:       `${r.name} — RaiLoversPK Scorecard`,
        description,
        url:         `${SITE_URL}/reviews/${id}`,
        siteName:    'RaiLoversPK',
        type:        'article',
        images: [{
          url:    imageUrl,
          width:  1200,
          height: 630,
          alt:    r.name,
        }],
      },
      twitter: {
        card:        'summary_large_image',
        title:       `${r.name} — RaiLoversPK Scorecard`,
        description,
        images:      [imageUrl],
      },
    };
  } catch (err) {
    console.error('[metadata] Failed to fetch review for metadata:', err);
    return { title: 'Train Review — RaiLoversPK' };
  }
}

export default function ReviewDetailPage({ params }) {
  return <ReviewClient params={params} />;
}