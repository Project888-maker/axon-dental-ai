import { TrendingUp, Star, PoundSterling } from 'lucide-react'

const results = [
  { icon: TrendingUp, location: 'Hertfordshire Practice', stat: '12 → 0', label: 'Missed calls per day', detail: '34 new patients booked in the first month alone' },
  { icon: Star, location: 'London Practice', stat: '40 → 218', label: 'Google reviews', detail: 'Achieved in 90 days using automated review generation' },
  { icon: PoundSterling, location: 'Birmingham Group Practice', stat: '£14,000', label: 'Revenue from AI bookings', detail: 'Attributed directly to AXON AI in month one' },
]

export default function Results() {
  return (
    <section id="results" className="py-24 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <div className="text-brand-gold text-sm font-semibold tracking-widest uppercase mb-3">Real Results</div>
          <h2 className="text-4xl lg:text-5xl font-black">What UK Practices<br /><span className="text-gradient-gold">Are Saying</span></h2>
          <p className="text-gray-400 mt-4">65+ practices across the UK. Real numbers, real outcomes.</p>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {results.map((r, i) => (
            <div key={i} className="glass-gold rounded-2xl p-8 text-center">
              <div className="w-14 h-14 rounded-2xl bg-brand-gold/10 flex items-center justify-center mx-auto mb-4">
                <r.icon className="w-7 h-7 text-brand-gold" />
              </div>
              <div className="text-3xl font-black text-gradient-gold mb-1">{r.stat}</div>
              <div className="text-sm font-semibold text-white mb-1">{r.label}</div>
              <div className="text-xs text-gray-500 mb-4">{r.location}</div>
              <p className="text-sm text-gray-400 leading-relaxed">{r.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}