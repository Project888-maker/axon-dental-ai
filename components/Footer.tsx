import { Phone } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="border-t border-brand-gold/10 py-12 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-brand-gold flex items-center justify-center">
              <Phone className="w-4 h-4 text-brand-bg" />
            </div>
            <div>
              <div className="font-black text-lg text-gradient-gold">AXON AI</div>
              <div className="text-xs text-gray-500">The AI Receptionist for UK Dental Practices</div>
            </div>
          </div>
          <div className="flex gap-6 text-sm text-gray-500">
            <a href="#" className="hover:text-white transition">Privacy Policy</a>
            <a href="#" className="hover:text-white transition">GDPR</a>
            <a href="#" className="hover:text-white transition">Terms</a>
            <a href="#" className="hover:text-white transition">Contact</a>
          </div>
          <div className="text-xs text-gray-600 text-center md:text-right">
            Built in London. Serving dental practices across the UK.<br />
            © {new Date().getFullYear()} AXON AI. All rights reserved.
          </div>
        </div>
      </div>
    </footer>
  )
}