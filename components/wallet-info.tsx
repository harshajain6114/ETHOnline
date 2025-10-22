"use client"

import { useAccount, useBalance } from "wagmi"
import { Card } from "@/components/ui/card"
import { Skeleton } from "@/components/ui/skeleton"

export default function WalletInfo() {
  const { address, isConnected } = useAccount()
  const { data: balance, isLoading } = useBalance({
    address: address,
  })

  if (!isConnected) {
    return null
  }

  return (
    <Card className="backdrop-blur-md bg-white/5 border border-white/10 p-4">
      <div className="space-y-3">
        <div>
          <p className="text-xs text-slate-400 uppercase tracking-wide">Wallet Address</p>
          <p className="text-sm font-mono text-slate-50 mt-1">{address}</p>
        </div>

        <div>
          <p className="text-xs text-slate-400 uppercase tracking-wide">Balance</p>
          {isLoading ? (
            <Skeleton className="h-5 w-24 mt-1" />
          ) : (
            <p className="text-sm text-slate-50 mt-1">
              {balance?.formatted.slice(0, 6)} {balance?.symbol}
            </p>
          )}
        </div>
      </div>
    </Card>
  )
}
