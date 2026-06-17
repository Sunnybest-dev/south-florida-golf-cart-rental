import { Link } from 'react-router-dom'
import { useEffect } from 'react'
import { motion } from 'framer-motion'
import { fadeUpChild, inView, inViewStagger } from '../hooks/useAnimation'

const categories = [
  {
    title: '4 Passenger Carts',
    img: 'https://images.squarespace-cdn.com/content/v1/69528d3bf3d8825d87ac54aa/b4da217a-8af0-4fae-bd69-d250fffd205d/CD12767F-8B9E-4232-9CE6-BFBDFA5AA8AB.jpeg?format=500w',
    to: '/catalog/4-passenger',
    desc: 'Perfect for couples and small families exploring South Florida.',
    badge: 'Most Popular', badgeColor: '#2563EB', passengers: 4,
  },
  {
    title: '6 Passenger Carts',
    img: 'https://images.squarespace-cdn.com/content/v1/69528d3bf3d8825d87ac54aa/eab937f3-d5d4-4c53-9d8c-4d3652afb0c4/imgi_16_GC-Picture-48D.png?format=500w',
    to: '/catalog/6-passenger',
    desc: 'Ideal for medium-sized groups and family outings.',
    badge: 'Family Favorite', badgeColor: '#059669', passengers: 6,
  },
  {
    title: '8 Passenger Carts',
    img: 'https://images.squarespace-cdn.com/content/v1/69528d3bf3d8825d87ac54aa/d676f111-20a5-400f-bb91-107231af9db5/image+%284%29.png?format=500w',
    to: '/catalog/8-passenger',
    desc: 'Great for large groups, events, and corporate outings.',
    badge: 'Perfect for Groups', badgeColor: '#7C3AED', passengers: 8,
  },
  {
    title: 'Utility Carts',
    img: 'https://images.squarespace-cdn.com/content/v1/69528d3bf3d8825d87ac54aa/757860bc-cce7-4a3d-9a80-7024f03bf0b3/tupianchuli.webp?format=500w',
    to: '/catalog/utility',
    desc: 'Versatile utility carts for work and special purposes.',
    badge: 'Heavy Duty', badgeColor: '#D97706', passengers: null,
  },
]

const features = [
  'Street-legal carts delivered to your location',
  'Professionally inspected before every rental',
  'Flexible short-term and long-term rental options',
  'Full-service support from our in-house team',
  'Available across Delray Beach, Boynton Beach, Deerfield Beach & Pompano Beach',
]

export default function CartRentals() {
  useEffect(() => {
    if (!document.getElementById('rentmy-script')) {
      const script = document.createElement('script')
      script.id = 'rentmy-script'
      script.src = 'https://s3.us-east-2.amazonaws.com/cdn.rentmy.co/embed/index.js'
      script.async = true
      document.body.appendChild(script)
    }
  }, [])

  return (
    <>
      <section className="page-hero" style={{
        backgroundImage: `url('https://images.squarespace-cdn.com/content/v1/69528d3bf3d8825d87ac54aa/f65a19eb-0926-4bde-8c4e-46a6b6fabd71/Untitled+design+%2845%29.png?format=1500w')`,
        backgroundSize: 'cover', backgroundPosition: 'center',
      }}>
        <div className="page-hero-overlay" />
        <motion.div {...inView()} className="relative z-10 text-center text-white px-5 max-w-3xl mx-auto">
          <p className="text-blue-300 text-[11px] font-bold uppercase tracking-[0.2em] mb-4 flex items-center justify-center gap-2">
            <span className="w-6 h-px bg-blue-400/70" />Our Fleet<span className="w-6 h-px bg-blue-400/70" />
          </p>
          <h1 className="text-3xl md:text-5xl font-black mb-3">Cart Rentals</h1>
          <p className="text-white/60 text-sm md:text-base max-w-xl mx-auto leading-relaxed">
            Premium, street-legal golf carts delivered to you across South Florida.
          </p>
        </motion.div>
      </section>

      <motion.section {...inView()} className="bg-[#F8F6F2] section-pad">
        <div className="container-xl">
          <div className="text-center mb-12">
            <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#2563EB] mb-4 flex items-center justify-center gap-2">
              <span className="w-5 h-px bg-[#2563EB]" />Browse Our Fleet<span className="w-5 h-px bg-[#2563EB]" />
            </p>
            <h2 className="text-3xl md:text-4xl font-black text-[#0F172A] mb-3">Choose Your Perfect Cart</h2>
            <p className="text-[#64748B] max-w-md mx-auto leading-relaxed text-sm">
              All carts are professionally maintained, street-legal, and delivered direct to your door.
            </p>
          </div>
          <motion.div {...inViewStagger()} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {categories.map((cat) => (
              <motion.div key={cat.title} variants={fadeUpChild}
                className="bg-white rounded-2xl overflow-hidden shadow-sm border border-black/5 card-hover group">
                <div className="relative aspect-[4/3] overflow-hidden bg-gray-50">
                  <img src={cat.img} alt={cat.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" loading="lazy" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />
                  <span className="absolute top-3 left-3 text-white text-[10px] font-bold px-3 py-1 rounded-full"
                    style={{ backgroundColor: cat.badgeColor }}>{cat.badge}</span>
                  {cat.passengers && (
                    <span className="absolute bottom-3 right-3 bg-white/92 backdrop-blur-sm text-[#0F172A] text-[10px] font-bold px-2.5 py-1.5 rounded-full flex items-center gap-1.5">
                      <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M9 6a3 3 0 1 1-6 0 3 3 0 0 1 6 0zm8 0a3 3 0 1 1-6 0 3 3 0 0 1 6 0zM0 16a6 6 0 0 1 12 0H0zm14 0a6 6 0 0 1 12 0H14z" />
                      </svg>
                      {cat.passengers} Passengers
                    </span>
                  )}
                </div>
                <div className="p-5">
                  <h3 className="font-bold text-[#0F172A] text-sm mb-1.5 leading-snug">{cat.title}</h3>
                  <p className="text-[#64748B] text-xs leading-relaxed mb-4">{cat.desc}</p>
                  <Link to={cat.to} className="btn-primary w-full justify-center !py-2.5 !text-xs !rounded-xl">
                    Check Inventory →
                  </Link>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </motion.section>

      <motion.section {...inView()} className="bg-white section-pad">
        <div className="container-xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#2563EB] mb-4 flex items-center gap-2">
                <span className="w-5 h-px bg-[#2563EB]" />Why Rent With Us
              </p>
              <h2 className="text-3xl md:text-4xl font-black text-[#0F172A] mb-7 leading-tight">
                The Premium Rental Experience
              </h2>
              <ul className="space-y-3.5 mb-9">
                {features.map((f) => (
                  <li key={f} className="flex items-start gap-3">
                    <span className="w-5 h-5 rounded-full bg-green-50 flex items-center justify-center shrink-0 mt-0.5">
                      <svg className="w-3 h-3 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M16.707 5.293a1 1 0 0 1 0 1.414l-8 8a1 1 0 0 1-1.414 0l-4-4a1 1 0 1 1 1.414-1.414L8 12.586l7.293-7.293a1 1 0 0 1 1.414 0z" />
                      </svg>
                    </span>
                    <span className="text-[#475569] text-sm leading-relaxed">{f}</span>
                  </li>
                ))}
              </ul>
              <a href="tel:5614406440" className="btn-dark !rounded-xl !px-8">Call to Book: 561-440-6440</a>
            </div>
            <div className="relative">
              <div className="absolute -inset-4 bg-gradient-to-br from-[#2563EB]/8 to-cyan-400/8 rounded-3xl" />
              <img
                src="https://images.squarespace-cdn.com/content/v1/69528d3bf3d8825d87ac54aa/5fbd9aa6-e36f-4426-8c75-95b82f551ad5/GoldCruiser5.png?format=750w"
                alt="Premium Golf Cart" className="relative rounded-2xl w-full object-cover shadow-2xl shadow-black/10" loading="lazy" />
              <div className="absolute -bottom-5 -left-5 bg-white rounded-2xl shadow-2xl shadow-black/10 p-4 border border-gray-100">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 bg-blue-50 rounded-xl flex items-center justify-center shrink-0">
                    <svg className="w-4 h-4 text-[#2563EB]" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                    </svg>
                  </div>
                  <div>
                    <div className="font-bold text-[#0F172A] text-xs">Fully Insured</div>
                    <div className="text-[#64748B] text-[11px]">Street Legal & Ready</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </motion.section>

      <motion.section {...inView()} className="bg-[#F8F6F2] section-pad">
        <div className="container-xl">
          <div className="text-center mb-10">
            <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#2563EB] mb-4 flex items-center justify-center gap-2">
              <span className="w-5 h-px bg-[#2563EB]" />Live Inventory<span className="w-5 h-px bg-[#2563EB]" />
            </p>
            <h2 className="text-3xl font-black text-[#0F172A] mb-2">Check Availability & Book Online</h2>
            <p className="text-[#64748B] max-w-sm mx-auto text-xs leading-relaxed">
              Browse our full inventory and book your cart directly below.
            </p>
          </div>
          <div id="rentmy-products-list" />
        </div>
      </motion.section>

      <div className="fixed bottom-0 left-0 right-0 z-40 lg:hidden">
        <div className="bg-white/96 backdrop-blur-xl border-t border-gray-200/80 px-4 py-3 flex gap-3 shadow-2xl">
          <a href="tel:5614406440" className="flex-1 btn-dark !rounded-xl !py-3.5 justify-center !text-sm">📞 Call Now</a>
          <Link to="/cart-rentals" className="flex-1 btn-primary !rounded-xl !py-3.5 justify-center !text-sm">Book Now →</Link>
        </div>
      </div>
    </>
  )
}
