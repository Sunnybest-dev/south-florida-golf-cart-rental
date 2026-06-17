import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { inView } from '../hooks/useAnimation'

export default function WeddingRentals() {
  return (
    <>
      <section className="relative min-h-[60vh] flex items-end overflow-hidden" style={{
        backgroundImage: `url('https://images.squarespace-cdn.com/content/v1/69528d3bf3d8825d87ac54aa/4b3eb070-bd10-4ee4-a73a-84b9a609b481/cml8bc3hm002u357z8a8fzewr%282%29.5745561338097531318602463234695068956719321n-33d1cde56c6a777148a0c3b0f1cf8a3154eaa1a60816be327dd66021b7c2be3e.webp?format=1500w')`,
        backgroundSize: 'cover', backgroundPosition: 'center',
      }}>
        <div className="absolute inset-0 bg-gradient-to-b from-[#0F172A]/40 via-[#0F172A]/55 to-[#0F172A]/88" />
        <motion.div {...inView()} className="relative z-10 container-xl pb-14 pt-24 md:pt-32 w-full max-w-3xl">
          <h1 className="text-3xl md:text-5xl font-black text-white mb-4 leading-tight">
            Golf Cart Rentals for Weddings in South Florida
          </h1>
          <p className="text-white/60 text-sm md:text-base leading-relaxed">
            Make wedding transportation easy, stylish, and stress-free.
          </p>
        </motion.div>
      </section>

      <motion.section {...inView()} className="bg-white section-pad">
        <div className="container-xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-start">
            <div className="relative overflow-hidden rounded-2xl shadow-lg aspect-[4/3]">
              <img
                src="https://images.squarespace-cdn.com/content/v1/69528d3bf3d8825d87ac54aa/5579ae91-c207-45a1-982a-f599b39315ed/Hillary-and-Kevin-Wedding-0150-scaled.jpg?format=750w"
                alt="Wedding golf cart" className="w-full h-full object-cover" loading="lazy" />
            </div>
            <div>
              <h2 className="text-2xl md:text-3xl font-black text-[#0F172A] mb-5 leading-tight">
                Make Wedding Transportation Easy and Stress-Free
              </h2>
              <p className="text-[#475569] leading-relaxed text-sm mb-4">
                Planning a wedding in South Florida? One of the most convenient and unique ways to transport guests, the wedding party, and staff is with golf cart rentals for weddings.
              </p>
              <p className="text-[#475569] leading-relaxed text-sm mb-4">
                At South Florida Golf Cart Rentals, we provide reliable, street-legal golf carts that help make wedding transportation smooth, organized, and stress-free.
              </p>
              <p className="text-[#475569] leading-relaxed text-sm">
                From beachfront ceremonies to large resort venues, our golf carts are the perfect solution for moving guests comfortably while adding a fun and stylish touch to your special day.
              </p>
            </div>
          </div>
        </div>
      </motion.section>

      <motion.section {...inView()} className="bg-[#F8F6F2] section-pad">
        <div className="container-xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-start">
            <div className="lg:order-2 relative overflow-hidden rounded-2xl shadow-lg aspect-[4/3]">
              <img
                src="https://images.squarespace-cdn.com/content/v1/69528d3bf3d8825d87ac54aa/85ebfb02-6fb8-4e55-82a1-4b8042e29067/fixedvenue-1140x760.webp?format=750w"
                alt="Wedding venue" className="w-full h-full object-cover" loading="lazy" />
            </div>
            <div className="lg:order-1">
              <h2 className="text-2xl md:text-3xl font-black text-[#0F172A] mb-5 leading-tight">
                Why Golf Cart Rentals Are Perfect for Weddings
              </h2>
              <p className="text-[#475569] text-sm leading-relaxed mb-4">
                Weddings often involve multiple locations — ceremony areas, reception spaces, parking areas, and hotels. Golf carts make it easy to transport guests quickly and efficiently.
              </p>
              <p className="text-[#2563EB] font-semibold text-sm mb-3">Couples and wedding planners choose golf cart rentals because they:</p>
              <ul className="space-y-2 mb-4">
                {['Help guests move easily between venues', 'Reduce walking distances for elderly guests', 'Improve event logistics and timing', 'Create a unique and memorable experience', 'Work great for large wedding venues and resorts'].map(item => (
                  <li key={item} className="flex items-start gap-2 text-[#475569] text-sm">
                    <svg className="w-3.5 h-3.5 text-[#2563EB] shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M16.707 5.293a1 1 0 0 1 0 1.414l-8 8a1 1 0 0 1-1.414 0l-4-4a1 1 0 1 1 1.414-1.414L8 12.586l7.293-7.293a1 1 0 0 1 1.414 0z" />
                    </svg>
                    {item}
                  </li>
                ))}
              </ul>
              <p className="text-[#475569] text-sm leading-relaxed">
                Many weddings throughout Delray Beach, Boca Raton, and surrounding areas use golf carts for transportation during ceremonies and receptions.
              </p>
            </div>
          </div>
        </div>
      </motion.section>

      <motion.section {...inView()} className="bg-white section-pad">
        <div className="container-xl">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-2xl md:text-3xl font-black text-[#0F172A] mb-6">Ideal for Beach Weddings and Large Venues</h2>
            <p className="text-[#475569] text-sm leading-relaxed mb-4">
              South Florida is known for beautiful outdoor and beach weddings. Popular venues often have large properties where guests need transportation between areas.
            </p>
            <p className="text-[#2563EB] font-semibold text-sm mb-3">Golf cart rentals are commonly used at:</p>
            <ul className="space-y-2 mb-6">
              {['Beach weddings', 'Country clubs', 'Resorts and hotels', 'Private estates', 'Waterfront venues', 'Outdoor ceremony locations'].map(item => (
                <li key={item} className="flex items-start gap-2 text-[#475569] text-sm">
                  <svg className="w-3.5 h-3.5 text-[#2563EB] shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M16.707 5.293a1 1 0 0 1 0 1.414l-8 8a1 1 0 0 1-1.414 0l-4-4a1 1 0 1 1 1.414-1.414L8 12.586l7.293-7.293a1 1 0 0 1 1.414 0z" />
                  </svg>
                  {item}
                </li>
              ))}
            </ul>
            <p className="text-[#475569] text-sm leading-relaxed">
              Our carts help keep everything running smoothly while ensuring guests arrive on time and comfortably.
            </p>
          </div>
        </div>
      </motion.section>

      <motion.section {...inView()} className="relative py-24 overflow-hidden"
        style={{ background: 'linear-gradient(135deg, #0F172A 0%, #1e3a6e 50%, #0F172A 100%)' }}>
        <div className="relative z-10 container-xl text-center">
          <h2 className="text-3xl md:text-4xl font-black text-white mb-4">Book Wedding Golf Carts Today</h2>
          <p className="text-white/50 mb-9 max-w-sm mx-auto leading-relaxed text-sm">
            Contact us to discuss your wedding needs and we'll customize a solution for you.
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
