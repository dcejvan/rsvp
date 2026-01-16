
import Link from 'next/link';
import type { ReactNode } from "react";
import Header from './components/header'
export default function RootLayout({
  children,
}: {
  children: ReactNode
}) {
  return (
    <html lang="en">
      <body>
        <nav>
          {/* Prefetched when the link is hovered or enters the viewport */}
          <Header/>
         
        </nav>
        {children}
      </body>
    </html>
  )
}