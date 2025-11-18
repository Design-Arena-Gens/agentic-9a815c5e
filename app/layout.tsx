import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Miscelánea La Esperanza - Tu tienda de confianza',
  description: 'Encuentra todo lo que necesitas en nuestra miscelánea: abarrotes, bebidas, snacks, artículos de limpieza y mucho más.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  )
}
