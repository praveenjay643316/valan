import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Contact Valan Travels Chennai - Get Quote, Support & Booking Assistance',
  description: 'Contact Valan Travels Chennai for cab booking, quotes, and customer support. Call +91 90877 33550, email or visit our office. 24/7 customer service for corporate and outstation travel needs.',
  keywords: 'contact Valan Travels, Chennai cab booking contact, Valan Travels phone number, Chennai taxi customer service, cab booking support Chennai, Valan Travels office address',
  authors: [{ name: 'Valan Travels' }],
  openGraph: {
    title: 'Contact Valan Travels Chennai - 24/7 Customer Support',
    description: 'Get in touch for cab bookings, quotes, and support. Call +91 90877 33550 or visit our Chennai office. Professional customer service team ready to assist.',
    url: 'https://valantravels.in/contact',
    siteName: 'Valan Travels',
    type: 'website',
    images: [
      {
        url: '/images/contact-valan-travels-chennai.jpg',
        width: 800,
        height: 600,
        alt: 'Contact Valan Travels Chennai - Customer Support and Office'
      }
    ]
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Contact Valan Travels Chennai | Customer Support',
    description: '24/7 customer support for cab bookings and travel assistance. Call +91 90877 33550.',
    images: ['/images/contact-valan-travels-chennai.jpg']
  },
  alternates: {
    canonical: 'https://valantravels.in/contact'
  }
};

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}