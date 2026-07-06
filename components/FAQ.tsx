'use client'
import { useState } from 'react'
import { Plus, Minus } from 'lucide-react'

const faqs = [
  { q: 'Will it work with our existing practice management software?', a: 'Yes. AXON AI integrates with Dentally, SOE Software, Exact, R4, and Google Calendar. We handle the entire integration process during setup — your team does not need to do anything technical.' },
  { q: 'What happens if a patient is upset or has a dental emergency?', a: 'The AI is trained to detect distress, frustration, or emergency keywords and transfers the call to a human immediately. It never tries to handle a situation it is not qualified for.' },
  { q: 'How long does the setup take?', a: '5 to 7 working days from the moment you sign up to the AI going live on your practice phone number. This includes calendar integration, AI training on your practice details, and full testing.' },
  { q: 'Is it GDPR compliant?', a: 'Yes. All patient data is UK-hosted, encrypted in transit and at rest, and we provide a full Data Processing Agreement. We are fully compliant with UK GDPR and the Data Protection Act 2018.' },
  { q: 'Can we customise the AI voice and script?', a: 'Yes. We train the AI on your practice name, your team names, your services, your pricing structure, and your preferred tone. It sounds like it belongs to your practice, not a generic call centre.' },
  { q: 'What if we want to cancel?', a: 'No long-term contracts. Everything is monthly rolling. Cancel anytime with 30 days notice. We are confident you will stay because the results speak for themselves.' },
]

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(null)
  return (
    <section className="py-24 px-4">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-16">
          <div className="text-brand-gold text-sm font-semibold tracking-widest uppercase mb-3">FAQ</div>
          <h2 className="text-4xl font-black">Common Questions<br /><span className="text-gradient-gold">Answered Honestly</span></h2>
        </div>
        <div className="space-y-3">
          {faqs.map((f, i) => (
            <div key={i} className="glass rounded-2xl overflow-hidden">
              <button onClick={() => setOpen(open === i ? null : i)} className="w-full flex items-center justify-between px-6 py-5 text-left hover:bg-brand-gold/5 transition">
                <span className="font-semibold text-sm pr-4">{f.q}</span>
                {open === i ? <Minus className="w-4 h-4 text-brand-gold flex-shrink-0" /> : <Plus className="w-4 h-4 text-brand-gold flex-shrink-0" />}
              </button>
              {open === i && (
                <div className="px-6 pb-5 text-sm text-gray-400 leading-relaxed border-t border-brand-gold/10 pt-4">{f.a}</div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}