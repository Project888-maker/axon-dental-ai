import { PhoneCall, ClipboardList, CalendarCheck, MessageSquare } from 'lucide-react'

const steps = [
  { n: '01', icon: PhoneCall, title: 'Patient Calls', desc: 'AXON AI answers in under 2 rings, 24 hours a day, 7 days a week. No hold music. No missed calls. No voicemail.' },
  { n: '02', icon: ClipboardList, title: 'Smart Qualification', desc: 'AI asks the right questions: new or existing patient, reason for visit, urgency level. Routes emergencies immediately.' },
  { n: '03', icon: CalendarCheck, title: 'Live Booking', desc: 'AI checks your live calendar and offers 2 available appointment slots. Patient confirms. Done.' },
  { n: '04', icon: MessageSquare, title: 'SMS Confirmation', desc: 'Patient receives instant SMS confirmation plus an automated reminder 24 hours before their appointment.' },
]

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="py-24 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <div className="text-brand-gold text-sm font-semibold tracking-widest uppercase mb-3">The Process</div>
          <h2 className="text-4xl lg:text-5xl font-black">From Ring to Booked<br /><span className="text-gradient-gold">in Under 3 Minutes</span></h2>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((s, i) => (
            <div key={i} className="glass rounded-2xl p-6 relative overflow-hidden group hover:border-brand-gold/40 transition-all duration-300">
              <div className="absolute top-0 right-0 text-8xl font-black text-white/[0.03] leading-none select-none">{s.n}</div>
              <div className="w-12 h-12 rounded-xl bg-brand-gold/10 flex items-center justify-center mb-4 group-hover:bg-brand-gold/20 transition">
                <s.icon className="w-6 h-6 text-brand-gold" />
              </div>
              <div className="text-brand-gold text-xs font-bold tracking-widest mb-2">{s.n}</div>
              <h3 className="font-bold text-lg mb-2">{s.title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}