import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { inView } from '../hooks/useAnimation'

export default function BestWaysDelray() {
  return (
    <>
      <section className="relative min-h-[60vh] flex items-end overflow-hidden" style={{
        backgroundImage: `url('https://images.squarespace-cdn.com/content/v1/69528d3bf3d8825d87ac54aa/61361bb0-5425-499c-b15c-93f7397db792/delray+beach.jpg?format=1500w')`,
        backgroundSize: 'cover', backgroundPosition: 'center',
      }}>
        <div className="absolute inset-0 bg-gradient-to-b from-[#0F172A]/40 via-[#0F172A]/55 to-[#0F172A]/88" />
        <motion.div {...inView()} className="relative z-10 container-xl pb-14 pt-24 md:pt-32 w-full max-w-3xl">
          <h1 className="text-3xl md:text-5xl font-black text-white mb-4 leading-tight">
            Best Ways to Get Around Delray Beach
          </h1>
          <p className="text-white/60 text-sm md:text-base leading-relaxed">
            Discover the most efficient and enjoyable ways to explore Delray Beach.
          </p>
        </motion.div>
      </section>

      <motion.section {...inView()} className="bg-white section-pad">
        <div className="container-xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <div className="relative overflow-hidden rounded-2xl shadow-lg aspect-[4/3]">
              <img
                src="https://images.squarespace-cdn.com/content/v1/69528d3bf3d8825d87ac54aa/b79f9ba9-fa0f-488f-b07b-0accf951f78c/delray+beach+-+Why+Golf+Cart+Rentals+Are+Fun+in+Delray+Beach.jpg?format=750w"
                alt="Golf cart in Delray Beach" className="w-full h-full object-cover" loading="lazy" />
            </div>
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#2563EB] mb-4 flex items-center gap-2">
                <span className="w-5 h-px bg-[#2563EB]" />Local Transportation Guide
              </p>
              <h2 className="text-2xl md:text-3xl font-black text-[#0F172A] mb-5 leading-tight">
                Golf Cart Rentals — The #1 Way to Explore
              </h2>
              <p className="text-[#475569] text-sm leading-relaxed mb-4">
                Delray Beach is one of South Florida's most beloved coastal communities, and the best way to truly experience it is by golf cart. You can cruise Atlantic Avenue, roll down to the beach, explore the Pineapple Grove Arts District, and discover hidden local favorites — all at your own pace.
              </p>
              <p className="text-[#475569] text-sm leading-relaxed mb-4">
                Unlike driving a car, a golf cart puts you in the open air, letting you soak up the sunshine and ocean breeze that makes Delray Beach so special. You'll notice things you'd never see from inside a car.
              </p>
              <p className="text-[#475569] text-sm leading-relaxed mb-7">
                With seating for 4 to 8 passengers, one golf cart can keep your whole group together — no splitting into separate vehicles or worrying about parking.
              </p>
              <Link to="/cart-rentals" className="btn-primary !rounded-xl !px-8">View Available Carts →</Link>
            </div>
          </div>
        </div>
      </motion.section>

      <motion.section {...inView()} className="bg-[#F8F6F2] section-pad">
        <div className="container-xl">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-2xl md:text-3xl font-black text-[#0F172A] mb-8">All Transportation Options in Delray Beach</h2>
            <div className="space-y-5">
              {[
                { icon: '🛺', title: 'Golf Cart Rentals (Recommended)', body: 'The most fun, flexible, and popular way to explore Delray Beach. Street-legal on most roads with speed limits of 35 mph or less. Perfect for Atlantic Avenue, the beach, arts districts, and local neighborhoods. Delivered right to your door by South Florida Golf Cart Rentals.' },
                { icon: '🚲', title: 'Bicycle Rentals', body: 'Great for shorter distances and the beachfront. Delray Beach has designated bike lanes along major routes. Best for solo travelers or small groups in cooler weather.' },
                { icon: '🚕', title: 'Rideshare (Uber / Lyft)', body: 'Available throughout Delray Beach for convenient door-to-door service. Best for longer trips or when you want a designated driver for dining and nightlife.' },
                { icon: '🚌', title: 'Public Bus (Palm Tran)', body: 'Palm Tran operates bus routes connecting Delray Beach to other Palm Beach County communities. Affordable option for budget-conscious travelers.' },
                { icon: '🚶', title: 'Walking', body: 'Downtown Delray Beach is very walkable. Atlantic Avenue and the immediate surrounding blocks are easy to explore on foot, especially in the morning or evening.' },
              ].map((item, i) => (
                <div key={i} className="flex gap-5 bg-white rounded-2xl p-6 border border-black/5 card-hover">
                  <div className="text-3xl shrink-0">{item.icon}</div>
                  <div>
                    <h3 className="font-bold text-[#0F172A] text-sm mb-2">{item.title}</h3>
                    <p className="text-[#64748B] text-xs leading-relaxed">{item.body}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </motion.section>

      <motion.section {...inView()} className="relative py-24 overflow-hidden"
        style={{ background: 'linear-gradient(135deg, #0F172A 0%, #1e3a6e 50%, #0F172A 100%)' }}>
        <div className="relative z-10 container-xl text-center">
          <h2 className="text-3xl md:text-4xl font-black text-white mb-4">Start Exploring Delray Beach Today</h2>
          <p className="text-white/50 mb-9 max-w-sm mx-auto leading-relaxed text-sm">
            Book a golf cart and experience Delray Beach like never before.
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
