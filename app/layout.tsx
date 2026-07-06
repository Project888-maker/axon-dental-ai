import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'AXON AI — The AI Receptionist for UK Dental Practices',
  description: 'Stop losing patients to voicemail. AXON AI answers every call, qualifies patients, and books appointments automatically. Trusted by 65+ UK dental practices.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}