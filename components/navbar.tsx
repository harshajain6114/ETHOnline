"use client"

import Link from "next/link"
import { CustomConnectButton } from "./connect-wallet-button"

export default function Navbar() {
  return (
    <nav className="sticky top-0 z-50 backdrop-blur-md bg-slate-950/80 border-b border-slate-800/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <div className="w-8 h-8 bg-gradient-to-br from-indigo-500 to-cyan-500 rounded-lg flex items-center justify-center font-bold text-white text-sm group-hover:shadow-lg group-hover:shadow-indigo-500/50 transition-shadow duration-300">
              DR
            </div>
            <span className="text-lg font-bold text-slate-50 hidden sm:inline">DataReel</span>
          </Link>

          {/* Nav Links */}
          <div className="hidden md:flex items-center gap-8">
            <Link href="/" className="text-slate-300 hover:text-slate-50 transition-colors duration-200 font-medium">
              Home
            </Link>
            <Link
              href="/feed"
              className="text-slate-300 hover:text-slate-50 transition-colors duration-200 font-medium"
            >
              Feed
            </Link>
            <Link
              href="/create"
              className="text-slate-300 hover:text-slate-50 transition-colors duration-200 font-medium"
            >
              Create
            </Link>
          </div>

          {/* Connect Wallet Button */}
          <div className="flex items-center gap-4">
            <CustomConnectButton />
          </div>
        </div>
      </div>
    </nav>
  )
}
