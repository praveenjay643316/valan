import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Popular Temple Destinations from Chennai | Valan Travels - Outstation Cab Service',
  description: 'Explore sacred temple destinations from Chennai with Valan Travels. Visit Madurai Meenakshi Temple, Tirupati, Thanjavur, Kanchipuram, Trichy Srirangam & Rameswaram. Professional chauffeur-driven outstation cab service.',
  keywords: 'Chennai to Madurai cab, Chennai to Tirupati taxi, Chennai to Thanjavur car rental, Chennai to Kanchipuram temple tour, Chennai to Trichy outstation, Chennai to Rameswaram pilgrimage, temple tour from Chennai, outstation cab Chennai, Tamil Nadu temple tour',
  authors: [{ name: 'Valan Travels' }],
  openGraph: {
    title: 'Sacred Temple Destinations from Chennai | Professional Outstation Cab Service',
    description: 'Discover Tamil Nadu\'s most revered temples with comfortable, safe transportation. Visit Meenakshi Temple, Tirupati, Thanjavur & more with experienced chauffeurs.',
    url: 'https://valantravels.in/destinations',
    siteName: 'Valan Travels',
    type: 'website',
    images: [
      {
        url: '/images/destinations/chennai-to-madurai-meenakshi-amman-temple.jpg',
        width: 800,
        height: 600,
        alt: 'Meenakshi Amman Temple Madurai - Popular destination from Chennai'
      }
    ]
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Temple Destinations from Chennai | Valan Travels',
    description: 'Professional outstation cab service to Tamil Nadu\'s sacred temples. Safe, comfortable, reliable.',
    images: ['/images/destinations/chennai-to-madurai-meenakshi-amman-temple.jpg']
  },
  alternates: {
    canonical: 'https://valantravels.in/destinations'
  }
};

export default function DestinationsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}