import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Our Services - Corporate Cab, Outstation Travel & Airport Transfer | Valan Travels Chennai',
  description: 'Comprehensive transportation services in Chennai: Corporate cab service, outstation travel, airport transfers, event transportation, and city tours. Professional chauffeurs, well-maintained fleet, 24/7 availability.',
  keywords: 'Chennai corporate cab service, outstation travel from Chennai, airport transfer Chennai, event transportation, city tour Chennai, business travel Chennai, professional chauffeur service, 24/7 cab service Chennai',
  authors: [{ name: 'Valan Travels' }],
  openGraph: {
    title: 'Professional Transportation Services in Chennai | Valan Travels',
    description: 'Complete range of transportation services: Corporate travel, outstation trips, airport transfers & more. Professional chauffeurs, premium fleet, competitive rates.',
    url: 'https://valantravels.in/services',
    siteName: 'Valan Travels',
    type: 'website',
    images: [
      {
        url: '/images/services-valan-travels-chennai.jpg',
        width: 800,
        height: 600,
        alt: 'Valan Travels Services - Corporate and Outstation Cab Service Chennai'
      }
    ]
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Transportation Services Chennai | Valan Travels',
    description: 'Corporate cab, outstation travel, airport transfers & more. Professional, reliable, affordable.',
    images: ['/images/services-valan-travels-chennai.jpg']
  },
  alternates: {
    canonical: 'https://valantravels.in/services'
  }
};

export default function ServicesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}