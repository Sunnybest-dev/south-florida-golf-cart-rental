import { Link } from 'react-router-dom'
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { fadeUpChild, inView, inViewStagger } from '../hooks/useAnimation'

const resources = [
  {
    title: 'Best Ways To Get Around Delray Beach',
    desc: 'Discover the most efficient and enjoyable ways to explore Delray Beach, including the growing popularity of golf cart rentals as a local transportation solution.',
    img: 'https://images.squarespace-cdn.com/content/v1/69528d3bf3d8825d87ac54aa/61361bb0-5425-499c-b15c-93f7397db792/delray+beach.jpg?format=500w',
  },
  {
    title: 'Golf Cart Rentals For Weddings In South Florida',
    desc: 'Planning a wedding in South Florida? Learn how golf cart rentals can transform your big day with stylish, practical transportation for you and your guests.',
    img: 'https://images.squarespace-cdn.com/content/v1/69528d3bf3d8825d87ac54aa/5fbd9aa6-e36f-4426-8c75-95b82f551ad5/GoldCruiser5.png?format=500w',
  },
  {
    title: 'Street Legal Golf Cart Laws in Florida',
    desc: "A complete guide to Florida's regulations for operating golf carts on public roads, including LSV requirements, insurance, registration, and designated routes.",
    img: 'https://images.squarespace-cdn.com/content/v1/69528d3bf3d8825d87ac54aa/eab937f3-d5d4-4c53-9d8c-4d3652afb0c4/imgi_16_GC-Picture-48D.png?format=500w',
  },
  {
    title: 'Delray Beach Vacation Transportation Guide',
    desc: 'Everything visitors need to know about getting around Delray Beach — from golf cart rentals and bike paths to rideshare and public transit options.',
    img: 'https://images.squarespace-cdn.com/content/v1/69528d3bf3d8825d87ac54aa/f65a19eb-0926-4bde-8c4e-46a6b6fabd71/Untitled+design+%2845%29.png?format=500w',
  },
  {
    title: 'Golf Cart Rentals for Events',
    desc: 'From corporate tournaments to community festivals, learn how golf cart rentals can streamline logistics, enhance guest experience, and add a premium touch to any event.',
    img: 'https://images.squarespace-cdn.com/content/v1/69528d3bf3d8825d87ac54aa/757860bc-cce7-4a3d-9a80-7024f03bf0b3/tupianchuli.webp?format=500w',
  },
]

const faqs = [
  { q: "Do I need a driver's license to rent a golf cart?", a: "Yes, a valid driver's license is required to operate our street-legal golf carts on public roads in Florida." },
  { q: 'Are the golf carts street legal?', a: "Yes. All our rental carts are Low Speed Vehicles (LSVs) that meet Florida's requirements for street use on roads with speed limits of 35 mph or less." },
  { q: 'Do you deliver the golf cart to my location?', a: 'Yes! We deliver directly to your home, hotel, vacation rental, or event venue across our service areas in South Florida.' },
  { q: 'What areas do you serve?', a: 'We serve Delray Beach, Boynton Beach, Deerfield Beach, Pompano Beach, and the greater Boca Raton area.' },
  { q: 'How many people can fit in a golf cart?', a: 'We offer carts for 4, 6, and 8 passengers, as well as utility carts. Choose the size that best fits your group.' },
  { q: 'Can I rent a golf cart for an event or wedding?', a: "Absolutely. We specialize in event and wedding golf cart rentals. Contact us to discuss your specific needs and we'll customize a solution for you." },
]

function AccordionItem({ q, a }) {
  const [open, setOpen] = useState(false)
  return (
    <div className={`border rounded-xl overflow-hidden transition-colors duration-200 ${open ? 'border-[#2563EB]/25' : 'border-black/6'}`}>
      <button onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left bg-white hover:bg-[#F8F6F2]/60 transition-colors">
        <span className="font-semibold text-[#0F172A] text-sm leading-snug">{q}</span>
        <span className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 transition-all duration-300 ${open ? 'bg-[#2563EB]' : 'bg-[#F8F6F2]'}`}>
          <svg className={`w-3 h-3 transition-all duration-300 ${open ? 'text-white rotate-180' : 'text-[#64748B]'}`}
            fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
            <path d="M6 9l6 6 6-6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}>
            <p className="px-5 pb-4 text-[#64748B] text-xs leading-relaxed">{a}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default function Resources() {
  return (
    <>
      {/* ── HERO ──────────────────────────────────────────────────────── */}
      <section className="page-hero" style={{
        backgroundImage: `url('https://images.squarespace-cdn.com/content/v1/69528d3bf3d8825d87ac54aa/f65a19eb-0926-4bde-8c4e-46a6b6fabd71/Untitled+design+%2845%29.png?format=1500w')`,
        backgroundSize: 'cover', backgroundPosition: 'center',
      }}>
        <div className="page-hero-overlay" />
        <motion.div {...inView()}
          className="relative z-10 text-center text-white px-5 max-w-2xl mx-auto">
          <p className="text-blue-300 text-[11px] font-bold uppercase tracking-[0.2em] mb-4 flex items-center justify-center gap-2">
            <span className="w-6 h-px bg-blue-400/70" />Knowledge Base<span className="w-6 h-px bg-blue-400/70" />
          </p>
          <h1 className="text-3xl md:text-5xl font-black mb-3">Resources</h1>
          <p className="text-white/60 text-sm md:text-base max-w-md mx-auto leading-relaxed">
            Helpful guides, tips, and information for your South Florida golf cart experience.
          </p>
        </motion.div>
      </section>

      {/* ── GUIDES GRID ───────────────────────────────────────────────── */}
      <motion.section {...inView()} className="bg-white section-pad">
        <div className="container-xl">
          <div className="text-center mb-12">
            <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#2563EB] mb-4 flex items-center justify-center gap-2">
              <span className="w-5 h-px bg-[#2563EB]" />Helpful Guides<span className="w-5 h-px bg-[#2563EB]" />
            </p>
            <h2 className="text-3xl md:text-4xl font-black text-[#0F172A] mb-3">Everything You Need to Know</h2>
            <p className="text-[#64748B] max-w-md mx-auto leading-relaxed text-sm">
              Expert resources to help you make the most of your South Florida golf cart experience.
            </p>
          </div>
          <motion.div {...inViewStagger()} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {resources.map((resource) => (
              <motion.div key={resource.title} variants={fadeUpChild}
                className="bg-[#F8F6F2] rounded-2xl overflow-hidden border border-black/5 shadow-sm card-hover group">
                <div className="aspect-[16/9] overflow-hidden bg-gray-100">
                  <img src={resource.img} alt={resource.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" loading="lazy" />
                </div>
                <div className="p-5">
                  <h3 className="font-bold text-[#0F172A] text-sm mb-2 leading-snug">{resource.title}</h3>
                  <p className="text-[#64748B] text-xs leading-relaxed mb-4">{resource.desc}</p>
                  <Link to="/blog"
                    className="inline-flex items-center gap-1.5 text-[11px] font-bold text-[#0F172A] uppercase tracking-widest hover:text-[#2563EB] transition-colors">
                    Read More
                    <svg className="w-3 h-3 transition-transform group-hover:translate-x-0.5" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                      <path d="M5 12h14M12 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </Link>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </motion.section>

      {/* ── FAQ ───────────────────────────────────────────────────────── */}
      <motion.section {...inView()} className="bg-[#F8F6F2] section-pad">
        <div className="max-w-2xl mx-auto px-5 md:px-8">
          <div className="text-center mb-10">
            <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#2563EB] mb-4 flex items-center justify-center gap-2">
              <span className="w-5 h-px bg-[#2563EB]" />FAQ<span className="w-5 h-px bg-[#2563EB]" />
            </p>
            <h2 className="text-3xl md:text-4xl font-black text-[#0F172A] mb-3">Frequently Asked Questions</h2>
            <p className="text-[#64748B] max-w-sm mx-auto text-sm leading-relaxed">
              Quick answers to the most common questions about our rentals.
            </p>
          </div>
          <div className="space-y-2.5">
            {faqs.map((faq) => <AccordionItem key={faq.q} q={faq.q} a={faq.a} />)}
          </div>
        </div>
      </motion.section>

      {/* ── CTA ───────────────────────────────────────────────────────── */}
      <motion.section {...inView()}
        id="contact-us"
        className="relative py-24 overflow-hidden"
        style={{ background: 'linear-gradient(135deg, #0F172A 0%, #1e3a6e 50%, #0F172A 100%)' }}>
        <div className="absolute inset-0 opacity-8"
          style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '40px 40px' }} />
        <div className="relative z-10 container-xl text-center">
          <p className="text-blue-300 text-[11px] font-bold uppercase tracking-[0.2em] mb-5 flex items-center justify-center gap-2">
            <span className="w-5 h-px bg-blue-400/70" />Still Have Questions?<span className="w-5 h-px bg-blue-400/70" />
          </p>
          <h2 className="text-3xl md:text-4xl font-black text-white mb-4">Have More Questions?</h2>
          <p className="text-white/50 mb-9 max-w-sm mx-auto leading-relaxed text-sm">
            Our team is ready to help. Give us a call or book your cart online today.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="tel:5614406440" className="btn-primary !py-3.5 !px-8 !rounded-xl">Call 561-440-6440</a>
            <Link to="/cart-rentals" className="btn-outline-white !py-3.5 !px-8 !rounded-xl">Book a Cart →</Link>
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
