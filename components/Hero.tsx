'use client'
import { useEffect, useState } from 'react'
import { CheckCircle, Phone, Calendar } from 'lucide-react'

const messages = [
  { role: 'ai', text: 'Good morning, Smile Dental Clinic, how can I help you today?', delay: 500 },
  { role: 'patient', text: 'Hi, I need to book an appointment — I have a toothache', delay: 2000 },
  { role: 'ai', text: 'Of course. Are you a new or existing patient?', delay: 3500 },
  { role: 'patient', text: 'New patient', delay: 5000 },
  { role: 'ai', text: 'I can get you booked in. What days work best for you?', delay: 6200 },
  { role: 'patient', text: 'Tuesday or Wednesday afternoon', delay: 7800 },
  { role: 'ai', text: 'Perfect — I have Tuesday 3rd at 2:30pm available. Shall I book that for you?', delay: 9200 },
  { role: 'patient', text: 'Yes please!', delay: 11000 },
  { role: 'ai', text: 'Done! You are booked for Tuesday 3rd at 2:30pm. A confirmation SMS is on its way.', delay: 12200 },
  { role: 'confirmed', text: 'BOOKING CONFIRMED', delay: 13500 },
]

export default function Hero() {
  const [shown, setShown] = useState<number[]>([])
  const [typing, setTyping] = useState(false)

  useEffect(() => {
    messages.forEach((msg, i) => {
      setTimeout(() => {
        if (i < messages.length - 1) setTyping(true)
        setTimeout(() => {
          setShown(prev => [...prev, i])
          setTyping(false)
        }, 600)
      }, msg.delay)
    })
  }, [])

  return (
    <section className="min-h-screen flex items-center pt-16 px-4 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-brand-bg via-brand-surface/30 to-brand-bg" />
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-brand-gold/5 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-brand-gold/5 rounded-full blur-3xl" />
      <div className="max-w-7xl mx-auto w-full relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="animate-fade-in-up">
            <div className="inline-flex items-center gap-2 bg-brand-gold/10 border border-brand-gold/20 rounded-full px-4 py-2 mb-6">
              <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
              <span className="text-xs text-brand-gold font-medium">Live AI Demo Available</span>
            </div>
            <h1 className="text-5xl lg:text-7xl font-black leading-[1.05] tracking-tight mb-6">
              Your Practice Answers
              <span className="block text-gradient-gold">Every Call.</span>
              <span className="block">Automatically.</span>
            </h1>
            <p className="text-gray-400 text-lg leading-relaxed mb-8 max-w-xl">
              35% of dental practice calls go unanswered. Each missed call is a patient worth <span className="text-white font-semibold">£10,000 in lifetime value</span> walking to your competitor. AXON AI answers every call, qualifies the patient, and books the appointment — in under 3 minutes.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a href="#cta" className="bg-brand-gold text-brand-bg font-bold px-8 py-4 rounded-xl text-center hover:bg-brand-gold/90 transition animate-pulse-gold flex items-center justify-center gap-2">
                <Phone className="w-5 h-5" />
                Book a Live Demo
              </a>
              <a href="#how-it-works" className="border border-brand-gold/30 text-white font-semibold px-8 py-4 rounded-xl text-center hover:border-brand-gold/60 hover:bg-brand-gold/5 transition">
                See How It Works
              </a>
            </div>
            <div className="flex items-center gap-6 mt-8">
              <div className="flex -space-x-2">
                {['#C9A84C','#A16207','#F5D78E'].map((c,i) => (
                  <div key={i} className="w-8 h-8 rounded-full border-2 border-brand-bg" style={{background:c}} />
                ))}
              </div>
              <span className="text-sm text-gray-400"><span className="text-white font-semibold">65+ UK dental practices</span> already using AXON AI</span>
            </div>
          </div>
          <div className="glass rounded-2xl p-6 glow-gold">
            <div className="flex items-center gap-3 mb-4 pb-4 border-b border-brand-gold/10">
              <div className="w-10 h-10 rounded-full bg-brand-gold/20 flex items-center justify-center">
                <Phone className="w-5 h-5 text-brand-gold" />
              </div>
              <div>
                <div className="font-semibold text-sm">AXON AI Receptionist</div>
                <div className="flex items-center gap-1.5">
                  <div className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
                  <span className="text-xs text-gray-400">Live call in progress</span>
                </div>
              </div>
              <div className="ml-auto">
                <div className="flex gap-1">
                  {[1,2,3,4,5].map(i => (
                    <div key={i} className="w-1 bg-brand-gold rounded-full animate-pulse" style={{height: `${8 + Math.random()*16}px`, animationDelay: `${i*0.15}s`}} />
                  ))}
                </div>
              </div>
            </div>
            <div className="space-y-3 min-h-[320px]">
              {messages.map((msg, i) => (
                shown.includes(i) ? (
                  msg.role === 'confirmed' ? (
                    <div key={i} className="flex items-center justify-center gap-2 bg-green-500/10 border border-green-500/30 rounded-xl p-3">
                      <CheckCircle className="w-5 h-5 text-green-400" />
                      <span className="text-green-400 font-bold text-sm">BOOKING CONFIRMED — Tuesday 3rd at 2:30pm</span>
                    </div>
                  ) : (
                    <div key={i} className={`flex ${msg.role === 'patient' ? 'justify-end' : 'justify-start'}`}>
                      <div className={`max-w-[80%] px-4 py-2.5 rounded-2xl text-sm ${
                        msg.role === 'ai' 
                          ? 'bg-brand-gold/10 border border-brand-gold/20 text-white rounded-tl-sm' 
                          : 'bg-brand-surface-2 text-gray-200 rounded-tr-sm'
                      }`}>
                        {msg.role === 'ai' && <span className="text-brand-gold text-xs font-semibold block mb-1">AXON AI</span>}
                        {msg.text}
                      </div>
                    </div>
                  )
                ) : null
              ))}
              {typing && (
                <div className="flex justify-start">
                  <div className="bg-brand-gold/10 border border-brand-gold/20 px-4 py-3 rounded-2xl rounded-tl-sm">
                    <div className="flex gap-1">
                      {[0,1,2].map(i => <div key={i} className="w-2 h-2 rounded-full bg-brand-gold animate-bounce" style={{animationDelay:`${i*0.15}s`}} />)}
                    </div>
                  </div>
                </div>
              )}
            </div>
            <div className="mt-4 pt-4 border-t border-brand-gold/10 flex items-center justify-between text-xs text-gray-500">
              <span className="flex items-center gap-1"><Calendar className="w-3 h-3" /> Calendar synced</span>
              <span className="flex items-center gap-1"><CheckCircle className="w-3 h-3 text-green-400" /> SMS sent automatically</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}