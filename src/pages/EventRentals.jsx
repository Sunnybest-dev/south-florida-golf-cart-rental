import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { inView } from '../hooks/useAnimation'

const eventTypes = [
  { icon: '🏌️', title: 'Golf Tournaments', body: 'Keep players and spectators moving efficiently across large golf courses with our premium fleet.' },
  { icon: '🎪', title: 'Corporate Events', body: 'Professional transportation for corporate outings, team-building events, and company gatherings.' },
  { icon: '🎉', title: 'Community Festivals', body: 'Streamline logistics and enhance guest experience at festivals, fairs, and community gatherings.' },
  { icon: '🎓', title: 'School & Campus Events', body: 'Safe, efficient transportation for school events, graduation ceremonies, and campus activities.' },
  { icon: '⛪', title: 'Religious Events', body: 'Comfortable transportation for large congregation events, retreats, and outdoor services.' },
  { icon: '🏟️', title: 'Sporting Events', body: 'Move fans, staff, and VIPs quickly and comfortably at sports tournaments and competitions.' },
]

export default function EventRentals() {
  return (
    <>
      <section className="relative min-h-[60vh] flex items-end overflow-hidden" style={{
        backgroundImage: `url('https://images.squarespace-cdn.com/content/v1/69528d3bf3d8825d87ac54aa/757860bc-cce7-4a3d-9a80-7024f03bf0b3/tupianchuli.webp?format=1500w')`,
        backgroundSize: 'cover', backgroundPosition: 'center',
      }}>
        <div className="absolute inset-0 bg-gradient-to-b from-[#0F172A]/40 via-[#0F172A]/55 to-[#0F172A]/88" />
        <motion.div {...inView()} className="relative z-10 container-xl pb-14 pt-24 md:pt-32 w-full max-w-3xl">
          <h1 className="text-3xl md:text-5xl font-black text-white mb-4 leading-tight">
            Golf Cart Rentals for Events
          </h1>
          <p className="text-white/60 text-sm md:text-base leading-relaxed">
            From corporate tournaments to community festivals — enhance your event with premium golf cart rentals.
          </p>
        </motion.div>
      </section>

      <motion.section {...inView()} className="bg-white section-pad">
        <div className="container-xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <div className="relative overflow-hidden rounded-2xl shadow-lg aspect-[4/3]">
              <img
                src="https://images.squarespace-cdn.com/content/v1/69528d3bf3d8825d87ac54aa/d676f111-20a5-400f-bb91-107231af9db5/image+%284%29.png?format=750w"
                alt="Event golf cart" className="w-full h-full object-cover" loading="lazy" />
            </div>
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#2563EB] mb-4 flex items-center gap-2">
                <span className="w-5 h-px bg-[#2563EB]" />Event Transportation
              </p>
              <h2 className="text-2xl md:text-3xl font-black text-[#0F172A] mb-5 leading-tight">
                Why Golf Carts Are Perfect for Events
              </h2>
              <p className="text-[#475569] text-sm leading-relaxed mb-4">
                Large events require efficient, reliable transportation to keep guests moving smoothly between locations. Golf carts are the perfect solution — they're eco-friendly, easy to maneuver, and add a premium touch to any event.
              </p>
              <p className="text-[#475569] text-sm leading-relaxed mb-4">
                From corporate tournaments to community festivals, our fleet of street-legal golf carts can be customized to fit your event's specific needs. We deliver directly to your venue across South Florida.
              </p>
              <p className="text-[#475569] text-sm leading-relaxed">
                With seating options for 4, 6, or 8 passengers plus utility carts for cargo, we have everything you need to run a smooth, professional event.
              </p>
            </div>
          </div>
        </div>
      </motion.section>

      <motion.section {...inView()} className="bg-[#F8F6F2] section-pad">
        <div className="container-xl">
          <div className="text-center mb-12">
            <h2 className="text-2xl md:text-3xl font-black text-[#0F172A] mb-3">Events We Serve</h2>
            <p className="text-[#64748B] max-w-md mx-auto text-sm leading-relaxed">
              Our golf cart rentals are perfect for a wide range of events across South Florida.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {eventTypes.map((e) => (
              <div key={e.title} className="bg-white rounded-2xl p-6 border border-black/5 card-hover group relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-0.5 bg-gradient-to-r from-[#2563EB] to-cyan-400 scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
                <div className="text-3xl mb-3">{e.icon}</div>
                <h3 className="font-bold text-[#0F172A] text-sm mb-2">{e.title}</h3>
                <p className="text-[#64748B] text-xs leading-relaxed">{e.body}</p>
              </div>
            ))}
          </div>
        </div>
      </motion.section>

      <motion.section {...inView()} className="bg-white section-pad">
        <div className="container-xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <div className="lg:order-2 relative overflow-hidden rounded-2xl shadow-lg aspect-[4/3]">
              <img
                src="https://images.squarespace-cdn.com/content/v1/69528d3bf3d8825d87ac54aa/eab937f3-d5d4-4c53-9d8c-4d3652afb0c4/imgi_16_GC-Picture-48D.png?format=750w"
                alt="Event fleet" className="w-full h-full object-cover" loading="lazy" />
            </div>
            <div className="lg:order-1">
              <h2 className="text-2xl md:text-3xl font-black text-[#0F172A] mb-5">Benefits of Golf Carts at Your Event</h2>
              <ul className="space-y-3">
                {[
                  'Streamline guest transportation between parking, venues, and activities',
                  'Reduce walking distances for elderly guests and those with mobility needs',
                  'Add a premium, professional touch to your event experience',
                  'Flexible fleet sizes to match your event scale',
                  'Eco-friendly electric vehicles with zero emissions',
                  'Delivered, set up, and picked up by our professional team',
                  'Available for single-day or multi-day events',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3 text-[#475569] text-sm">
                    <svg className="w-4 h-4 text-[#2563EB] shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M16.707 5.293a1 1 0 0 1 0 1.414l-8 8a1 1 0 0 1-1.414 0l-4-4a1 1 0 1 1 1.414-1.414L8 12.586l7.293-7.293a1 1 0 0 1 1.414 0z" />
                    </svg>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </motion.section>

      <motion.section {...inView()} className="relative py-24 overflow-hidden"
        style={{ background: 'linear-gradient(135deg, #0F172A 0%, #1e3a6e 50%, #0F172A 100%)' }}>
        <div className="relative z-10 container-xl text-center">
          <h2 className="text-3xl md:text-4xl font-black text-white mb-4">Plan Your Event Transportation</h2>
          <p className="text-white/50 mb-9 max-w-sm mx-auto leading-relaxed text-sm">
            Contact us to discuss your event needs and we'll create a custom solution.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/cart-rentals" className="btn-primary !py-3.5 !px-8 !rounded-xl">View Cart Rentals →</Link>
            <a href="tel:5614406440" className="btn-outline-white !py-3.5 !px-8 !rounded-xl">Call 561-440-6440</a>
          </div>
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
