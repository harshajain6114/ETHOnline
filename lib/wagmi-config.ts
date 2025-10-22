import { getDefaultConfig } from "@rainbow-me/rainbowkit"
import { mainnet, polygon, polygonMumbai, sepolia } from "wagmi/chains"

export const wagmiConfig = getDefaultConfig({
  appName: "DataReel",
  projectId: process.env.NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID || "YOUR_WALLETCONNECT_PROJECT_ID",
  chains: [mainnet, polygon, polygonMumbai, sepolia],
  ssr: true,
})
