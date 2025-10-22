import type React from "react"
import type { Metadata } from "next"
import { Inter } from 'next/font/google'
// <CHANGE> Removed the RainbowKit CSS import that was causing MIME type errors
import "./globals.css"
import Navbar from "@/components/navbar"
import Providers from "@/components/providers"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "DataReel – Scroll the world's data",
  description: "Upload short clips or posts, store them on Lighthouse, and mint DataCoins you truly own.",
    generator: 'v0.app'
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.className} bg-slate-950 text-slate-50`}>
        <Providers>
          <Navbar />
          {children}
        </Providers>
      </body>
    </html>
  )
}
