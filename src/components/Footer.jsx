import { Link } from 'react-router-dom'

const quickLinks = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Services', to: '/services' },
  { label: 'Cart Rentals', to: '/cart-rentals' },
  { label: 'Blog', to: '/blog' },
  { label: 'Resources', to: '/resources' },
]

const serviceAreas = ['Delray Beach', 'Boynton Beach', 'Deerfield Beach', 'Pompano Beach', 'Boca Raton']

export default function Footer() {
  return (
    <footer style={{ background: 'linear-gradient(160deg, #060d1a 0%, #0F172A 60%, #091428 100%)' }}>
      {/* Top CTA strip */}
      <div className="border-b border-white/8">
        <div className="container-xl py-10 flex flex-col sm:flex-row items-center justify-between gap-6 text-center sm:text-left">
          <div>
            <p className="text-white/50 text-xs uppercase tracking-[0.18em] font-semibold mb-1">Ready to explore?</p>
            <h3 className="text-white text-xl md:text-2xl font-black tracking-tight">Book your luxury cart today.</h3>
          </div>
          <div className="flex items-center gap-3 shrink-0 flex-wrap justify-center sm:justify-end">
            <a href="tel:5614406440" className="btn-outline-white !py-3 !px-6 !text-xs">
              📞 561-440-6440
            </a>
            <Link to="/cart-rentals" className="btn-primary !py-3 !px-6 !text-xs">
              Reserve Now →
            </Link>
          </div>
        </div>
      </div>

      {/* Main footer grid */}
      <div className="container-xl py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-12 gap-10 md:gap-8">

          {/* Brand column */}
          <div className="sm:col-span-2 md:col-span-4">
            <Link to="/">
              <img
                src="https://images.squarespace-cdn.com/content/v1/69528d3bf3d8825d87ac54aa/16bc9d17-30e3-401b-820e-9855525bf935/imgi_26_newsouthsf-01-scaled.png?format=300w"
                alt="South Florida Golf Cart Rentals"
                className="h-14 object-contain brightness-0 invert mb-5"
              />
            </Link>
            <p className="text-white/45 text-sm leading-relaxed max-w-xs mb-6">
              South Florida's premier luxury golf cart rental service. Serving Boca Raton, Delray Beach, Boynton Beach, Deerfield Beach, and Pompano Beach.
            </p>
            {/* Social */}
            <div className="flex gap-2.5">
              <a href="https://www.facebook.com/profile.php?id=61580224631825" target="_blank" rel="noreferrer"
                aria-label="Facebook"
                className="w-9 h-9 rounded-xl bg-white/6 border border-white/10 flex items-center justify-center text-white/50 hover:text-white hover:bg-white/12 hover:border-white/20 transition-all duration-200">
                <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 fill-current">
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                </svg>
              </a>
              <a href="https://www.instagram.com/southfloridagolfcartrentals" target="_blank" rel="noreferrer"
                aria-label="Instagram"
                className="w-9 h-9 rounded-xl bg-white/6 border border-white/10 flex items-center justify-center text-white/50 hover:text-white hover:bg-white/12 hover:border-white/20 transition-all duration-200">
                <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 fill-none stroke-current" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                </svg>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-2 md:col-start-6 sm:col-span-1">
            <h4 className="text-white/35 text-[10px] font-bold uppercase tracking-[0.2em] mb-5">Quick Links</h4>
            <ul className="space-y-2.5">
              {quickLinks.map(link => (
                <li key={link.label}>
                  <Link to={link.to}
                    className="text-white/55 hover:text-white text-sm font-medium transition-colors duration-150 hover:translate-x-0.5 inline-block">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Service Areas */}
          <div className="md:col-span-2 sm:col-span-1">
            <h4 className="text-white/35 text-[10px] font-bold uppercase tracking-[0.2em] mb-5">Service Areas</h4>
            <ul className="space-y-2.5">
              {serviceAreas.map(area => (
                <li key={area}>
                  <Link to="/service-areas"
                    className="text-white/55 hover:text-white text-sm font-medium transition-colors duration-150 hover:translate-x-0.5 inline-block">
                    {area}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="md:col-span-3 md:col-start-10 sm:col-span-2">
            <h4 className="text-white/35 text-[10px] font-bold uppercase tracking-[0.2em] mb-5">Contact</h4>
            <div className="space-y-3">
              <a href="tel:5614406440"
                className="flex items-center gap-2.5 group">
                <span className="w-8 h-8 rounded-lg bg-[#2563EB]/20 flex items-center justify-center shrink-0">
                  <svg className="w-3.5 h-3.5 text-[#60a5fa]" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                </span>
                <span className="text-white font-semibold text-sm group-hover:text-[#60a5fa] transition-colors">561-440-6440</span>
              </a>
              <div className="flex items-center gap-2.5">
                <span className="w-8 h-8 rounded-lg bg-[#2563EB]/20 flex items-center justify-center shrink-0">
                  <svg className="w-3.5 h-3.5 text-[#60a5fa]" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </span>
                <span className="text-white/55 text-sm">South Florida, FL</span>
              </div>
              <div className="flex items-start gap-2.5">
                <span className="w-8 h-8 rounded-lg bg-[#2563EB]/20 flex items-center justify-center shrink-0 mt-0.5">
                  <svg className="w-3.5 h-3.5 text-[#60a5fa]" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>
                  </svg>
                </span>
                <span className="text-white/55 text-sm leading-relaxed">Boca Raton &amp; Surrounding Areas</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/6">
        <div className="container-xl py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-white/25 text-xs">
            &copy; {new Date().getFullYear()} South Florida Golf Cart Rentals. All rights reserved.
          </p>
          <div className="flex items-center gap-1 text-white/25 text-xs">
            <span className="w-1.5 h-1.5 rounded-full bg-green-400/70 inline-block" />
            All carts street legal &amp; fully insured
          </div>
        </div>
      </div>
    </footer>
  )
}
