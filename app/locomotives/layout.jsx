export const metadata = {
  title: 'Pakistan Railway Locomotives & Fleet Profiles | RaiLoversPK',
  description: 'Explore Pakistan railway locomotive profiles, models, manufacturers, specifications and fleet information with RaiLoversPK.',
  alternates: { canonical: 'https://therails.pk/locomotives' },
  keywords: ['Pakistan railway locomotives', 'Pakistan Railways fleet', 'locomotive models Pakistan', 'railway engine specifications'],
  openGraph: {
    title: 'Pakistan Railway Locomotives | RaiLoversPK',
    description: 'Explore locomotive profiles, models and fleet information from Pakistan Railways.',
    url: 'https://therails.pk/locomotives',
    siteName: 'RaiLoversPK',
    type: 'website',
  },
};

export default function LocomotivesLayout({ children }) {
  return <section>{children}</section>;
}
