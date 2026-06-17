import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { fadeUpChild, inView, inViewStagger } from '../hooks/useAnimation'

const repairServices = [
  {
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
        <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
      </svg>
    ),
    title: 'Battery Services',
    desc: [
      'Comprehensive battery testing, diagnostics, and replacement',
      'Expert installation to ensure maximum efficiency and longevity',
      'Advanced maintenance tips to extend battery life',
    ],
  },
  {
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
        <circle cx="12" cy="12" r="10" /><circle cx="12" cy="12" r="3" />
      </svg>
    ),
    title: 'Tires & Wheels',
    desc: [
      'Thorough inspection for wear and alignment issues',
      'Professional tire replacement and balancing',
      'Smooth and safe handling guaranteed',
    ],
  },
  {
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      </svg>
    ),
    title: 'Brake System',
    desc: [
      'Complete brake inspection, adjustment, and repair',
      'Ensuring optimal stopping power for your safety',
    ],
  },
  {
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
        <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
      </svg>
    ),
    title: 'Electrical & Motor',
    desc: [
      'Diagnostics for all electrical components',
      'Controller and motor inspections, tuning, and repairs',
      'Charger repair and performance optimization',
    ],
  },
  {
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
        <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
      </svg>
    ),
    title: 'Full Tune-Ups',
    desc: [
      'Comprehensive inspections to prevent costly repairs',
      'Routine performance checks for reliability and safety',
      'Custom preventive maintenance packages',
    ],
  },
]

export default function Services() {
  return (
    <>
      {/* ── HERO ──────────────────────────────────────────────────────── */}
      <section
        className="page-hero"
        style={{
          backgroundImage: `url('https://images.squarespace-cdn.com/content/v1/69528d3bf3d8825d87ac54aa/21e75a6d-006e-4960-9c61-cf65c0c8a313/imgi_60_lance-asper-pAWY7xrsLwc-unsplash-1.jpg?format=1500w')`,
          backgroundSize: 'cover', backgroundPosition: 'center',
        }}>
        <div className="page-hero-overlay" />
        <motion.div {...inView()}
          className="relative z-10 text-center text-white px-5 max-w-2xl mx-auto">
          <p className="text-blue-300 text-[11px] font-bold uppercase tracking-[0.2em] mb-4 flex items-center justify-center gap-2">
            <span className="w-6 h-px bg-blue-400/70" />Expert Care<span className="w-6 h-px bg-blue-400/70" />
          </p>
          <h1 className="text-3xl md:text-5xl font-black mb-3">Our Services</h1>
          <p className="text-white/60 text-sm md:text-base max-w-md mx-auto leading-relaxed">
            Premium maintenance and expert care for every golf cart in South Florida.
          </p>
        </motion.div>
      </section>

      {/* ── INTRO ─────────────────────────────────────────────────────── */}
      <motion.section {...inView()}
        className="bg-white py-14 md:py-20">
        <div className="container-xl">
          <div className="max-w-2xl mx-auto text-center">
            <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#2563EB] mb-4 flex items-center justify-center gap-2">
              <span className="w-5 h-px bg-[#2563EB]" />Why Service Matters<span className="w-5 h-px bg-[#2563EB]" />
            </p>
            <p className="text-[#475569] leading-relaxed text-sm mb-4">
              At South Florida Golf Cart Rentals, we believe that a premium golf cart deserves premium care. Whether you own your cart or rent from us long-term, our expert technicians are dedicated to keeping your vehicle running smoothly, safely, and efficiently.
            </p>
            <p className="text-[#475569] leading-relaxed text-sm">
              Your golf cart is more than just a vehicle — it's your freedom to explore South Florida with ease. We offer comprehensive, tailored service packages designed to maximize performance and extend the life of your cart.
            </p>
          </div>
        </div>
      </motion.section>

      {/* ── SERVICE & REPAIR ──────────────────────────────────────────── */}
      <motion.section {...inView()}
        className="bg-[#F8F6F2] section-pad">
        <div className="container-xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <div className="relative">
              <div className="absolute -inset-3 bg-gradient-to-br from-[#2563EB]/8 to-cyan-400/8 rounded-3xl" />
              <img
                src="https://images.squarespace-cdn.com/content/v1/69528d3bf3d8825d87ac54aa/4e35cd7c-5dd5-48ef-94e9-bd9a2282d87a/IMG_4577.jpeg?format=750w"
                alt="Golf Cart Service"
                className="relative rounded-2xl w-full object-cover shadow-2xl shadow-black/8"
                loading="lazy" />
            </div>
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#2563EB] mb-4 flex items-center gap-2">
                <span className="w-5 h-px bg-[#2563EB]" />Service &amp; Repair
              </p>
              <h2 className="text-3xl md:text-4xl font-black text-[#0F172A] mb-5 leading-tight">
                Golf Cart Service &amp; Repair in Boca Raton
              </h2>
              <div className="space-y-3 text-[#475569] leading-relaxed text-sm mb-8">
                <p>At South Florida Golf Cart Rentals, we ensure that every cart — whether rented or privately owned — operates at its absolute best.</p>
                <p>Our Boca Raton-based service center combines skilled technicians, high-quality parts, and a commitment to excellence.</p>
                <p>With years of experience servicing both electric and gas-powered golf carts, we know exactly how to keep your ride smooth and dependable.</p>
              </div>
              <Link to="/service-areas" className="btn-dark !rounded-xl !px-8">Contact Us →</Link>
            </div>
          </div>
        </div>
      </motion.section>

      {/* ── REPAIR SERVICES GRID ──────────────────────────────────────── */}
      <section className="bg-white section-pad">
        <div className="container-xl">
          <motion.div {...inView()}
            className="text-center mb-12">
            <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#2563EB] mb-4 flex items-center justify-center gap-2">
              <span className="w-5 h-px bg-[#2563EB]" />What We Offer<span className="w-5 h-px bg-[#2563EB]" />
            </p>
            <h2 className="text-3xl md:text-4xl font-black text-[#0F172A] mb-3">
              Repair &amp; Maintenance Services
            </h2>
            <p className="text-[#64748B] max-w-md mx-auto leading-relaxed text-sm">
              Comprehensive care packages designed to keep your cart at peak performance.
            </p>
          </motion.div>

          <motion.div {...inViewStagger()}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {repairServices.map((service) => (
              <motion.div key={service.title} variants={fadeUpChild}
                className="group bg-[#F8F6F2] rounded-xl p-5 border border-black/4 card-hover relative overflow-hidden">
                {/* Accent line */}
                <div className="absolute top-0 left-0 w-full h-0.5 bg-gradient-to-r from-[#2563EB] to-cyan-400 scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
                {/* Icon */}
                <div className="w-9 h-9 bg-[#2563EB]/8 text-[#2563EB] rounded-lg flex items-center justify-center mb-3.5 group-hover:bg-[#2563EB] group-hover:text-white transition-colors duration-300">
                  {service.icon}
                </div>
                <h3 className="font-bold text-[#0F172A] text-xs mb-2.5 leading-snug uppercase tracking-wide">{service.title}</h3>
                <ul className="space-y-1.5">
                  {service.desc.map((d, i) => (
                    <li key={i} className="text-[#64748B] text-[11px] leading-relaxed flex items-start gap-1.5">
                      <span className="w-1 h-1 rounded-full bg-[#2563EB]/60 shrink-0 mt-1.5" />
                      {d}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </motion.div>

          <div className="text-center mt-10">
            <Link to="/service-areas" className="btn-primary !rounded-xl !px-8">
              Schedule Premium Service Today →
            </Link>
          </div>
        </div>
      </section>

      {/* ── CTA ───────────────────────────────────────────────────────── */}
      <motion.section {...inView()}
        className="relative py-24 overflow-hidden"
        style={{ background: 'linear-gradient(135deg, #0F172A 0%, #1e3a6e 50%, #0F172A 100%)' }}>
        <div className="absolute inset-0 opacity-8"
          style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '40px 40px' }} />
        <div className="relative z-10 container-xl text-center">
          <p className="text-blue-300 text-[11px] font-bold uppercase tracking-[0.2em] mb-5 flex items-center justify-center gap-2">
            <span className="w-5 h-px bg-blue-400/70" />Get Started<span className="w-5 h-px bg-blue-400/70" />
          </p>
          <h2 className="text-3xl md:text-4xl font-black text-white mb-4 leading-tight">
            Ready to Book or Need Service?
          </h2>
          <p className="text-white/50 mb-9 max-w-sm mx-auto leading-relaxed text-sm">
            Contact our team today for rentals, repairs, or any questions about our services.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="tel:5614406440" className="btn-primary !py-3.5 !px-8 !rounded-xl">Call 561-440-6440</a>
            <Link to="/cart-rentals" className="btn-outline-white !py-3.5 !px-8 !rounded-xl">View Cart Rentals →</Link>
          </div>
        </div>
      </motion.section>

      {/* ── MOBILE STICKY CTA ─────────────────────────────────────────── */}
      <div className="fixed bottom-0 left-0 right-0 z-40 lg:hidden">
        <div className="bg-white/96 backdrop-blur-xl border-t border-gray-200/80 px-4 py-3 flex gap-3 shadow-2xl">
          <a href="tel:5614406440" className="flex-1 btn-dark !rounded-xl !py-3.5 justify-center !text-sm">📞 Call Now</a>
          <Link to="/cart-rentals" className="flex-1 btn-primary !rounded-xl !py-3.5 justify-center !text-sm">Book Now →</Link>
        </div>
      </div>
    </>
  )
}
