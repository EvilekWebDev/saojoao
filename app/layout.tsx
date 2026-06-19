import type { Metadata, Viewport } from 'next';
import { Pacifico, Inter } from 'next/font/google';
import Script from 'next/script';
import './globals.css';

// Fontes Google via next/font (otimização automática, sem CLS)
const pacifico = Pacifico({
  subsets: ['latin'],
  weight: '400',
  variable: '--font-pacifico',
  display: 'swap',
});

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

// URL base do site (pra Open Graph)
const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, '') ??
  'https://example.com';

// Metadados vindos de env vars (com fallback seguro)
const META_TITLE =
  process.env.NEXT_PUBLIC_META_TITLE ??
  '25 Receitas Campeãs de Festa Junina — Garanta Antes do Dia 24';

const META_DESCRIPTION =
  process.env.NEXT_PUBLIC_META_DESCRIPTION ??
  'As 25 receitas que mais vendem em barraca de Festa Junina. Testadas, com baixo custo e alto giro. Acesso imediato.';

const META_IMAGE =
  process.env.NEXT_PUBLIC_META_IMAGE ?? '/images/og-cover.jpg';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: META_TITLE,
    template: `%s | ${META_TITLE}`,
  },
  description: META_DESCRIPTION,
  applicationName: 'Receitas Juninas',
  keywords: [
    'receitas festa junina',
    'são joão',
    'receitas juninas para vender',
    'barraca festa junina',
    'canjica',
    'pamonha',
    'bolo de milho',
    'milho',
    'doces juninos',
  ],
  authors: [{ name: 'Receitas Juninas' }],
  creator: 'Receitas Juninas',
  publisher: 'Receitas Juninas',
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  openGraph: {
    type: 'website',
    locale: 'pt_BR',
    url: SITE_URL,
    siteName: 'Receitas Juninas',
    title: META_TITLE,
    description: META_DESCRIPTION,
    images: [
      {
        url: META_IMAGE,
        width: 1200,
        height: 630,
        alt: '25 Receitas Campeãs de Festa Junina',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: META_TITLE,
    description: META_DESCRIPTION,
    images: [META_IMAGE],
  },
  icons: {
    icon: [
      { url: '/favicon.svg', type: 'image/svg+xml' },
    ],
    apple: '/apple-touch-icon.png',
  },
  alternates: {
    canonical: SITE_URL,
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  themeColor: '#9D0208',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const fbPixelId = process.env.NEXT_PUBLIC_FB_PIXEL_ID;
  const gaId = process.env.NEXT_PUBLIC_GA_ID;

  return (
    <html lang="pt-BR" className={`${pacifico.variable} ${inter.variable}`}>
      <head>
        {/* Preconnect pra origens externas que possam ser usadas */}
        <link rel="preconnect" href="https://www.googletagmanager.com" />
        <link rel="preconnect" href="https://connect.facebook.net" />

        {/* Meta tags extras pra WhatsApp/Instagram */}
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta property="og:image:type" content="image/jpeg" />
        <meta name="theme-color" content="#9D0208" />
      </head>

      <body className="bg-creme-50 text-terra-900 antialiased">
        {/* Facebook Pixel — só injeta se a env var estiver definida */}
        {fbPixelId ? (
          <>
            <Script id="fb-pixel" strategy="afterInteractive">
              {`
                !function(f,b,e,v,n,t,s)
                {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
                n.callMethod.apply(n,arguments):n.queue.push(arguments)};
                if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
                n.queue=[];t=b.createElement(e);t.async=!0;
                t.src=v;s=b.getElementsByTagName(e)[0];
                s.parentNode.insertBefore(t,s)}(window, document,'script',
                'https://connect.facebook.net/en_US/fbevents.js');
                fbq('init', '${fbPixelId}');
                fbq('track', 'PageView');
              `}
            </Script>
            <noscript>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                height="1"
                width="1"
                alt=""
                src={`https://www.facebook.com/tr?id=${fbPixelId}&ev=PageView&noscript=1`}
                style={{ display: 'none' }}
              />
            </noscript>
          </>
        ) : null}

        {/* Google Analytics — só injeta se a env var estiver definida */}
        {gaId ? (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`}
              strategy="afterInteractive"
            />
            <Script id="ga-script" strategy="afterInteractive">
              {`
                window.dataLayer = window.dataLayer || [];
                function gtag(){dataLayer.push(arguments);}
                gtag('js', new Date());
                gtag('config', '${gaId}', { page_path: window.location.pathname });
              `}
            </Script>
          </>
        ) : null}

        {children}
      </body>
    </html>
  );
}
