import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { fadeUp, fadeUpStagger, fadeUpChild, inView, inViewStagger } from '../hooks/useAnimation'

const pillars = [
  {
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
        <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
      </svg>
    ),
    title: 'Expert Maintained',
    desc: 'Every cart professionally inspected by our in-house technicians before delivery.',
  },
  {
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
        <rect x="1" y="3" width="15" height="13" rx="2" /><path d="M16 8h4l3 3v5h-7V8z" />
        <circle cx="5.5" cy="18.5" r="2.5" /><circle cx="18.5" cy="18.5" r="2.5" />
      </svg>
    ),
    title: 'Delivered To You',
    desc: 'Street-legal golf carts delivered right to your home, hotel, or event venue.',
  },
  {
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" /><circle cx="12" cy="10" r="3" />
      </svg>
    ),
    title: 'Local Experts',
    desc: 'We know South Florida inside and out — from Boca Raton to Delray Beach.',
  },
  {
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
      </svg>
    ),
    title: 'Premium Service',
    desc: 'Rentals, repairs, service and sales — all under one South Florida roof.',
  },
]

const mv = [
  {
    label: 'Our Mission',
    text: "Our mission is to take you to your happy place. From the golden sands of Boca Raton to the vibrant shores of Delray Beach, we create experiences that blend relaxation, style, and unforgettable moments. Whether you're a local guest or a beach-loving traveler, we invite you to discover why our stretch of coastline is celebrated as one of the most desirable seaside escapes, year after year.",
  },
  {
    label: 'Our Vision',
    text: "We envision a South Florida where exploring the city, neighborhoods, beaches, and events is effortless, stylish, and sustainable. By combining premium golf carts with world-class service, we aim to become the region's most trusted and sought-after rental service.",
  },
]

export default function About() {
  return (
    <>
      {/* ── HERO ──────────────────────────────────────────────────────── */}
      <section className="page-hero" style={{
        backgroundImage: `url('https://images.squarespace-cdn.com/content/v1/69528d3bf3d8825d87ac54aa/f347c195-03dd-40d9-beab-5c5a036373de/LSV_Hero2.webp?format=1500w')`,
        backgroundSize: 'cover', backgroundPosition: '49% 0%',
      }}>
        <div className="page-hero-overlay" />
        <motion.div {...inView()}
          className="relative z-10 text-center text-white px-5 max-w-3xl mx-auto">
          <p className="text-blue-300 text-[11px] font-bold uppercase tracking-[0.2em] mb-4 flex items-center justify-center gap-2">
            <span className="w-6 h-px bg-blue-400/70" />Our Story<span className="w-6 h-px bg-blue-400/70" />
          </p>
          <h1 className="text-3xl md:text-5xl font-black mb-3">About Us</h1>
          <p className="text-white/60 text-sm md:text-base max-w-xl mx-auto leading-relaxed">
            Boca Raton's premier golf cart rental destination — where luxury meets local expertise.
          </p>
        </motion.div>
      </section>

      {/* ── ABOUT CONTENT ─────────────────────────────────────────────── */}
      <motion.section {...inView()}
        className="bg-white section-pad">
        <div className="container-xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <div className="relative order-2 lg:order-1">
              <div className="absolute -inset-3 bg-gradient-to-br from-[#2563EB]/8 to-cyan-400/8 rounded-3xl" />
              <img
                src="https://images.squarespace-cdn.com/content/v1/69528d3bf3d8825d87ac54aa/59b34f79-4b25-4961-9b9f-942c18f58430/EZ-Go-Golf-Cart.webp?format=750w"
                alt="Golf Cart" className="relative rounded-2xl w-full object-cover shadow-2xl shadow-black/8" loading="lazy" />
            </div>
            <div className="order-1 lg:order-2">
              <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#2563EB] mb-4 flex items-center gap-2">
                <span className="w-5 h-px bg-[#2563EB]" />Who We Are
              </p>
              <h2 className="text-3xl md:text-4xl font-black text-[#0F172A] mb-5 leading-tight">
                South Florida's Trusted Golf Cart Experts
              </h2>
              <div className="space-y-3 text-[#475569] leading-relaxed text-sm">
                <p>Welcome to South Florida Golf Cart Rental, Boca Raton's premier golf cart dealership and rental destination. Conveniently located in East Boca Raton, we offer luxury LSVs designed to elevate your driving experience.</p>
                <p>At our dealership, you'll find high-end golf carts that combine comfort, style, and performance. Whether you're looking to buy, repair or rent, we make it simple and hassle-free.</p>
                <p>Discover the ease of getting around in luxury. Our fleet is carefully selected and maintained to ensure safety, comfort, and performance.</p>
              </div>
              <div className="mt-7 flex flex-wrap gap-3">
                <Link to="/cart-rentals" className="btn-primary !rounded-xl !px-7">View Cart Rentals →</Link>
                <a href="tel:5614406440" className="btn-ghost !rounded-xl">561-440-6440</a>
              </div>
            </div>
          </div>
        </div>
      </motion.section>

      {/* ── MISSION & VISION ──────────────────────────────────────────── */}
      <motion.section {...inView()}
        className="relative section-pad overflow-hidden"
        style={{
          backgroundImage: `url('https://images.squarespace-cdn.com/content/v1/69528d3bf3d8825d87ac54aa/ab4952a0-294c-4295-9f04-09f5c3b0efcd/boca-raton.jpg?format=1500w')`,
          backgroundSize: 'cover', backgroundPosition: 'center',
        }}>
        <div className="absolute inset-0 bg-gradient-to-b from-[#0F172A]/85 to-[#0F172A]/92" />
        <div className="relative z-10 container-xl">
          <motion.div {...inViewStagger()}
            className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
            {mv.map(({ label, text }) => (
              <motion.div key={label} variants={fadeUpChild}
                className="bg-white/6 backdrop-blur-sm border border-white/10 rounded-2xl p-7 md:p-9">
                <p className="text-blue-300 text-[11px] font-bold uppercase tracking-[0.2em] mb-4 flex items-center gap-2">
                  <span className="w-5 h-px bg-blue-400/70" />{label}
                </p>
                <p className="text-white/70 leading-relaxed text-sm">{text}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </motion.section>

      {/* ── WHY CHOOSE US ─────────────────────────────────────────────── */}
      <motion.section {...inView()}
        className="bg-[#F8F6F2] section-pad">
        <div className="container-xl">
          <div className="text-center mb-12">
            <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#2563EB] mb-4 flex items-center justify-center gap-2">
              <span className="w-5 h-px bg-[#2563EB]" />Why Choose Us<span className="w-5 h-px bg-[#2563EB]" />
            </p>
            <h2 className="text-3xl md:text-4xl font-black text-[#0F172A] mb-3">
              Premium Service. Local Expertise. Unmatched Style.
            </h2>
            <p className="text-[#64748B] max-w-xl mx-auto leading-relaxed text-sm">
              When it comes to exploring South Florida, not all golf cart rentals are created equal.
            </p>
          </div>
          <motion.div {...inViewStagger()}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {pillars.map((item) => (
              <motion.div key={item.title} variants={fadeUpChild}
                className="group bg-white rounded-2xl p-6 border border-black/5 card-hover relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-0.5 bg-gradient-to-r from-[#2563EB] to-cyan-400 scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
                <div className="w-10 h-10 bg-[#2563EB]/8 text-[#2563EB] rounded-xl flex items-center justify-center mb-4 group-hover:bg-[#2563EB] group-hover:text-white transition-colors duration-300">
                  {item.icon}
                </div>
                <h4 className="font-bold text-[#0F172A] text-sm mb-1.5">{item.title}</h4>
                <p className="text-[#64748B] text-xs leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </motion.div>
          <p className="mt-10 text-center text-[#64748B] max-w-3xl mx-auto leading-relaxed text-xs">
            We go beyond basic rentals to deliver a premium service working with the same trusted team behind South Florida Golf Carts — a full-service golf cart company offering rentals, repairs, service, and sales across South Florida.
          </p>
        </div>
      </motion.section>

      {/* ── SHORT & LONG TERM ─────────────────────────────────────────── */}
      <motion.section {...inView()}
        className="bg-white section-pad">
        <div className="container-xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#2563EB] mb-4 flex items-center gap-2">
                <span className="w-5 h-px bg-[#2563EB]" />Flexible Options
              </p>
              <h2 className="text-3xl md:text-4xl font-black text-[#0F172A] mb-5 leading-tight">
                Short-Term &amp;<br />Long-Term Rentals
              </h2>
              <p className="text-[#475569] leading-relaxed mb-7 text-sm">
                Whether you need a cart for a single day or an extended rental period, we have flexible options to suit every need. Our team makes the booking process easy and hassle-free so you can focus on enjoying South Florida.
              </p>
              <Link to="/cart-rentals" className="btn-dark !rounded-xl !px-8">View Available Carts →</Link>
            </div>
            <div className="relative">
              <div className="absolute -inset-3 bg-gradient-to-br from-[#2563EB]/8 to-cyan-400/8 rounded-3xl" />
              <img
                src="https://images.squarespace-cdn.com/content/v1/69528d3bf3d8825d87ac54aa/5fbd9aa6-e36f-4426-8c75-95b82f551ad5/GoldCruiser5.png?format=750w"
                alt="Golf Cart" className="relative rounded-2xl w-full object-cover shadow-2xl shadow-black/8" loading="lazy" />
            </div>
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
