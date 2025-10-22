"use client"

import { useAccount, useBalance, useNetwork } from "wagmi"

export function useWallet() {
  const { address, isConnected, isConnecting, isDisconnected } = useAccount()
  const { data: balance } = useBalance({ address })
  const { chain } = useNetwork()

  return {
    address,
    isConnected,
    isConnecting,
    isDisconnected,
    balance: balance?.formatted,
    balanceSymbol: balance?.symbol,
    chain,
  }
}
