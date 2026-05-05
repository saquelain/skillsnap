import type { Metadata } from "next";
import { Geist, Geist_Mono, Montserrat, Poppins } from "next/font/google";
// import { GoogleAnalytics, GoogleTagManager } from '@next/third-parties/google';
import "./globals.css";


const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-poppins',
  display: 'swap',
  preload: true,
  fallback: ['system-ui', 'arial'],
});

const montserrat = Montserrat({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-montserrat',
  display: 'swap',
  preload: true,
  fallback: ['system-ui', 'arial'],
});

export const metadata: Metadata = {
  metadataBase: new URL('https://www.skillsnaplearning.com'),
  title: "SkillSnap Learning | Online Classes for Class 6-10 | Academics + Coding",
  description: "India's leading online learning platform for Class 6-10 students. Combine school academics with future tech skills like coding. Live classes, AI-powered learning, and expert mentors. Start your free trial today!",
  keywords: [
    "online classes for class 6",
    "online tuition class 7",
    "online coaching class 8",
    "online classes class 9",
    "online tuition class 10",
    "coding classes for kids",
    "CBSE online classes",
    "ICSE online tuition",
    "math online classes",
    "science online tuition",
    "programming for students",
    "ed-tech India"
  ],
  authors: [{ name: "SkillSnap Learning Pvt Ltd" }],
  creator: "SkillSnap Learning",
  publisher: "SkillSnap Learning Pvt Ltd",
  
  // ✅ FAVICON CONFIGURATION
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
      { url: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
    ],
    apple: [
      { url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' },
    ],
  },
  
  manifest: '/site.webmanifest',
  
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
    locale: 'en_IN',
    url: 'https://www.skillsnaplearning.com',
    siteName: 'SkillSnap Learning',
    title: 'SkillSnap Learning | Online Classes for Class 6-10',
    description: 'Combine school academics with future tech skills. Live classes, AI-powered learning for Class 6-10 students.',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'SkillSnap Learning - Online Education Platform',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'SkillSnap Learning | Online Classes for Class 6-10',
    description: 'Combine school academics with future tech skills. Live classes for Class 6-10.',
    images: ['/og-image.png'],
    creator: '@skillsnaplearn',
  },
  alternates: {
    canonical: 'https://www.skillsnaplearning.com',
  },
  
  // ✅ ADDITIONAL SEO
  verification: {
    google: 'Sasd7petUYS48Y75YFfDOPM1f3nwJpIq4Occ1NPG9Rw',
  },
  
  // Theme color for mobile browsers
  themeColor: '#0c1e3d', // Your blue-950 color
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link
          rel="preload"
          as="image"
          href="/assets/banner-1.jpeg"
          // @ts-expect-error — fetchpriority/imagesizes are valid HTML attrs but missing from React's types
          fetchpriority="high"
          imagesizes="100vw"
        />
        {/* Google Tag Manager */}
        <script dangerouslySetInnerHTML={{ __html: `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','GTM-M2Z5KMGQ');` }} />
        <script async src="https://www.googletagmanager.com/gtag/js?id=G-MLD2PXL1RQ" />
        <script dangerouslySetInnerHTML={{ __html: `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','G-MLD2PXL1RQ');` }} />
        
        {/* Preconnect to Google services */}
        <link rel="preconnect" href="https://www.googletagmanager.com" />
        <link rel="preconnect" href="https://www.google-analytics.com" />
        <link rel="preconnect" href="https://api.skillsnaplearning.com" />

        {/* Additional favicons for older browsers */}
        <meta name="msapplication-TileColor" content="#0c1e3d" />
        <meta name="theme-color" content="#0c1e3d" />

      </head>
      <body className={poppins.className}>
        {/* Google Tag Manager (noscript) */}
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-M2Z5KMGQ"
            height="0"
            width="0"
            style={{ display: 'none', visibility: 'hidden' }}
          />
        </noscript>
        {children}
      </body>
      {/* <GoogleAnalytics gaId="G-3Z5Y46Z7GJ" /> */}
    </html>
  );
}