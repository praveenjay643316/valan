import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Our Fleet - Premium Cars & Vehicles for Rent in Chennai | Valan Travels',
  description: 'Explore our diverse fleet of well-maintained vehicles in Chennai: Sedans, SUVs, Hatchbacks, Luxury cars, and Tempo Travellers. Choose from Maruti Swift, Honda City, Toyota Innova, Mahindra XUV500 & more for corporate and outstation travel.',
  keywords: 'car rental Chennai, fleet vehicles Chennai, sedan rental Chennai, SUV rental Chennai, luxury car rental Chennai, tempo traveller Chennai, Innova rental Chennai, Swift rental Chennai, corporate vehicle rental',
  authors: [{ name: 'Valan Travels' }],
  openGraph: {
    title: 'Premium Vehicle Fleet for Rent in Chennai | Valan Travels',
    description: 'Choose from our extensive fleet of well-maintained vehicles. Sedans, SUVs, luxury cars & tempo travellers available for corporate and outstation travel.',
    url: 'https://valantravels.in/fleet',
    siteName: 'Valan Travels',
    type: 'website',
    images: [
      {
        url: '/images/fleet-valan-travels-chennai.jpg',
        width: 800,
        height: 600,
        alt: 'Valan Travels Fleet - Premium Cars and Vehicles for Rent in Chennai'
      }
    ]
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Premium Vehicle Fleet Chennai | Valan Travels',
    description: 'Well-maintained sedans, SUVs, luxury cars & tempo travellers. Professional chauffeurs included.',
    images: ['/images/fleet-valan-travels-chennai.jpg']
  },
  alternates: {
    canonical: 'https://valantravels.in/fleet'
  }
};

export default function FleetLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}