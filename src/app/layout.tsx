import type { Metadata, Viewport } from 'next';
import './globals.css';
import { Toaster } from '@/components/ui/toaster';
import { Fraunces, Inter, IBM_Plex_Mono } from 'next/font/google';
import { ThemeProvider } from '@/components/ThemeProvider';
import { FirebaseClientProvider } from '@/firebase';
import Script from 'next/script';
import { CrispProvider } from '@/components/CrispProvider';
import { VERIFIED_COUNTRY_COUNT } from '@/lib/coverage';

const fraunces = Fraunces({
  subsets: ['latin'],
  // Using 'variable' is more robust with Turbopack for variable fonts
  weight: 'variable',
  variable: '--font-headline',
  display: 'swap',
});

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
});

const plexMono = IBM_Plex_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-mono',
  display: 'swap',
});

const siteTitle = "Going Abroad in 2026? Check Holidays First — Utsavs";
const siteDescription = `Verified festival and public-holiday dates for ${VERIFIED_COUNTRY_COUNT} countries today, each linked to its source. More countries are added as they are verified.`;

export const metadata: Metadata = {
  metadataBase: new URL('https://www.utsavs.com'),
  title: siteTitle,
  description: siteDescription,
  applicationName: 'Utsavs',
  appleWebApp: {
    title: 'Utsavs',
    statusBarStyle: 'default',
    capable: true,
  },
  openGraph: {
    title: siteTitle,
    description: siteDescription,
    type: 'website',
    siteName: 'Utsavs Global Intelligence',
    images: [{
      url: 'https://i.postimg.cc/bwJWCywk/Accessories-for-Airport-Travel.jpg',
      width: 1200,
      height: 630,
      alt: 'Utsavs Global Holiday Intelligence',
    }],
  },
  twitter: {
    card: 'summary_large_image',
    title: siteTitle,
    description: siteDescription,
    images: ['https://i.postimg.cc/bwJWCywk/Accessories-for-Airport-Travel.jpg'],
  }
};

export const viewport: Viewport = {
  themeColor: "#0F1428",
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${fraunces.variable} ${inter.variable} ${plexMono.variable} font-sans antialiased`}>
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-4KFQ8L5SKW"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-4KFQ8L5SKW');
          `}
        </Script>
        <Script id="crisp-chat" strategy="afterInteractive">
          {`
            window.$crisp=[];
            window.CRISP_WEBSITE_ID="bddbc2df-e9be-4055-8157-00aa2a196901";
            (function(){
              d=document;s=d.createElement("script");s.src="https://client.crisp.chat/l.js";s.async=1;
              d.getElementsByTagName("head")[0].appendChild(s);
            })();
          `}
        </Script>
        <FirebaseClientProvider>
          <ThemeProvider
              attribute="class"
              defaultTheme="dark"
              enableSystem={false}
              disableTransitionOnChange
            >
            <div className="flex min-h-screen flex-col">
              <CrispProvider />
              {children}
            </div>
            <Toaster />
          </ThemeProvider>
        </FirebaseClientProvider>
      </body>
    </html>
  );
}
