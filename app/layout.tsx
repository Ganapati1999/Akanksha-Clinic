import type { Metadata, Viewport } from 'next'
import { Inter, Poppins } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { FloatingWhatsApp } from '@/components/floating-whatsapp'

const inter = Inter({ 
  subsets: ["latin"],
  variable: '--font-inter',
  display: 'swap'
})

const poppins = Poppins({ 
  subsets: ["latin"],
  weight: ['400', '500', '600', '700'],
  variable: '--font-poppins',
  display: 'swap'
})

export const metadata: Metadata = {
  title: {
    default: 'Akanksha Clinic | Multi-Specialty Healthcare in Maharashtra',
    template: '%s | Akanksha Clinic'
  },
  description: 'Akanksha Clinic is a trusted multi-specialty healthcare center in Maharashtra offering comprehensive medical services including general medicine, pediatrics, gynecology, and more. Book your appointment today.',
  keywords: ['clinic in Maharashtra', 'healthcare Maharashtra', 'multi-specialty clinic', 'doctor appointment Maharashtra', 'Akanksha Clinic', 'medical center Maharashtra'],
  authors: [{ name: 'Akanksha Clinic' }],
  creator: 'Akanksha Clinic',
  openGraph: {
    images: [{ url: '/logo.png', width: 800, height: 800, alt: 'Akanksha Clinic Logo' }],
    type: 'website',
    locale: 'en_IN',
    url: 'https://akankshaClinic.com',
    siteName: 'Akanksha Clinic',
    title: 'Akanksha Clinic | Multi-Specialty Healthcare in Maharashtra',
    description: 'Trusted multi-specialty healthcare center in Maharashtra offering comprehensive medical services.',
  },
  twitter: {
    images: ['/logo.png'],
    card: 'summary_large_image',
    title: 'Akanksha Clinic | Multi-Specialty Healthcare in Maharashtra',
    description: 'Trusted multi-specialty healthcare center in Maharashtra offering comprehensive medical services.',
  },
  robots: {
    index: true,
    follow: true,
  },
}

export const viewport: Viewport = {
  themeColor: '#0891b2',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${poppins.variable}`}>
      <body className="font-sans antialiased min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-1">
          {children}
        </main>
        <Footer />
        <FloatingWhatsApp />
        <Analytics />
      </body>
    </html>
  )
}
