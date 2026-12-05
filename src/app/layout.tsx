import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

const ultra = localFont({
  src: "../../public/ultra.woff2",
  variable: "--font-ultra",
  display: "swap",
});

const ziraBody = localFont({
  src: "../../public/zirabody.woff2",
  variable: "--font-zira-body",
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://zirachifoundation.org';
const siteName = "Zira Childcare Foundation";
const defaultDescription = "Empowering children with special needs across Africa. Providing resources, support, and advocacy for families.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: siteName,
    template: `%s | ${siteName}`,
  },
  description: defaultDescription,
  keywords: [
    'special needs children',
    'Africa',
    'nonprofit',
    'foundation',
    'children support',
    'disability advocacy',
    'family resources',
    'inclusive education',
  ],
  authors: [{ name: siteName }],
  creator: siteName,
  publisher: siteName,
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: siteUrl,
    siteName: siteName,
    title: siteName,
    description: defaultDescription,
    images: [
      {
        url: '/logo.png',
        width: 1200,
        height: 630,
        alt: `${siteName} - Empowering children with special needs across Africa`,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: siteName,
    description: defaultDescription,
    images: ['/logo.png'],
    creator: '@zirachildcarefoundation', // Update with actual Twitter handle if available
  },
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
  verification: {
    // Add these when you have the verification codes
    // google: 'your-google-verification-code',
    // yandex: 'your-yandex-verification-code',
    // bing: 'your-bing-verification-code',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${ultra.variable} ${ziraBody.variable} overflow-x-hidden tracking-tighter`}>
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-100 focus:px-4 focus:py-2 focus:bg-green-700 focus:text-white focus:rounded-md focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2"
        >
          Skip to main content
        </a>
        {children}
      </body>
    </html>
  );
}
