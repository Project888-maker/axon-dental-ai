'use client'
import { useEffect, useRef, useState } from 'react'

const stats = [
  { value: 35, suffix: '%', label: 'Calls missed by average UK dental practice', prefix: '' },
  { value: 10000, suffix: '', label: 'Lifetime value of one new patient', prefix: '£' },
  { value: 70, suffix: '%', label: 'Booking rate with AXON AI', prefix: '' },
  { value: 75, suffix: '%', label: 'Reduction in cancellations', prefix: '' },
]

function Counter({ value, prefix, suffix }: { value: number; prefix: string; suffix: string }) {
  const [count, setCount] = useState(0)
  const ref = useRef<HTMLDivElement>(null)
  const started = useRef(false)
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !started.current) {
        started.current = true
        const duration = 2000
        const steps = 60
        const increment = value / steps
        let current = 0
        const timer = setInterval(() => {
          current += increment
          if (current >= value) { setCount(value); clearInterval(timer) }
          else setCount(Math.floor(current))
        }, duration / steps)
      }
    }, { threshold: 0.5 })
    if (ref.current) obs.observe(ref.current)
    return () => obs.disconnect()
  }, [value])
  return (
    <div ref={ref} className="text-4xl lg:text-5xl font-black text-gradient-gold">
      {prefix}{count >= 1000 ? count.toLocaleString() : count}{suffix}
    </div>
  )
}

export default function Stats() {
  return (
    <section className="py-20 px-4 border-y border-brand-gold/10">
      <div className="max-w-7xl mx-auto grid grid-cols-2 lg:grid-cols-4 gap-8">
        {stats.map((s, i) => (
          <div key={i} className="glass rounded-2xl p-6 text-center">
            <Counter value={s.value} prefix={s.prefix} suffix={s.suffix} />
            <p className="text-gray-400 text-sm mt-2 leading-snug">{s.label}</p>
          </div>
        ))}
      </div>
    </section>
  )
}