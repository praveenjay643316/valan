import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'About Valan Travels - Chennai\'s Premier Corporate & Outstation Cab Service',
  description: 'Learn about Valan Travels, Chennai\'s trusted mobility partner since 2018. Professional corporate transportation, outstation travel services with 10,000+ happy customers, 50,000+ trips completed across 15+ cities.',
  keywords: 'about Valan Travels, Chennai cab company, corporate transportation Chennai, outstation cab service, professional chauffeur service, Chennai taxi company history, reliable car rental Chennai',
  authors: [{ name: 'Valan Travels' }],
  openGraph: {
    title: 'About Valan Travels - Chennai\'s Trusted Mobility Partner Since 2018',
    description: 'Discover our journey from a small startup to Chennai\'s leading corporate and outstation travel service. 10,000+ customers trust us for safe, punctual, professional transportation.',
    url: 'https://valantravels.in/about',
    siteName: 'Valan Travels',
    type: 'website',
    images: [
      {
        url: '/images/about-valan-travels-chennai.jpg',
        width: 800,
        height: 600,
        alt: 'Valan Travels - Professional cab service in Chennai'
      }
    ]
  },
  twitter: {
    card: 'summary_large_image',
    title: 'About Valan Travels - Chennai\'s Premier Cab Service',
    description: 'Chennai\'s trusted mobility partner since 2018. Professional, safe, reliable transportation services.',
    images: ['/images/about-valan-travels-chennai.jpg']
  },
  alternates: {
    canonical: 'https://valantravels.in/about'
  }
};

export default function AboutLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}