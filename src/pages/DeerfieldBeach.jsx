import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { inView } from '../hooks/useAnimation'

const sections = [
  {
    img: 'https://images.squarespace-cdn.com/content/v1/69528d3bf3d8825d87ac54aa/f65a19eb-0926-4bde-8c4e-46a6b6fabd71/Untitled+design+%2845%29.png?format=750w',
    heading: 'Explore Deerfield Beach by Golf Cart',
    body: [
      'Deerfield Beach is a vibrant coastal community where a golf cart gives you the perfect freedom to explore the iconic pier, beautiful beach, and charming downtown.',
      'Glide along A1A or discover the scenic waterways and local dining spots that make this city a beloved destination. Golf carts let you experience the city at a relaxed, enjoyable pace.',
      'Electric golf carts are an eco-friendly way to navigate Deerfield Beach. Zero emissions mean you can enjoy the beautiful coastal environment responsibly.',
      'Compact and easy to park, golf carts are ideal for hopping between attractions. You\'ll discover hidden spots and local favorites that are easy to miss in a regular car.',
    ],
  },
  {
    img: 'https://images.squarespace-cdn.com/content/v1/69528d3bf3d8825d87ac54aa/b4da217a-8af0-4fae-bd69-d250fffd205d/CD12767F-8B9E-4232-9CE6-BFBDFA5AA8AB.jpeg?format=750w',
    heading: 'Top Spots to Visit in Deerfield Beach',
    body: [
      '<strong>Deerfield Beach Pier</strong> — The iconic pier stretching into the Atlantic Ocean is a must-see landmark and perfect for fishing or watching the sunrise.',
      '<strong>Deerfield Beach</strong> — Beautiful sandy beach with calm, clear waters ideal for swimming, sunbathing, and water sports.',
      '<strong>Downtown Deerfield Beach</strong> — Charming downtown area with shops, restaurants, and local businesses to explore.',
      '<strong>Intracoastal Waterway</strong> — Scenic waterway views with boat traffic and natural beauty throughout.',
      '<strong>Quiet Waters Park</strong> — A large park offering various recreational activities and natural areas to explore.',
    ],
  },
  {
    img: 'https://images.squarespace-cdn.com/content/v1/69528d3bf3d8825d87ac54aa/5fbd9aa6-e36f-4426-8c75-95b82f551ad5/GoldCruiser5.png?format=750w',
    heading: 'Why Choose South Florida Golf Cart Rentals',
    body: [
      '<strong>Premium fleet</strong> — Well-maintained, modern golf carts for any group size, from couples to large groups of 8.',
      '<strong>Delivered to you</strong> — We deliver directly to your home, hotel, or event venue in Deerfield Beach.',
      '<strong>Street-legal & insured</strong> — All carts are fully street-legal LSVs meeting Florida\'s requirements for public road use.',
      '<strong>Flexible rentals</strong> — Short-term, long-term, event, and wedding rentals available.',
      '<strong>Expert maintenance</strong> — Every cart is professionally inspected before delivery.',
    ],
  },
]

export default function DeerfieldBeach() {
  return (
    <>
      <section className="relative min-h-[60vh] flex items-end overflow-hidden" style={{
        backgroundImage: `url('https://images.squarespace-cdn.com/content/v1/69528d3bf3d8825d87ac54aa/f65a19eb-0926-4bde-8c4e-46a6b6fabd71/Untitled+design+%2845%29.png?format=1500w')`,
        backgroundSize: 'cover', backgroundPosition: 'center',
      }}>
        <div className="absolute inset-0 bg-gradient-to-b from-[#0F172A]/50 via-[#0F172A]/55 to-[#0F172A]/88" />
        <motion.div {...inView()} className="relative z-10 container-xl pb-14 pt-24 md:pt-32 w-full">
          <h1 className="text-3xl md:text-5xl font-black text-white mb-4 leading-tight">
            Golf Cart Rentals in Deerfield Beach, Florida
          </h1>
          <p className="text-white/60 text-sm md:text-base max-w-2xl leading-relaxed mb-7">
            Explore the iconic pier, beautiful beach, and charming downtown Deerfield Beach by golf cart.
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
          <h2 className="text-3xl md:text-4xl font-black text-white mb-4">Ready to Explore Deerfield Beach?</h2>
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
