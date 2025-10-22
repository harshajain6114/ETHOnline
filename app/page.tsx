import Hero from "@/components/hero"
import FeatureCard from "@/components/feature-card"

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950">
      <Hero />

      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12 text-slate-50">How DataReel Works</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <FeatureCard
              number={1}
              title="Connect Wallet"
              description="Link your MetaMask or Web3 wallet to get started on the DataReel platform."
              icon="🔗"
            />
            <FeatureCard
              number={2}
              title="Upload Data"
              description="Share your short videos or posts directly to Lighthouse decentralized storage."
              icon="📤"
            />
            <FeatureCard
              number={3}
              title="Mint DataCoin"
              description="Transform your content into unique DataCoins and own your data forever."
              icon="💎"
            />
          </div>
        </div>
      </section>

      <section className="py-12 px-4 sm:px-6 lg:px-8 border-t border-slate-800">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-slate-400 text-sm">Built for Lighthouse + 1MB Hackathon</p>
        </div>
      </section>
    </main>
  )
}
