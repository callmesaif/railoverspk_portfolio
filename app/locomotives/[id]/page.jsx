import { doc, getDoc } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import LocomotiveClient from './LocomotiveClient';

const SITE_URL = 'https://therails.pk';

export async function generateMetadata({ params }) {
  try {
    const { id } = await params;
    const snap = await getDoc(doc(db, 'locomotives', id));

    if (snap.exists()) {
      const locomotive = snap.data();
      if (locomotive.published !== true) {
        return {
          title: 'Locomotive — RaiLoversPK',
          robots: { index: false, follow: true },
        };
      }

      const name = locomotive.name || 'Pakistan Railway Locomotive';
      const seoTitle = `${name.slice(0, 32).trim()} Locomotive | RaiLoversPK`;
      const imageUrl = locomotive.coverImage?.startsWith('http')
        ? locomotive.coverImage
        : `${SITE_URL}/og-image.webp`;
      const statusText = locomotive.status === 'active'
        ? 'Currently active in'
        : locomotive.status === 'retired'
          ? 'A retired locomotive from'
          : 'A locomotive associated with';
      const description = `${name} — ${locomotive.model || 'Pakistan railway locomotive'}${locomotive.manufacturer ? ` by ${locomotive.manufacturer}` : ''}. ${statusText} Pakistan Railways. Explore its profile on RaiLoversPK.`.slice(0, 160);

      return {
        title: seoTitle,
        description,
        keywords: [name, locomotive.model, locomotive.manufacturer, 'Pakistan Railways locomotive', 'locomotive specifications', 'RaiLoversPK'].filter(Boolean),
        alternates: { canonical: `${SITE_URL}/locomotives/${id}` },
        openGraph: {
          title: `${name} — RaiLoversPK Fleet`,
          description,
          url: `${SITE_URL}/locomotives/${id}`,
          siteName: 'RaiLoversPK',
          type: 'article',
          images: [{ url: imageUrl, width: 1200, height: 630, alt: `${name} locomotive — RaiLoversPK` }],
        },
        twitter: {
          card: 'summary_large_image',
          title: `${name} — RaiLoversPK Fleet`,
          description,
          images: [imageUrl],
        },
      };
    }
  } catch (error) {
    console.error('[metadata] Locomotive metadata fetch failed:', error);
  }

  return {
    title: 'Locomotive — RaiLoversPK',
    robots: { index: false, follow: true },
  };
}

export default async function LocomotiveDetailPage({ params }) {
  let initialTitle = '';
  try {
    const { id } = await params;
    const snap = await getDoc(doc(db, 'locomotives', id));
    if (snap.exists() && snap.data().published === true) {
      initialTitle = snap.data().name || 'Pakistan Railway Locomotive';
    }
  } catch (error) {
    console.error('[seo] Locomotive heading fetch failed:', error);
  }

  return <LocomotiveClient params={params} initialTitle={initialTitle} />;
}
