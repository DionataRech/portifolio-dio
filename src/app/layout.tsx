import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Dionata - Marketing de Performance & Growth',
  description: 'Gestor de Tráfego, Performance Marketing & Growth. Transformo investimentos em campanhas escaláveis e páginas que convertem.',
  keywords: ['Gestor de Tráfego', 'Performance Marketing', 'Landing Pages de Conversão', 'Google Ads', 'Meta Ads', 'CRO'],
  authors: [{ name: 'Dionata' }],
  openGraph: {
    title: 'Dionata - Marketing de Performance & Growth',
    description: 'Transformo investimentos em campanhas escaláveis e páginas que convertem',
    type: 'website',
    locale: 'pt_BR',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="pt-BR">
      <body className={inter.className}>
        {children}
      </body>
    </html>
  )
}
