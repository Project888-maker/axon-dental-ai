import { Phone, MessageCircle, Bell, Star, Users, BarChart3 } from 'lucide-react'

const services = [
  { icon: Phone, title: 'AI Phone Receptionist', desc: 'Answers every call 24/7. Qualifies patients. Books appointments. Sends SMS confirmations. Your practice never misses a patient again.', large: true },
  { icon: MessageCircle, title: 'Website AI Chatbot', desc: 'Captures leads and books consultations directly from your website, even at 2am.', large: false },
  { icon: Bell, title: 'Appointment Reminders', desc: 'Automated SMS reminders at 48hrs and 24hrs. 75% fewer no-shows.', large: false },
  { icon: Star, title: 'Review Generation', desc: 'Automatically requests Google reviews after every appointment. Go from 40 to 200+ reviews in 90 days.', large: false },
  { icon: Users, title: 'Patient Reactivation', desc: 'AI re-engages dormant patients. 15-25% book appointments from a single campaign.', large: false },
  { icon: BarChart3, title: 'Performance Dashboard', desc: 'See exactly how many calls AI answered, bookings made, and revenue attributed — live.', large: false },
]

export default function Services() {
  return (
    <section className="py-24 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <div className="text-brand-gold text-sm font-semibold tracking-widest uppercase mb-3">Full Stack</div>
          <h2 className="text-4xl lg:text-5xl font-black">Everything Your Practice<br /><span className="text-gradient-gold">Needs to Run on AI</span></h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((s, i) => (
            <div key={i} className={`glass rounded-2xl p-6 group hover:border-brand-gold/40 transition-all duration-300 ${s.large ? 'md:col-span-2 lg:col-span-1 border-brand-gold/30' : ''}`}>
              <div className="w-12 h-12 rounded-xl bg-brand-gold/10 flex items-center justify-center mb-4 group-hover:bg-brand-gold/20 transition">
                <s.icon className="w-6 h-6 text-brand-gold" />
              </div>
              <h3 className="font-bold text-lg mb-2">{s.title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}