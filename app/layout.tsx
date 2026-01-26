
import Link from 'next/link';
import type { ReactNode } from "react";
import Header from './components/header'
import RSVP from './components/rsvp';
import "./globals.css";
import { Zalando_Sans_Expanded } from "next/font/google";

// If you only need normal + bold, keep it simple:
const zalando = Zalando_Sans_Expanded({
  subsets: ["latin"],
  weight: ["400", "700"],
  display: "swap",
});
export default function RootLayout({
  children,
}: {
  children: ReactNode
}) {
  return (
    <html lang="en">
      <body className={zalando.className}>
        <nav>
          {/* Prefetched when the link is hovered or enters the viewport */}
          <Header/>
         
        </nav>
        {children}
      </body>
    </html>
  )
}