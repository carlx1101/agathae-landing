import type { Metadata } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const _geist = Geist({ subsets: ["latin"] });
const _geistMono = Geist_Mono({ subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL('https://agathaehr.com'),
  title: {
    default: 'AgathaeHR | Enterprise HRMS in Malaysia',
    template: '%s | AgathaeHR',
  },
  description:
    'AgathaeHR is an enterprise-grade HRMS platform for Malaysian businesses, covering payroll, leave, attendance, performance, recruitment, and employee development.',
  keywords: [
    'HRMS Malaysia',
    'enterprise HRMS',
    'payroll software',
    'leave management',
    'attendance tracking',
    'recruitment software',
    'employee performance management',
    'AgathaeHR',
  ],
  applicationName: 'AgathaeHR',
  category: 'business',
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    url: '/',
    title: 'AgathaeHR | Enterprise HRMS in Malaysia',
    description:
      'All-in-one enterprise HRMS for payroll, workforce operations, talent growth, and people analytics.',
    siteName: 'AgathaeHR',
    images: [
      {
        url: '/images/logo.jpg',
        width: 1200,
        height: 630,
        alt: 'AgathaeHR',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'AgathaeHR | Enterprise HRMS in Malaysia',
    description:
      'Modern HRMS platform for payroll, leave, attendance, recruitment, and performance management.',
    images: ['/images/logo.jpg'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
  },
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className="font-sans antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
