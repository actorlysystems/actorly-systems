import type { Metadata } from 'next';
import { Inter, Manrope } from 'next/font/google';
import './globals.css';
import {
  AnimationProvider,
  CursorFollower,
  PageTransition,
  Preloader,
  ScrollProgress,
  SmoothScrollProvider,
  ThemeProvider,
} from '@/components/animation';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const manrope = Manrope({
  subsets: ['latin'],
  variable: '--font-manrope',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Actorly Systems — Where Technology Meets Intelligence',
  description:
    'We build smart software, AI agents, and scalable web apps—helping businesses evolve with practical engineering and automation.',
  metadataBase: new URL('https://actorlysystems.space'),
  alternates: {
    canonical: './',
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: [
      { url: '/favicon.ico' },
      { url: '/assets/logos/favicon-32.png', sizes: '32x32', type: 'image/png' },
      { url: '/assets/logos/favicon-16.png', sizes: '16x16', type: 'image/png' },
    ],
    apple: [{ url: '/assets/logos/favicon-180.png', sizes: '180x180', type: 'image/png' }],
  },
  openGraph: {
    title: 'Actorly Systems — Where Technology Meets Intelligence',
    description:
      'Custom software, practical AI integrations, headless web applications, and cloud infrastructure.',
    url: 'https://actorlysystems.space/',
    siteName: 'Actorly Systems',
    type: 'website',
    images: [
      {
        url: '/assets/logos/actorly-logo-light-background.png',
        alt: 'Actorly Systems — Where Technology Meets Intelligence',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Actorly Systems — Where Technology Meets Intelligence',
    description:
      'Custom software, practical AI integrations, headless web applications, and cloud infrastructure.',
    images: ['/assets/logos/actorly-logo-light-background.png'],
  },
};

const ORGANIZATION_JSON_LD = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'Actorly Systems',
  url: 'https://actorlysystems.space',
  logo: 'https://actorlysystems.space/assets/logos/actorly-logo-transparent.png',
  email: 'actorlysystems@gmail.com',
  telephone: '+91 9699688530',
  sameAs: ['https://www.instagram.com/actorlysystems/'],
  description:
    'Where Technology Meets Intelligence. We build smart software, AI agents, and scalable web apps. Ready to upgrade? Let’s talk.',
};

const WEBSITE_JSON_LD = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: 'Actorly Systems',
  url: 'https://actorlysystems.space',
};

const THEME_INIT_SCRIPT = `(function(){try{var k='actorly_theme_v1';var s=localStorage.getItem(k);var m=s==='light'||s==='dark'?s:(window.matchMedia('(prefers-color-scheme: light)').matches?'light':'dark');if(m==='dark'){document.documentElement.classList.add('dark');document.documentElement.setAttribute('data-theme','dark');}else{document.documentElement.classList.remove('dark');document.documentElement.setAttribute('data-theme','light');}}catch(e){document.documentElement.classList.add('dark');}})();`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${manrope.variable} dark`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(ORGANIZATION_JSON_LD) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(WEBSITE_JSON_LD) }}
        />
      </head>
      <body className="min-h-screen flex flex-col antialiased selection:bg-teal/30 selection:text-graphite dark:selection:text-white">
        <ThemeProvider>
          <AnimationProvider>
            <Preloader />
            <ScrollProgress />
            <CursorFollower />
            <SmoothScrollProvider>
              <Navbar />
              <main className="flex-1">
                <PageTransition>{children}</PageTransition>
              </main>
              <Footer />
            </SmoothScrollProvider>
          </AnimationProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
