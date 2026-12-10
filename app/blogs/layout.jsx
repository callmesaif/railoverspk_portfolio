export const metadata = {
  title: 'Pakistan Railway News, Stories & Journey Articles | RaiLoversPK',
  description: 'Read Pakistan railway stories, train journey reports, locomotive features, service updates and independent railway articles from RaiLoversPK.',
  alternates: { canonical: 'https://therails.pk/blogs' },
  keywords: [
    'Pakistan railway news',
    'Pakistan train journey stories',
    'Pakistan Railways articles',
    'railway travel Pakistan',
    'RaiLoversPK blog',
  ],
  openGraph: {
    title: 'Pakistan Railway Stories & Articles | RaiLoversPK',
    description: 'Railway stories, train journey reports, locomotive features and updates from Pakistan.',
    url: 'https://therails.pk/blogs',
    siteName: 'RaiLoversPK',
    type: 'website',
    images: [{ url: 'https://therails.pk/og-image.webp', width: 1200, height: 630, alt: 'RaiLoversPK railway stories' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Pakistan Railway Stories & Articles | RaiLoversPK',
    description: 'Railway stories, train journey reports, locomotive features and updates from Pakistan.',
    images: ['https://therails.pk/og-image.webp'],
  },
};

export default function BlogsLayout({ children }) {
  return children;
}
