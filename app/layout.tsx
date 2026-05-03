import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Zoom Meeting Action Item Extractor',
  description: 'Extract action items from Zoom recordings automatically. Assign owners, create follow-up tasks, and keep your team accountable.'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="7a8af23d-59a9-4201-b1d1-ca7f20303fb0"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  )
}
