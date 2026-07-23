import type { Metadata } from 'next';
import { Outfit, Playfair_Display } from 'next/font/google';
import './globals.css';

const outfit = Outfit({
  subsets: ['latin'],
  variable: '--font-sans',
  weight: ['300', '400', '500', '600', '700', '800'],
  display: 'swap',
});

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-serif',
  weight: ['400', '500', '600', '700', '800', '900'],
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'BURRAKH POP & Ceiling Works | Premium False Ceiling in Dehradun',
  description: 'Dehradun\'s premium experts in Cemented POP design, luxury False Ceilings, PVC Panels, Pillar Designs, and Decorative Ceiling works. Get a free site visit & estimate today.',
  keywords: [
    'POP Contractor in Dehradun',
    'False Ceiling Contractor Dehradun',
    'Best POP Work in Dehradun',
    'PVC Panel Installation Dehradun',
    'Decorative Ceiling Design Dehradun',
    'Pillar Design Contractor Dehradun',
    'Boundary Wall Design Dehradun',
    'Cemented POP Contractor',
    'Interior POP Design Dehradun',
    'Commercial POP Contractor'
  ],
  authors: [{ name: 'BURRAKH POP & Ceiling Works' }],
  viewport: 'width=device-width, initial-scale=1, maximum-scale=5',
  robots: 'index, follow',
  alternates: {
    canonical: '/',
  },
  icons: {
    icon: '/favicon.png',
    shortcut: '/favicon.png',
    apple: '/apple-icon.png',
  },
  openGraph: {
    title: 'BURRAKH POP & Ceiling Works | Luxury Ceilings Dehradun',
    description: 'Transform your home or commercial space with premium Cemented POP, False Ceilings, and PVC wall panel designs in Dehradun. 100% Quality & Affordable pricing.',
    url: 'https://burrakh-pop-ceiling.web.app',
    siteName: 'BURRAKH POP & Ceiling Works',
    images: [
      {
        url: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1200&q=80',
        width: 1200,
        height: 630,
        alt: 'BURRAKH Premium Ceiling Design Dehradun',
      },
    ],
    locale: 'en_IN',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'BURRAKH POP & Ceiling Works | False Ceiling Dehradun',
    description: 'Premium False Ceiling, Cemented POP Design, and PVC panel experts in Dehradun. Contact Meherban Contractor today for a free site visit.',
    images: ['https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1200&q=80'],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const localBusinessSchema = {
    "@context": "https://schema.org",
    "@type": "HomeAndConstructionBusiness",
    "name": "BURRAKH POP & Ceiling Works",
    "image": "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1200&q=80",
    "telephone": ["+917088920598", "+919759714003", "+917540885130"],
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Banjarawala Road, Kanhaiya Vihar",
      "addressLocality": "Dehradun",
      "addressRegion": "Uttarakhand",
      "postalCode": "248001",
      "addressCountry": "IN"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": "30.2684",
      "longitude": "78.0267"
    },
    "priceRange": "₹₹",
    "openingHoursSpecification": {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
        "Sunday"
      ],
      "opens": "08:00",
      "closes": "20:00"
    },
    "areaServed": [
      "Dehradun",
      "Mussoorie",
      "Haridwar",
      "Rishikesh",
      "Doiwala",
      "Raipur",
      "Prem Nagar",
      "Patel Nagar",
      "Banjarawala",
      "Vikas Nagar",
      "Sahaspur",
      "Clement Town",
      "Herbertpur"
    ]
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      {
        "@type": "ListItem",
        "position": 1,
        "name": "Home",
        "item": "https://burrakh-pop-ceiling.web.app/"
      },
      {
        "@type": "ListItem",
        "position": 2,
        "name": "POP & False Ceiling Services Dehradun",
        "item": "https://burrakh-pop-ceiling.web.app/#services"
      }
    ]
  };

  return (
    <html lang="en" className={`${outfit.variable} ${playfair.variable} scroll-smooth`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
        />
        {/* Favicon */}
        <link rel="icon" href="/favicon.png" type="image/png" sizes="32x32 64x64" />
        <link rel="apple-touch-icon" href="/apple-icon.png" />
      </head>
      <body className="bg-[#0F0F0F] text-[#F5F2ED] antialiased selection:bg-[#C5A059]/30 selection:text-white font-sans" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
