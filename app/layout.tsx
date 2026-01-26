
import Link from 'next/link';
import type { ReactNode } from "react";
import type { Metadata } from 'next';
import Header from './components/header'
import RSVP from './components/rsvp';
import "./globals.css";
import { Zalando_Sans_Expanded } from "next/font/google";
import { GoogleAnalytics } from '@next/third-parties/google'

// If you only need normal + bold, keep it simple:
const zalando = Zalando_Sans_Expanded({
  subsets: ["latin"],
  weight: ["400", "700"],
  display: "swap",
});
export const metadata: Metadata = {
  title: "Pageflow - RSVP Speed Reading Tool",
  description: "Pageflow is a modern RSVP (Rapid Serial Visual Presentation) speed reading application. Improve your reading speed with customizable WPM settings and a clean, intuitive interface.",
  keywords: ["speed reading", "RSVP", "reading app", "WPM", "rapid serial visual presentation"],
  authors: [{ name: "Dennis Cejvan" }],
  openGraph: {
    title: "Pageflow - RSVP Speed Reader",
    description: "A modern RSVP speed reading application to improve your reading efficiency.",
    url: "https://pageflow-six.vercel.app/", // Replace with your actual domain
    siteName: "Pageflow",
    type: "website",
    images: [
      {
        url: "'../public/pageflow.png'",
        width: 1200,
        height: 630,
        alt: "Pageflow RSVP Reader",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Pageflow - RSVP Speed Reading Tool",
    description: "Improve your reading speed with Pageflow's RSVP technology.",
    images: ['../public/pageflow.png'],
  },
};
export default function RootLayout({
  children,
}: {
  children: ReactNode
}) {
  return (
    <html lang="en">
      <head>
         <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#0b0f14" />
        <link rel="canonical" href="https://pageflow-six.vercel.app/" />
  
        <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css" />
     </head>
      
      <body className={zalando.className}>
        <nav>
          {/* Prefetched when the link is hovered or enters the viewport */}
          <Header/>
         
        </nav>
        {children}
        <GoogleAnalytics gaId="G-XXXXXXXXXX" />
      </body>
    </html>
  )
}