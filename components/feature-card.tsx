interface FeatureCardProps {
  number: number
  title: string
  description: string
  icon: string
}

export default function FeatureCard({ number, title, description, icon }: FeatureCardProps) {
  return (
    <div className="group backdrop-blur-md bg-white/5 border border-white/10 rounded-2xl p-8 hover:border-indigo-500/50 transition-all duration-300 hover:shadow-lg hover:shadow-indigo-500/10">
      <div className="flex items-start gap-4">
        <div className="flex-shrink-0">
          <div className="flex items-center justify-center h-12 w-12 rounded-lg bg-gradient-to-br from-indigo-500 to-cyan-500 text-white font-bold text-lg">
            {number}
          </div>
        </div>
        <div className="flex-1">
          <h3 className="text-xl font-semibold text-slate-50 mb-2">{title}</h3>
          <p className="text-slate-400 leading-relaxed">{description}</p>
        </div>
      </div>
    </div>
  )
}
