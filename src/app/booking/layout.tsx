import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Book Your Cab Online - Easy Car Rental Booking in Chennai | Valan Travels',
  description: 'Book your cab online with Valan Travels Chennai. Easy online booking for corporate travel, outstation trips, airport transfers. Instant confirmation, competitive rates, professional chauffeurs. Book now!',
  keywords: 'book cab online Chennai, online car rental booking, Chennai taxi booking, corporate cab booking, outstation cab booking Chennai, airport transfer booking, instant cab booking Chennai',
  authors: [{ name: 'Valan Travels' }],
  openGraph: {
    title: 'Easy Online Cab Booking in Chennai | Valan Travels',
    description: 'Book your ride in just a few clicks. Corporate travel, outstation trips, airport transfers with instant confirmation and competitive rates.',
    url: 'https://valantravels.in/booking',
    siteName: 'Valan Travels',
    type: 'website',
    images: [
      {
        url: '/images/booking-valan-travels-chennai.jpg',
        width: 800,
        height: 600,
        alt: 'Valan Travels Online Booking - Easy Cab Booking in Chennai'
      }
    ]
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Online Cab Booking Chennai | Valan Travels',
    description: 'Quick & easy online booking. Corporate travel, outstation trips, airport transfers.',
    images: ['/images/booking-valan-travels-chennai.jpg']
  },
  alternates: {
    canonical: 'https://valantravels.in/booking'
  }
};

export default function BookingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}