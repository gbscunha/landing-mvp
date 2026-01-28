import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Explique sua ideia. Eu analiso e te respondo.',
  description: 'Transforme sua ideia em um projeto digital. Landing pages, sites institucionais e MVPs SaaS com processo claro e direto.',
  openGraph: {
    title: 'Explique sua ideia. Eu analiso e te respondo.',
    description: 'Transforme sua ideia em um projeto digital. Processo claro, comunicação direta.',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="pt-BR">
      <body className="bg-off-white text-dark antialiased">
        {children}
      </body>
    </html>
  )
}
