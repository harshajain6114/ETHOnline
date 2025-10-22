"use client"

import { useState, useEffect } from "react"
import ReelCard from "@/components/reel-card"
import { Skeleton } from "@/components/ui/skeleton"

interface Reel {
  id: number
  title: string
  creator: string
  thumbnail: string
  views: number
}

export default function FeedPage() {
  const [reels, setReels] = useState<Reel[]>([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // Simulate fetching reels from API
    const mockReels: Reel[] = [
      {
        id: 1,
        title: "Amazing Web3 Tutorial",
        creator: "0x1234...5678",
        thumbnail: "/web3-tutorial.jpg",
        views: 1250,
      },
      {
        id: 2,
        title: "Lighthouse Storage Demo",
        creator: "0x8765...4321",
        thumbnail: "/decentralized-storage.png",
        views: 3420,
      },
      {
        id: 3,
        title: "DataCoin Minting Guide",
        creator: "0xabcd...efgh",
        thumbnail: "/cryptocurrency-minting.jpg",
        views: 2150,
      },
      {
        id: 4,
        title: "Smart Contract Basics",
        creator: "0x5678...1234",
        thumbnail: "/smart-contracts-concept.png",
        views: 4890,
      },
      {
        id: 5,
        title: "NFT Creation Tutorial",
        creator: "0xijkl...mnop",
        thumbnail: "/nft-creation.jpg",
        views: 2340,
      },
      {
        id: 6,
        title: "Wallet Security Tips",
        creator: "0xqrst...uvwx",
        thumbnail: "/crypto-wallet-security.jpg",
        views: 5670,
      },
    ]

    // Simulate loading delay
    setTimeout(() => {
      setReels(mockReels)
      setIsLoading(false)
    }, 800)
  }, [])

  return (
    <main className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 pt-8 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-12">
          <h1 className="text-4xl font-bold text-slate-50 mb-2">Discover Content</h1>
          <p className="text-slate-400">Explore amazing reels from creators worldwide</p>
        </div>

        {/* Reels Grid */}
        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="space-y-4">
                <Skeleton className="h-48 w-full rounded-2xl" />
                <Skeleton className="h-6 w-3/4" />
                <Skeleton className="h-4 w-1/2" />
              </div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {reels.map((reel) => (
              <ReelCard key={reel.id} reel={reel} />
            ))}
          </div>
        )}

        {/* Empty State */}
        {!isLoading && reels.length === 0 && (
          <div className="flex flex-col items-center justify-center py-20">
            <div className="text-center">
              <p className="text-slate-400 text-lg mb-4">No reels found</p>
              <p className="text-slate-500 text-sm">Check back later for new content</p>
            </div>
          </div>
        )}
      </div>
    </main>
  )
}
