import './globals.css'
import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import Script from 'next/script'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: {
    default: 'AIMate - AI-Powered Career Preparation Platform',
    template: '%s | AIMate'
  },
  description: 'Transform your career with AI-powered resume analysis, SOP generation, and cold email creation. Get ahead with intelligent career tools designed for modern professionals.',
  keywords: [
    'AI resume analyzer',
    'statement of purpose generator',
    'cold email generator',
    'career preparation',
    'ATS optimization',
    'professional development',
    'AI career tools',
    'resume optimization',
    'job application tools'
  ],
  authors: [{ name: 'AIMate Team' }],
  creator: 'AIMate',
  publisher: 'AIMate',
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://aimate.com',
    siteName: 'AIMate',
    title: 'AIMate - AI-Powered Career Preparation Platform',
    description: 'Transform your career with AI-powered resume analysis, SOP generation, and cold email creation.',
    images: [
      {
        url: 'https://aimate.com/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'AIMate - AI Career Tools',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'AIMate - AI-Powered Career Preparation Platform',
    description: 'Transform your career with AI-powered resume analysis, SOP generation, and cold email creation.',
    images: ['https://aimate.com/twitter-image.jpg'],
    creator: '@aimate',
  },
  verification: {
    google: 'your-google-verification-code',
    yandex: 'your-yandex-verification-code',
    yahoo: 'your-yahoo-verification-code',
  },
  alternates: {
    canonical: 'https://aimate.com',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <head>
        <link rel="canonical" href="https://aimate.com" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#1e293b" />
        <link rel="icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <link rel="manifest" href="/manifest.json" />
      </head>
      <body className={inter.className}>
        {/* JSON-LD Schema Markup */}
        <Script
          id="schema-org"
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "SoftwareApplication",
              "name": "AIMate",
              "description": "AI-powered career preparation platform with resume analysis, SOP generation, and cold email creation tools.",
              "url": "https://aimate.com",
              "applicationCategory": "BusinessApplication",
              "operatingSystem": "Web",
              "offers": {
                "@type": "Offer",
                "price": "0",
                "priceCurrency": "USD",
                "description": "Free trial available"
              },
              "creator": {
                "@type": "Organization",
                "name": "AIMate",
                "url": "https://aimate.com"
              },
              "featureList": [
                "AI Resume Analysis",
                "Statement of Purpose Generation", 
                "Cold Email Creation",
                "ATS Optimization",
                "Career Development Tools"
              ]
            })
          }}
        />
        
        {/* Google Analytics */}
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'GA_MEASUREMENT_ID');
          `}
        </Script>
        
        {children}
      </body>
    </html>
  )
}