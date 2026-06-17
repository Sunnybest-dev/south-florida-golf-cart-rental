import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { inView } from '../hooks/useAnimation'

const sections = [
  {
    img: 'https://images.squarespace-cdn.com/content/v1/69528d3bf3d8825d87ac54aa/59b34f79-4b25-4961-9b9f-942c18f58430/EZ-Go-Golf-Cart.webp?format=750w',
    heading: 'Explore Pompano Beach by Golf Cart',
    body: [
      'Pompano Beach offers stunning Atlantic views, a charming pier, and a thriving arts and dining scene — all perfect for exploring by golf cart.',
      'Cruise through the vibrant neighborhoods, enjoy the waterfront parks, and make the most of South Florida\'s beautiful weather at a relaxed, enjoyable pace.',
      'Golf carts let you access beachfront areas, local eateries, and entertainment venues with ease. Their compact size makes parking simple and stress-free.',
      'As electric vehicles, golf carts are eco-friendly and quiet — perfect for enjoying the natural sounds of the ocean and coastal environment.',
    ],
  },
  {
    img: 'https://images.squarespace-cdn.com/content/v1/69528d3bf3d8825d87ac54aa/d676f111-20a5-400f-bb91-107231af9db5/image+%284%29.png?format=750w',
    heading: 'Top Spots to Visit in Pompano Beach',
    body: [
      '<strong>Pompano Beach Pier</strong> — A beloved landmark offering spectacular ocean views, fishing, and a vibrant beach scene.',
      '<strong>Pompano Beach</strong> — Beautiful sandy beaches with clear blue water, great for swimming and sunbathing.',
      '<strong>Atlantic Boulevard</strong> — The main commercial corridor with restaurants, shops, and entertainment options.',
      '<strong>Pompano Beach Airpark Area</strong> — Unique urban area with arts, culture, and local businesses.',
      '<strong>Waterfront Parks</strong> — Scenic parks along the Intracoastal Waterway perfect for relaxing and enjoying the views.',
      '<strong>Arts District</strong> — Pompano Beach\'s growing arts and culture scene with galleries and creative spaces.',
    ],
  },
  {
    img: 'https://images.squarespace-cdn.com/content/v1/69528d3bf3d8825d87ac54aa/5fbd9aa6-e36f-4426-8c75-95b82f551ad5/GoldCruiser5.png?format=750w',
    heading: 'Why Choose South Florida Golf Cart Rentals',
    body: [
      '<strong>Premium fleet</strong> — Well-maintained, modern golf carts for any group size, from couples to large groups of 8.',
      '<strong>Delivered to you</strong> — We deliver directly to your home, hotel, or event venue in Pompano Beach.',
      '<strong>Street-legal & insured</strong> — All carts are fully street-legal LSVs meeting Florida\'s requirements for public road use.',
      '<strong>Flexible rentals</strong> — Short-term, long-term, event, and wedding rentals available.',
      '<strong>Expert maintenance</strong> — Every cart is professionally inspected before delivery so you can enjoy your time without surprises.',
    ],
  },
]

export default function PompanoBeach() {
  return (
    <>
      <section className="relative min-h-[60vh] flex items-end overflow-hidden" style={{
        backgroundImage: `url('https://images.squarespace-cdn.com/content/v1/69528d3bf3d8825d87ac54aa/59b34f79-4b25-4961-9b9f-942c18f58430/EZ-Go-Golf-Cart.webp?format=1500w')`,
        backgroundSize: 'cover', backgroundPosition: 'center',
      }}>
        <div className="absolute inset-0 bg-gradient-to-b from-[#0F172A]/50 via-[#0F172A]/55 to-[#0F172A]/88" />
        <motion.div {...inView()} className="relative z-10 container-xl pb-14 pt-24 md:pt-32 w-full">
          <h1 className="text-3xl md:text-5xl font-black text-white mb-4 leading-tight">
            Golf Cart Rentals in Pompano Beach, Florida
          </h1>
          <p className="text-white/60 text-sm md:text-base max-w-2xl leading-relaxed mb-7">
            Cruise through vibrant neighborhoods, enjoy waterfront parks, and explore Pompano Beach's arts and dining scene by golf cart.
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
          <h2 className="text-3xl md:text-4xl font-black text-white mb-4">Ready to Explore Pompano Beach?</h2>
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
