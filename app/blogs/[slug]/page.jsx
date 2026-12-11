import { doc, getDoc } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import BlogClient from './BlogClient';

const SITE_URL = 'https://therails.pk';

function plainText(value = '') {
  return value
    .replace(/<[^>]*>/g, ' ')
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/\s+/g, ' ')
    .trim();
}

export async function generateMetadata({ params }) {
  try {
    const { slug } = await params;
    const snap = await getDoc(doc(db, 'posts', slug));

    if (snap.exists()) {
      const post = snap.data();
      if (post.published !== true) {
        return {
          title: 'Blog Post — RaiLoversPK',
          robots: { index: false, follow: true },
        };
      }

      const title = post.title || 'Railway Story';
      const seoTitle = `${title.slice(0, 42).trim()} | RaiLoversPK`;
      const description = (plainText(post.content).slice(0, 155) ||
        'Read this railway story on RaiLoversPK.') ;
      const imageUrl = post.coverImage?.startsWith('http')
        ? post.coverImage
        : `${SITE_URL}/og-image.webp`;

      return {
        title: seoTitle,
        description,
        alternates: { canonical: `${SITE_URL}/blogs/${slug}` },
        openGraph: {
          title,
          description,
          url: `${SITE_URL}/blogs/${slug}`,
          siteName: 'RaiLoversPK',
          type: 'article',
          images: [{ url: imageUrl, width: 1200, height: 630, alt: title }],
        },
        twitter: {
          card: 'summary_large_image',
          title,
          description,
          images: [imageUrl],
        },
      };
    }
  } catch (error) {
    console.error('[metadata] Blog metadata fetch failed:', error);
  }

  return {
    title: 'Blog Post — RaiLoversPK',
    robots: { index: false, follow: true },
  };
}

export default async function BlogPostPage({ params }) {
  let initialTitle = '';
  try {
    const { slug } = await params;
    const snap = await getDoc(doc(db, 'posts', slug));
    if (snap.exists() && snap.data().published === true) {
      initialTitle = snap.data().title || 'Railway Story';
    }
  } catch (error) {
    console.error('[seo] Blog heading fetch failed:', error);
  }

  return <BlogClient params={params} initialTitle={initialTitle} />;
}
