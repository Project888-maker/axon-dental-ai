import { Check } from 'lucide-react'

const tiers = [
  {
    name: 'Reception',
    setup: '£1,500',
    price: '£495',
    period: '/month',
    features: ['AI phone receptionist 24/7','Live calendar integration','SMS booking confirmations','Call transcripts & logs','Email support'],
    popular: false,
    cta: 'Get Started'
  },
  {
    name: 'Reception+',
    setup: '£2,500',
    price: '£795',
    period: '/month',
    features: ['Everything in Reception','Website AI chatbot','48hr & 24hr reminder automation','Automated review generation','Priority support'],
    popular: true,
    cta: 'Most Popular — Book Demo'
  },
  {
    name: 'Full Practice',
    setup: '£4,500',
    price: '£1,295',
    period: '/month',
    features: ['Everything in Reception+','Patient reactivation campaigns','Live performance dashboard','Monthly strategy call','Dedicated account manager'],
    popular: false,
    cta: 'Book a Call'
  },
]

export default function Pricing() {
  return (
    <section id="pricing" className="py-24 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <div className="text-brand-gold text-sm font-semibold tracking-widest uppercase mb-3">Pricing</div>
          <h2 className="text-4xl lg:text-5xl font-black">Simple, Transparent<br /><span className="text-gradient-gold">No Hidden Fees</span></h2>
          <p className="text-gray-400 mt-4">No long-term contracts. Monthly rolling. Cancel anytime.</p>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {tiers.map((t, i) => (
            <div key={i} className={`relative rounded-2xl p-8 flex flex-col ${
              t.popular ? 'glass-gold glow-gold border-brand-gold/40' : 'glass'
            }`}>
              {t.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-brand-gold text-brand-bg text-xs font-black px-4 py-1 rounded-full whitespace-nowrap">MOST POPULAR</div>
              )}
              <div className="mb-6">
                <div className="font-bold text-gray-400 text-sm mb-1">{t.name}</div>
                <div className="text-4xl font-black">{t.price}<span className="text-lg font-normal text-gray-400">{t.period}</span></div>
                <div className="text-sm text-gray-500 mt-1">{t.setup} one-time setup</div>
              </div>
              <ul className="space-y-3 mb-8 flex-1">
                {t.features.map((f, j) => (
                  <li key={j} className="flex items-start gap-2 text-sm">
                    <Check className="w-4 h-4 text-brand-gold flex-shrink-0 mt-0.5" />
                    <span className="text-gray-300">{f}</span>
                  </li>
                ))}
              </ul>
              <a href="#cta" className={`w-full py-3 rounded-xl font-bold text-sm text-center transition block ${
                t.popular ? 'bg-brand-gold text-brand-bg hover:bg-brand-gold/90 animate-pulse-gold' : 'border border-brand-gold/30 text-white hover:border-brand-gold/60 hover:bg-brand-gold/5'
              }`}>{t.cta}</a>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}