import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import './globals.css'
import './portfolio.css'

export const metadata: Metadata = {
  title: 'Masembe Brian | Final Exam Submission',
  description: 'Academic profile and final examination submission for Masembe Brian.',
  generator: 'v0.app',
  icons: {
    icon: [
      {
        url: '/final-exam-submission/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/final-exam-submission/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/final-exam-submission/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/final-exam-submission/apple-icon.png',
  },
}

export const viewport: Viewport = {
  colorScheme: 'light dark',
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: 'white' },
    { media: '(prefers-color-scheme: dark)', color: 'black' },
  ],
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <head>
        <link
          href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css"
          rel="stylesheet"
          crossOrigin="anonymous"
        />
      </head>
      <body className="antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
