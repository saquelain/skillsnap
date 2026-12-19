import type { Metadata } from "next";
import localFont from "next/font/local";
// import { GoogleAnalytics, GoogleTagManager } from '@next/third-parties/google';
import "./globals.css";
import LeadCapturePopup from "@/components/shared/LeadCapturePopup";


// Poppins is self-hosted so builds don't depend on downloading from Google Fonts.
const poppins = localFont({
  src: [
    { path: './fonts/poppins-latin-400.woff2', weight: '400', style: 'normal' },
    { path: './fonts/poppins-latin-500.woff2', weight: '500', style: 'normal' },
    { path: './fonts/poppins-latin-600.woff2', weight: '600', style: 'normal' },
    { path: './fonts/poppins-latin-700.woff2', weight: '700', style: 'normal' },
    { path: './fonts/poppins-latin-800.woff2', weight: '800', style: 'normal' },
  ],
  display: 'swap',
  preload: true,
  fallback: ['system-ui', 'arial'],
});

// Extra subsets (latin-ext includes the ₹ sign), only downloaded when a page uses them.
const poppinsLatinExt = localFont({
  src: [
    { path: './fonts/poppins-latin-ext-400.woff2', weight: '400', style: 'normal' },
    { path: './fonts/poppins-latin-ext-500.woff2', weight: '500', style: 'normal' },
    { path: './fonts/poppins-latin-ext-600.woff2', weight: '600', style: 'normal' },
    { path: './fonts/poppins-latin-ext-700.woff2', weight: '700', style: 'normal' },
    { path: './fonts/poppins-latin-ext-800.woff2', weight: '800', style: 'normal' },
  ],
  display: 'swap',
  preload: false,
  adjustFontFallback: false,
  declarations: [{ prop: 'unicode-range', value: 'U+0100-02BA, U+02BD-02C5, U+02C7-02CC, U+02CE-02D7, U+02DD-02FF, U+0304, U+0308, U+0329, U+1D00-1DBF, U+1E00-1E9F, U+1EF2-1EFF, U+2020, U+20A0-20AB, U+20AD-20C4, U+2113, U+2C60-2C7F, U+A720-A7FF' }],
});

const poppinsDevanagari = localFont({
  src: [
    { path: './fonts/poppins-devanagari-400.woff2', weight: '400', style: 'normal' },
    { path: './fonts/poppins-devanagari-500.woff2', weight: '500', style: 'normal' },
    { path: './fonts/poppins-devanagari-600.woff2', weight: '600', style: 'normal' },
    { path: './fonts/poppins-devanagari-700.woff2', weight: '700', style: 'normal' },
    { path: './fonts/poppins-devanagari-800.woff2', weight: '800', style: 'normal' },
  ],
  display: 'swap',
  preload: false,
  adjustFontFallback: false,
  declarations: [{ prop: 'unicode-range', value: 'U+0900-097F, U+1CD0-1CF4, U+1CF7-1CF9, U+200C-200D, U+20A8, U+20B9, U+20F0, U+25CC, U+A830-A839, U+A8E0-A8FF, U+11B00-11B0A' }],
});

// The range-limited subsets go first so the system fallbacks in `poppins` don't win.
const fontFamily = [poppinsLatinExt, poppinsDevanagari, poppins]
  .map((font) => font.style.fontFamily)
  .join(', ');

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
          fetchPriority="high"
          imageSizes="100vw"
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
      <body style={{ fontFamily }}>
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
        <LeadCapturePopup />
      </body>
      {/* <GoogleAnalytics gaId="G-3Z5Y46Z7GJ" /> */}
    </html>
  );
}