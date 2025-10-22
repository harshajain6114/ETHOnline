import Image from "next/image"
import { Button } from "@/components/ui/button"

interface ReelCardProps {
  reel: {
    id: number
    title: string
    creator: string
    thumbnail: string
    views: number
  }
}

export default function ReelCard({ reel }: ReelCardProps) {
  return (
    <div className="group backdrop-blur-md bg-white/5 border border-white/10 rounded-2xl overflow-hidden hover:border-cyan-500/50 transition-all duration-300 hover:shadow-lg hover:shadow-cyan-500/10">
      {/* Thumbnail */}
      <div className="relative h-48 overflow-hidden bg-slate-900">
        <Image
          src={reel.thumbnail || "/placeholder.svg"}
          alt={reel.title}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-300"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      </div>

      {/* Content */}
      <div className="p-6">
        <h3 className="text-lg font-semibold text-slate-50 mb-2 line-clamp-2">{reel.title}</h3>

        <div className="flex items-center justify-between mb-4">
          <p className="text-sm text-slate-400">{reel.creator}</p>
          <p className="text-sm text-cyan-400 font-medium">{reel.views.toLocaleString()} views</p>
        </div>

        <Button className="w-full bg-gradient-to-r from-indigo-600 to-cyan-600 hover:from-indigo-700 hover:to-cyan-700 text-white font-semibold py-2 rounded-lg transition-all duration-200">
          View Details
        </Button>
      </div>
    </div>
  )
}
