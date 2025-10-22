"use client"

import { ConnectButton } from "@rainbow-me/rainbowkit"

export function CustomConnectButton() {
   return (
    <div className="mt-6">
      <div className="relative group">
        {/* Glowing border effect */}
        <div className="absolute -inset-1 bg-gradient-to-r from-pink-500 via-cyan-400 to-green-400 rounded-lg blur opacity-25 group-hover:opacity-50 transition duration-300"></div>
        
        <div className="relative">
          <ConnectButton
            showBalance={false}
            chainStatus="icon"
            accountStatus="avatar"
          />
        </div>
      </div>
    </div>
  );
}
