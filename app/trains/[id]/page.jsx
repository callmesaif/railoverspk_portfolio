import { doc, getDoc } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import TrainClient from './TrainClient';

const SITE_URL = 'https://therails.pk';

export async function generateMetadata({ params }) {
  try {
    const { id } = await params;
    const snap = await getDoc(doc(db, 'trains', id));

    if (snap.exists()) {
      const train = snap.data();
      if (train.published !== true) {
        return {
          title: 'Train Schedule — RaiLoversPK',
          robots: { index: false, follow: true },
        };
      }

      const title = train.name || 'Pakistan Railways Train';
      const seoTitle = `${title.slice(0, 34).trim()} Train | RaiLoversPK`;
      const route = [train.origin, train.destination].filter(Boolean).join(' to ');
      const description = `${title} train${route ? ` — ${route}` : ''}. ${train.frequency || ''} Check route, timings, stops and fares on RaiLoversPK.`.replace(/\s+/g, ' ').trim().slice(0, 150);
      const imageUrl = train.coverImage?.startsWith('http')
        ? train.coverImage
        : `${SITE_URL}/og-image.webp`;

      return {
        title: seoTitle,
        description,
        alternates: { canonical: `${SITE_URL}/trains/${id}` },
        openGraph: {
          title: `${title} — RaiLoversPK`,
          description,
          url: `${SITE_URL}/trains/${id}`,
          siteName: 'RaiLoversPK',
          type: 'article',
          images: [{ url: imageUrl, width: 1200, height: 630, alt: title }],
        },
        twitter: {
          card: 'summary_large_image',
          title: `${title} — RaiLoversPK`,
          description,
          images: [imageUrl],
        },
      };
    }
  } catch (error) {
    console.error('[metadata] Train metadata fetch failed:', error);
  }

  return {
    title: 'Train Schedule — RaiLoversPK',
    robots: { index: false, follow: true },
  };
}

export default async function TrainDetailPage({ params }) {
  let initialTitle = '';
  try {
    const { id } = await params;
    const snap = await getDoc(doc(db, 'trains', id));
    if (snap.exists() && snap.data().published === true) {
      initialTitle = snap.data().name || 'Pakistan Railways Train';
    }
  } catch (error) {
    console.error('[seo] Train heading fetch failed:', error);
  }

  return <TrainClient params={params} initialTitle={initialTitle} />;
}
