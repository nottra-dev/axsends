import type { Metadata } from 'next'
import './globals.css'
import Sidebar from '@/components/Sidebar'
import ErrorBoundary from '@/components/ErrorBoundary'

export const metadata: Metadata = {
  metadataBase: new URL('https://axsends.vercel.app'),
  title: 'axsends — Dropshipping Automation | Costruito da Nottra',
  description: 'Piattaforma avanzata di automazione dropshipping, AI copy, video ads e web studio costruita da Nottra.',
  authors: [{ name: 'Nottra' }],
  creator: 'Nottra',
  publisher: 'Nottra',
  openGraph: {
    type: 'website',
    locale: 'it_IT',
    url: '/',
    siteName: 'axsends',
    title: 'axsends — Dropshipping Automation',
    description: 'Prodotti reali, AI, ads, landing e automazioni in un’unica piattaforma self-hosted.',
    images: [
      {
        url: '/launch/kit/screens/01-landing.png',
        width: 1920,
        height: 1080,
        alt: 'axsends — dashboard e landing',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'axsends — Dropshipping Automation',
    description: 'Prodotti reali, AI, ads, landing e automazioni in un’unica piattaforma self-hosted.',
    images: ['/launch/kit/screens/01-landing.png'],
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang='it'>
      <body>
        <ErrorBoundary>
          <div className='flex min-h-screen flex-col md:flex-row'>
            <Sidebar />
            <div className='flex-1 flex flex-col min-w-0'>
              <main className='flex-1 p-4 sm:p-6 md:p-10 overflow-x-hidden'>{children}</main>
              <footer className='mx-4 sm:mx-6 md:mx-10 mb-6 border-t border-white/5 pt-5 pb-2 text-xs text-white/50 flex flex-col sm:flex-row items-center justify-between gap-3'>
                <div className='flex items-center gap-2'>
                  <span className='h-2 w-2 rounded-full bg-emerald-400 animate-pulse' />
                  <span>axsends &bull; Piattaforma E-commerce &amp; Dropshipping</span>
                </div>
                <div className='font-medium text-white/70'>
                  Costruito con cura e dedizione da <span className='text-brand font-semibold'>Nottra</span>
                </div>
              </footer>
            </div>
          </div>
        </ErrorBoundary>
      </body>
    </html>
  )
}
