import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Travel Packages & Tour Deals from Chennai | Valan Travels - Best Rates',
  description: 'Discover exciting travel packages and tour deals from Chennai with Valan Travels. Temple tours, hill station packages, weekend getaways, corporate packages with competitive rates. Book customized tour packages with professional chauffeurs.',
  keywords: 'Chennai travel packages, tour packages from Chennai, temple tour packages, hill station packages Chennai, weekend getaway packages, corporate travel packages, customized tour packages Chennai, Chennai to Ooty package, Chennai to Kodaikanal package',
  authors: [{ name: 'Valan Travels' }],
  openGraph: {
    title: 'Best Travel Packages & Tours from Chennai | Valan Travels',
    description: 'Explore curated travel packages from Chennai. Temple tours, hill stations, weekend getaways with professional chauffeurs and competitive rates.',
    url: 'https://valantravels.in/packages',
    siteName: 'Valan Travels',
    type: 'website',
    images: [
      {
        url: '/images/packages-valan-travels-chennai.jpg',
        width: 800,
        height: 600,
        alt: 'Valan Travels Packages - Best Travel Deals from Chennai'
      }
    ]
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Travel Packages from Chennai | Valan Travels',
    description: 'Curated travel packages with professional chauffeurs. Temple tours, hill stations & more.',
    images: ['/images/packages-valan-travels-chennai.jpg']
  },
  alternates: {
    canonical: 'https://valantravels.in/packages'
  }
};

export default function PackagesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}