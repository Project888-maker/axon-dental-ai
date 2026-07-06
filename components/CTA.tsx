import { Phone, Calendar } from 'lucide-react'

export default function CTA() {
  return (
    <section id="cta" className="py-24 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="glass-gold rounded-3xl p-12 lg:p-16 text-center relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-brand-gold/5 via-transparent to-brand-gold/5" />
          <div className="relative z-10">
            <div className="text-brand-gold text-sm font-semibold tracking-widest uppercase mb-4">Get Started</div>
            <h2 className="text-4xl lg:text-6xl font-black mb-6">Stop Losing Patients<br /><span className="text-gradient-gold">to Voicemail</span></h2>
            <p className="text-gray-400 text-lg mb-10 max-w-2xl mx-auto leading-relaxed">
              Book a 15-minute demo. We will show you the AI live on a real call, answer every question, and give you a free audit of how many calls your practice is currently missing.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="mailto:hello@axon-ai.co.uk" className="bg-brand-gold text-brand-bg font-black px-10 py-4 rounded-xl hover:bg-brand-gold/90 transition animate-pulse-gold flex items-center justify-center gap-2 text-lg">
                <Calendar className="w-5 h-5" />
                Book Your Free Demo
              </a>
              <a href="tel:+442000000000" className="border border-brand-gold/30 text-white font-semibold px-10 py-4 rounded-xl hover:border-brand-gold/60 hover:bg-brand-gold/5 transition flex items-center justify-center gap-2">
                <Phone className="w-5 h-5" />
                Call Us Now
              </a>
            </div>
            <p className="text-gray-600 text-sm mt-6">No commitment. No hard sell. Just a live demo of the AI working.</p>
          </div>
        </div>
      </div>
    </section>
  )
}