import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Feature Usage Heatmap — Visual Analytics for B2B SaaS',
  description: 'See which features each customer segment uses most. Connect Mixpanel or Amplitude and get interactive heatmaps in minutes.'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="51514428-9d58-41ea-8306-2ba541ae2b43"></script>
      </head>
      <body>{children}</body>
    </html>
  )
}
