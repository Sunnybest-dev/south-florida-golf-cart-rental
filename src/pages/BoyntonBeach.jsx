import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { inView } from '../hooks/useAnimation'

const sections = [
  {
    img: 'https://images.squarespace-cdn.com/content/v1/69528d3bf3d8825d87ac54aa/78a2e37d-a669-4e3f-a5f6-a467ea004169/Boynton+Beach.jpg?format=750w',
    heading: 'Why Golf Cart Rentals Are Perfect in Boynton Beach',
    body: [
      'Golf cart rentals in Boynton Beach offer the ideal way to experience Ocean Avenue\'s dining and entertainment scene, then glide over to the beautiful Oceanfront Park and scenic Intracoastal Waterway views.',
      'This fun transportation keeps families and friends together while accessing hidden neighborhood treasures. With seating for multiple passengers, everyone can ride together and share the experience.',
      'Electric golf carts are an eco-friendly way to get around Boynton Beach. Zero emissions mean you can enjoy the beautiful coastal environment while keeping your carbon footprint low.',
      'Golf carts are easy to maneuver through Boynton Beach\'s streets and neighborhoods. You\'ll find parking a breeze and discover hidden gems you might otherwise miss.',
    ],
  },
  {
    img: 'https://images.squarespace-cdn.com/content/v1/69528d3bf3d8825d87ac54aa/eab937f3-d5d4-4c53-9d8c-4d3652afb0c4/imgi_16_GC-Picture-48D.png?format=750w',
    heading: 'Top Spots to Visit by Golf Cart in Boynton Beach',
    body: [
      '<strong>Ocean Avenue</strong> — The heart of downtown Boynton Beach with shops, restaurants, and live entertainment. Perfect for golf cart exploration.',
      '<strong>Oceanfront Park</strong> — A beautiful beachfront park with stunning Atlantic Ocean views, perfect for a leisurely stop.',
      '<strong>Intracoastal Waterway</strong> — Cruise along scenic waterway views and enjoy the natural beauty of South Florida.',
      '<strong>Boynton Beach Inlet</strong> — A popular spot for fishing and watching boats navigate through the inlet.',
      '<strong>Local Neighborhoods</strong> — Explore Boynton Beach\'s charming residential areas and discover the character of this vibrant community.',
    ],
  },
  {
    img: 'https://images.squarespace-cdn.com/content/v1/69528d3bf3d8825d87ac54aa/5fbd9aa6-e36f-4426-8c75-95b82f551ad5/GoldCruiser5.png?format=750w',
    heading: 'Why Choose South Florida Golf Cart Rentals',
    body: [
      '<strong>Premium fleet</strong> — Well-maintained, modern golf carts including 4, 6, and 8-passenger options for any group size.',
      '<strong>Delivered to you</strong> — We deliver directly to your home, hotel, or event venue in Boynton Beach.',
      '<strong>Street-legal & insured</strong> — All carts are fully street-legal LSVs that meet Florida\'s requirements for public road use.',
      '<strong>Flexible rentals</strong> — Short-term, long-term, event, and wedding rentals available to suit every need.',
      '<strong>Expert service</strong> — Every cart is professionally inspected before delivery so you can enjoy your time without surprises.',
    ],
  },
]

export default function BoyntonBeach() {
  return (
    <>
      <section className="relative min-h-[60vh] flex items-end overflow-hidden" style={{
        backgroundImage: `url('https://images.squarespace-cdn.com/content/v1/69528d3bf3d8825d87ac54aa/78a2e37d-a669-4e3f-a5f6-a467ea004169/Boynton+Beach.jpg?format=1500w')`,
        backgroundSize: 'cover', backgroundPosition: 'center',
      }}>
        <div className="absolute inset-0 bg-gradient-to-b from-[#0F172A]/50 via-[#0F172A]/55 to-[#0F172A]/88" />
        <motion.div {...inView()} className="relative z-10 container-xl pb-14 pt-24 md:pt-32 w-full">
          <h1 className="text-3xl md:text-5xl font-black text-white mb-4 leading-tight">
            Golf Cart Rentals in Boynton Beach, Florida
          </h1>
          <p className="text-white/60 text-sm md:text-base max-w-2xl leading-relaxed mb-7">
            Experience Ocean Avenue's dining scene and Oceanfront Park by golf cart — the perfect way to explore Boynton Beach.
          </p>
          <Link to="/cart-rentals" className="btn-primary !py-3 !px-7 !rounded-xl">Book Now →</Link>
        </motion.div>
      </section>

      {sections.map((s, i) => (
        <motion.section key={i} {...inView()} className={`section-pad ${i % 2 === 0 ? 'bg-white' : 'bg-[#F8F6F2]'}`}>
          <div className="container-xl">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-start">
              <div className={i % 2 !== 0 ? 'lg:order-2' : ''}>
                <div className="relative overflow-hidden rounded-2xl shadow-lg aspect-[4/3]">
                  <img src={s.img} alt={s.heading} className="w-full h-full object-cover" loading="lazy" />
                </div>
              </div>
              <div className={i % 2 !== 0 ? 'lg:order-1' : ''}>
                <h2 className="text-2xl md:text-3xl font-black text-[#0F172A] mb-5 leading-tight">{s.heading}</h2>
                <div className="space-y-3">
                  {s.body.map((p, j) => (
                    <p key={j} className="text-[#475569] leading-relaxed text-sm" dangerouslySetInnerHTML={{ __html: p }} />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </motion.section>
      ))}

      <motion.section {...inView()} className="relative py-24 overflow-hidden"
        style={{ background: 'linear-gradient(135deg, #0F172A 0%, #1e3a6e 50%, #0F172A 100%)' }}>
        <div className="relative z-10 container-xl text-center">
          <h2 className="text-3xl md:text-4xl font-black text-white mb-4">Ready to Explore Boynton Beach?</h2>
          <p className="text-white/50 mb-9 max-w-sm mx-auto leading-relaxed text-sm">Book your premium golf cart today.</p>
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
