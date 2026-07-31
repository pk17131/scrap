import { Link } from 'react-router-dom'
import { Recycle, Phone, Mail, MapPin, Instagram, Facebook, Twitter } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="bg-primary text-paper mt-24">
      <div className="max-w-6xl mx-auto px-5 md:px-8 py-14 grid gap-10 md:grid-cols-4">
        <div>
          <div className="flex items-center gap-2 font-display font-bold text-lg mb-3">
            <span className="w-8 h-8 rounded-full bg-brass text-primary-dark flex items-center justify-center">
              <Recycle size={18} strokeWidth={2.5} />
            </span>
            ScrapYaar
          </div>
          <p className="text-sm text-paper/70 leading-relaxed">
            India's doorstep scrap pickup network. Transparent per-kg rates,
            certified e-waste disposal, instant payment.
          </p>
          <div className="flex gap-3 mt-4">
  {[
    { Icon: Instagram, link: "https://www.instagram.com/yaduwanshi_17prem/?hl=en" },
    { Icon: Facebook, link: "https://facebook.com/yourusername" },
    { Icon: Twitter, link: "https://x.com/Enthusiasm87680" },
  ].map(({ Icon, link }, i) => (
    <a
      key={i}
      href={link}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Social link"
      className="w-8 h-8 rounded-full border border-paper/25 flex items-center justify-center hover:bg-paper/10 transition-colors"
    >
      <Icon size={15} />
    </a>
  ))}
</div>
          
        </div>

        <div>
          <h4 className="font-display font-semibold text-sm tracking-wide uppercase text-brass mb-4">Company</h4>
          <ul className="space-y-2 text-sm text-paper/75">
            <li><Link to="/about" className="hover:text-white">About Us</Link></li>
            <li><Link to="/rates" className="hover:text-white">Rate List</Link></li>
            <li><Link to="/contact" className="hover:text-white">Contact</Link></li>
            
          </ul>
        </div>

        <div>
          <h4 className="font-display font-semibold text-sm tracking-wide uppercase text-brass mb-4">Services</h4>
          <ul className="space-y-2 text-sm text-paper/75">
            <li><Link to="/book" className="hover:text-white">Book a Pickup</Link></li>
            <li><Link to="/track" className="hover:text-white">Track Pickup</Link></li>
            
          </ul>
        </div>

        <div>
          <h4 className="font-display font-semibold text-sm tracking-wide uppercase text-brass mb-4">Contact</h4>
          <ul className="space-y-3 text-sm text-paper/75">
            <li className="flex items-start gap-2"><Phone size={15} className="mt-0.5 shrink-0" /> 6203979069</li>
            <li className="flex items-start gap-2"><Mail size={15} className="mt-0.5 shrink-0" /> yourlovingprem@gmail.com</li>
            <li className="flex items-start gap-2"><MapPin size={15} className="mt-0.5 shrink-0" /> Serving 4 cities across India</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-paper/15">
        <div className="max-w-6xl mx-auto px-5 md:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-paper/55">
          <span>© {new Date().getFullYear()} ScrapYaar. All rights reserved.</span>
          <span className="font-mono">Weighed fair. Paid fast.</span>
        </div>
      </div>
    </footer>
  )
}