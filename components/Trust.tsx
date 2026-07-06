import { Shield, AlertTriangle, Lock, UserX, PhoneForwarded, CheckCircle } from 'lucide-react'

const items = [
  { icon: AlertTriangle, text: 'Never gives clinical advice or treatment recommendations' },
  { icon: UserX, text: 'Never quotes treatment prices — routes to a human instantly' },
  { icon: PhoneForwarded, text: 'Never handles complaints — immediate transfer to practice manager' },
  { icon: Lock, text: 'Never collects unnecessary patient data' },
  { icon: Shield, text: 'Always transfers to a human when patient is distressed or confused' },
  { icon: CheckCircle, text: '100% GDPR compliant — UK-hosted, encrypted, full DPA provided' },
]

export default function Trust() {
  return (
    <section className="py-24 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="glass-gold rounded-3xl p-8 lg:p-12">
          <div className="flex items-center gap-3 mb-2">
            <Shield className="w-8 h-8 text-brand-gold" />
            <h2 className="text-3xl lg:text-4xl font-black">Built for Trust.<br /><span className="text-gradient-gold">Constrained by Design.</span></h2>
          </div>
          <p className="text-gray-400 mb-8 mt-4">The AI has one job: book the appointment. It is deliberately limited so it cannot cause harm, give wrong information, or create liability for your practice.</p>
          <div className="grid md:grid-cols-2 gap-4">
            {items.map((item, i) => (
              <div key={i} className="flex items-start gap-3 bg-brand-bg/50 rounded-xl p-4">
                <item.icon className="w-5 h-5 text-brand-gold flex-shrink-0 mt-0.5" />
                <span className="text-sm text-gray-300 leading-relaxed">{item.text}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}