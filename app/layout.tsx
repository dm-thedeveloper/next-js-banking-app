import type { Metadata } from 'next'
import { Inter, IBM_Plex_Sans } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' })

const ibm_plex_serif = IBM_Plex_Sans({
  subsets: ['latin'],
  variable: '--font-geist-sans',
})
export const metadata: Metadata = {
  title: 'Dost Muhammad',
  description: 'A Next.js Full Stack Banking App by JavaScript Mastery',
  icons: {
    icon: '/icons/logo.svg',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body
        className={`${inter.variable} ${ibm_plex_serif.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  )
}
