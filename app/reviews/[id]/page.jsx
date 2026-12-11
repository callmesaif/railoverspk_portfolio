import { doc, getDoc } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import ReviewClient from './ReviewClient';
import { summarizeAgg, effectiveRating } from '@/lib/ratingMath';

const SITE_URL = 'https://therails.pk';

export async function generateMetadata({ params }) {
  try {
    const { id } = await params;
    const snap = await getDoc(doc(db, 'reviews', id));

    if (!snap.exists() || snap.data().published !== true) {
      return {
        title: 'Train Review — RaiLoversPK',
        robots: { index: false, follow: true },
      };
    }

    const review = snap.data();
    let publicRatings = summarizeAgg(null);
    try {
      const ratingsSnap = await getDoc(doc(db, 'review_ratings', id));
      if (ratingsSnap.exists()) publicRatings = summarizeAgg(ratingsSnap.data());
    } catch {}

    const overall = effectiveRating(review, publicRatings).overall;
    const average = overall ? overall.value.toFixed(1) : null;
    const ratingSource = overall?.source === 'public'
      ? ` from ${overall.count} passenger rating${overall.count === 1 ? '' : 's'}`
      : '';

    const title = `${review.name || 'Train'} Train Review`;
    const seoTitle = `${title.slice(0, 42).trim()} | RaiLoversPK`;
    const routeText = review.route ? ` Route: ${review.route}.` : '';
    const ratingText = average ? ` Overall rating: ${average}/5${ratingSource}.` : '';
    const description = `${title} and passenger scorecard.${routeText}${ratingText} Read the RaiLoversPK Pakistan Railways review.`.slice(0, 150);
    const imageUrl = review.coverImage?.startsWith('http')
      ? review.coverImage
      : `${SITE_URL}/og-image.webp`;

    return {
      title: seoTitle,
      description,
      keywords: [review.name, review.route, 'Pakistan train review', 'Pakistan Railways', 'train scorecard', 'RaiLoversPK'].filter(Boolean),
      alternates: { canonical: `${SITE_URL}/reviews/${id}` },
      openGraph: {
        title: `${review.name || 'Train'} — RaiLoversPK Scorecard`,
        description,
        url: `${SITE_URL}/reviews/${id}`,
        siteName: 'RaiLoversPK',
        type: 'article',
        images: [{ url: imageUrl, width: 1200, height: 630, alt: review.name || 'Train review' }],
      },
      twitter: {
        card: 'summary_large_image',
        title: `${review.name || 'Train'} — RaiLoversPK Scorecard`,
        description,
        images: [imageUrl],
      },
    };
  } catch (error) {
    console.error('[metadata] Review metadata fetch failed:', error);
    return {
      title: 'Train Review — RaiLoversPK',
      robots: { index: false, follow: true },
    };
  }
}

export default async function ReviewDetailPage({ params }) {
  let initialTitle = '';
  try {
    const { id } = await params;
    const snap = await getDoc(doc(db, 'reviews', id));
    if (snap.exists() && snap.data().published === true) {
      initialTitle = snap.data().name || 'Train Review';
    }
  } catch (error) {
    console.error('[seo] Review heading fetch failed:', error);
  }

  return <ReviewClient params={params} initialTitle={initialTitle} />;
}
