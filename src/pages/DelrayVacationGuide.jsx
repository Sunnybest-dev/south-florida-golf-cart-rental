import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { inView } from '../hooks/useAnimation'

const options = [
  { icon: '🛺', title: 'Golf Cart Rentals', body: 'The most fun and flexible way to get around Delray Beach. Street-legal golf carts can access most residential streets and beach areas with ease. Perfect for exploring Atlantic Avenue, the beach, and local neighborhoods.' },
  { icon: '🚲', title: 'Bike Paths', body: 'Delray Beach has a network of bike paths and lanes for cyclists. Renting a bicycle is a great eco-friendly option for shorter distances and exploring the beachfront.' },
  { icon: '🚕', title: 'Rideshare Services', body: 'Uber and Lyft operate throughout Delray Beach and are convenient for longer trips or when you want door-to-door service without worrying about parking.' },
  { icon: '🚌', title: 'Public Transit', body: 'Palm Tran operates bus routes throughout Palm Beach County including Delray Beach. The free Downtown Roundabout trolley connects key downtown destinations.' },
  { icon: '🚶', title: 'Walking', body: 'Downtown Delray Beach is very walkable. Atlantic Avenue and the surrounding area can easily be explored on foot, especially in the cooler morning and evening hours.' },
]

export default function DelrayVacationGuide() {
  return (
    <>
      <section className="relative min-h-[60vh] flex items-end overflow-hidden" style={{
        backgroundImage: `url('https://images.squarespace-cdn.com/content/v1/69528d3bf3d8825d87ac54aa/61361bb0-5425-499c-b15c-93f7397db792/delray+beach.jpg?format=1500w')`,
        backgroundSize: 'cover', backgroundPosition: 'center',
      }}>
        <div className="absolute inset-0 bg-gradient-to-b from-[#0F172A]/40 via-[#0F172A]/55 to-[#0F172A]/88" />
        <motion.div {...inView()} className="relative z-10 container-xl pb-14 pt-24 md:pt-32 w-full max-w-3xl">
          <h1 className="text-3xl md:text-5xl font-black text-white mb-4 leading-tight">
            Delray Beach Vacation Transportation Guide
          </h1>
          <p className="text-white/60 text-sm md:text-base leading-relaxed">
            Everything visitors need to know about getting around Delray Beach.
          </p>
        </motion.div>
      </section>

      <motion.section {...inView()} className="bg-white section-pad">
        <div className="container-xl">
          <div className="max-w-3xl mx-auto">
            <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#2563EB] mb-4 flex items-center gap-2">
              <span className="w-5 h-px bg-[#2563EB]" />Visitor's Guide
            </p>
            <h2 className="text-2xl md:text-3xl font-black text-[#0F172A] mb-5">Getting Around Delray Beach</h2>
            <p className="text-[#475569] text-sm leading-relaxed mb-4">
              Delray Beach is one of South Florida's most vibrant coastal communities, offering a mix of beautiful beaches, world-class dining, boutique shopping, and a thriving arts scene. Getting around efficiently is key to making the most of your visit.
            </p>
            <p className="text-[#475569] text-sm leading-relaxed mb-10">
              Here's a complete guide to all your transportation options in Delray Beach — from the most popular choice (golf cart rentals!) to public transit, rideshare, and more.
            </p>

            <div className="space-y-5">
              {options.map((opt, i) => (
                <div key={i} className="flex gap-5 bg-[#F8F6F2] rounded-2xl p-6 border border-black/5">
                  <div className="text-3xl shrink-0">{opt.icon}</div>
                  <div>
                    <h3 className="font-bold text-[#0F172A] text-sm mb-2">{opt.title}</h3>
                    <p className="text-[#64748B] text-xs leading-relaxed">{opt.body}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </motion.section>

      <motion.section {...inView()} className="bg-[#F8F6F2] section-pad">
        <div className="container-xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <div className="relative overflow-hidden rounded-2xl shadow-lg aspect-[4/3]">
              <img
                src="https://images.squarespace-cdn.com/content/v1/69528d3bf3d8825d87ac54aa/b79f9ba9-fa0f-488f-b07b-0accf951f78c/delray+beach+-+Why+Golf+Cart+Rentals+Are+Fun+in+Delray+Beach.jpg?format=750w"
                alt="Delray Beach golf cart" className="w-full h-full object-cover" loading="lazy" />
            </div>
            <div>
              <h2 className="text-2xl md:text-3xl font-black text-[#0F172A] mb-5">Why Golf Carts Are the Best Way to Explore</h2>
              <p className="text-[#475569] text-sm leading-relaxed mb-4">
                Of all the transportation options in Delray Beach, golf cart rentals offer the best combination of flexibility, fun, and convenience. You can explore at your own pace, stop anywhere you like, and experience the city in a way that car travel simply doesn't allow.
              </p>
              <p className="text-[#475569] text-sm leading-relaxed mb-4">
                Golf carts are street-legal on most Delray Beach roads with speed limits of 35 mph or less — which covers Atlantic Avenue, the beachfront, and most residential neighborhoods.
              </p>
              <p className="text-[#475569] text-sm leading-relaxed mb-7">
                With seating for 4 to 8 passengers, a single golf cart can accommodate the whole family or group, eliminating the need to coordinate multiple vehicles.
              </p>
              <Link to="/cart-rentals" className="btn-primary !rounded-xl !px-8">View Available Carts →</Link>
            </div>
          </div>
        </div>
      </motion.section>

      <motion.section {...inView()} className="relative py-24 overflow-hidden"
        style={{ background: 'linear-gradient(135deg, #0F172A 0%, #1e3a6e 50%, #0F172A 100%)' }}>
        <div className="relative z-10 container-xl text-center">
          <h2 className="text-3xl md:text-4xl font-black text-white mb-4">Ready to Explore Delray Beach?</h2>
          <p className="text-white/50 mb-9 max-w-sm mx-auto leading-relaxed text-sm">
            Book your golf cart and discover everything Delray Beach has to offer.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/cart-rentals" className="btn-primary !py-3.5 !px-8 !rounded-xl">Book a Cart →</Link>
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
