import type { Metadata } from 'next'
import { Geist, Geist_Mono, Poppins, Pacifico, Great_Vibes, Dancing_Script } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const _geist = Geist({ subsets: ["latin"] });
const _geistMono = Geist_Mono({ subsets: ["latin"] });
const _poppins = Poppins({ 
  weight: ['400', '500', '600', '700'],
  subsets: ["latin"],
  variable: '--font-poppins'
});
const _pacifico = Pacifico({
  weight: '400',
  subsets: ["latin"],
  variable: '--font-pacifico'
});
const _greatVibes = Great_Vibes({
  weight: '400',
  subsets: ["latin"],
  variable: '--font-great-vibes'
});
const _dancingScript = Dancing_Script({
  weight: '700',
  subsets: ["latin"],
  variable: '--font-dancing-script'
});

export const metadata: Metadata = {
  title: 'HBD Kerla Ponney! 👸✨',
  description: 'Happy 17th Birthday Celebration with confetti and surprises!',
  generator: 'v0.app',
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
    <html lang="ta">
      <body className="font-sans antialiased">
        {children}
        <Analytics />
      </body>
    </html>
  )
}
