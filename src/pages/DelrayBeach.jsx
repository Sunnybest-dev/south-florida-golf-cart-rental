import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { inView } from '../hooks/useAnimation'

const sections = [
  {
    img: 'https://images.squarespace-cdn.com/content/v1/69528d3bf3d8825d87ac54aa/b79f9ba9-fa0f-488f-b07b-0accf951f78c/delray+beach+-+Why+Golf+Cart+Rentals+Are+Fun+in+Delray+Beach.jpg?format=750w',
    heading: 'Why Golf Cart Rentals Are Fun in Delray Beach',
    body: [
      'Golf carts offer the perfect way to explore Delray Beach\'s beautiful coastal scenery at a relaxed, unhurried pace. Unlike traditional vehicles, golf carts allow you to take in the sights, sounds, and ocean breeze while moving slowly enough to appreciate every detail of this charming coastal community.',
      'Choosing a golf cart is an eco-friendly transportation option that\'s ideal for short trips around town. These electric vehicles produce zero emissions, helping you reduce your carbon footprint while enjoying your time in Delray Beach.',
      'Golf carts are great for families and groups who want to travel together while enjoying the sunshine. With seating for multiple passengers, everyone can ride together, making it easy to share experiences and create memories.',
      'Navigating through Delray\'s charming streets and neighborhoods is incredibly easy with a golf cart. These compact vehicles can access areas that might be challenging with larger cars, and their maneuverability makes parking a breeze.',
      'Renting a golf cart adds a unique, vacation-like feel to your local exploration. Even if you\'re a resident, cruising around in a golf cart transforms ordinary errands into fun outings.',
    ],
  },
  {
    img: 'https://images.squarespace-cdn.com/content/v1/69528d3bf3d8825d87ac54aa/147261ea-4bc6-46ff-a6c0-b4f76d59f39f/delray+beach+-+Local+Spots+to+Visit+by+Golf+Cart.jpg?format=750w',
    heading: 'Local Spots to Visit by Golf Cart',
    body: [
      '<strong>Atlantic Avenue</strong> — Atlantic Avenue serves as the heart of downtown Delray Beach, offering a vibrant collection of shops, restaurants, and galleries. This bustling thoroughfare is perfect for golf cart exploration.',
      '<strong>Delray Beach</strong> — You can drive your golf cart right up near the beach area and enjoy the oceanfront atmosphere without the hassle of finding parking far from the sand.',
      '<strong>Pineapple Grove Arts District</strong> — This creative neighborhood is a must-visit destination for anyone interested in local art galleries, unique boutiques, and charming cafes.',
      '<strong>Veterans Park</strong> — This scenic waterfront park is perfect for a leisurely stop during your golf cart adventure with beautiful views and peaceful walking paths.',
      '<strong>Lake Ida Park</strong> — A beautiful natural area featuring trails and picnic spots that showcase the area\'s native flora and fauna.',
      '<strong>Local Neighborhoods</strong> — Taking a golf cart tour through Delray Beach\'s charming residential areas allows you to admire the diverse architectural styles that make this community unique.',
    ],
  },
  {
    img: 'https://images.squarespace-cdn.com/content/v1/69528d3bf3d8825d87ac54aa/1b7e2b18-13d0-4325-9fe9-72e44bbc98fa/delray+beach+-+Why+South+Florida+Golf+Cart+Rentals+is+the+Best+Choice.jpg?format=750w',
    heading: 'Why South Florida Golf Cart Rentals is the Best Choice',
    body: [
      '<strong>Premium fleet</strong> — We maintain a fleet of well-maintained, modern golf carts that includes 8-passenger options for larger groups. Every cart is kept in excellent condition.',
      '<strong>Local expertise</strong> — Our team brings deep knowledge of Delray Beach and can recommend the best routes based on your interests. We know the hidden gems and the most scenic paths.',
      '<strong>Flexible rental options</strong> — Whether you need a cart for a single day or an extended rental period, we have flexible options to suit every need.',
      '<strong>Delivery to your location</strong> — We deliver directly to your home, hotel, vacation rental, or event venue across our service areas in South Florida.',
      '<strong>Street-legal & insured</strong> — All our carts are fully street-legal Low Speed Vehicles (LSVs) that meet Florida\'s requirements for public road use.',
    ],
  },
]

export default function DelrayBeach() {
  return (
    <>
      <section className="relative min-h-[60vh] flex items-end overflow-hidden" style={{
        backgroundImage: `url('https://images.squarespace-cdn.com/content/v1/69528d3bf3d8825d87ac54aa/61361bb0-5425-499c-b15c-93f7397db792/delray+beach.jpg?format=1500w')`,
        backgroundSize: 'cover', backgroundPosition: 'center',
      }}>
        <div className="absolute inset-0 bg-gradient-to-b from-[#0F172A]/50 via-[#0F172A]/55 to-[#0F172A]/88" />
        <motion.div {...inView()} className="relative z-10 container-xl pb-14 pt-24 md:pt-32 w-full">
          <h1 className="text-3xl md:text-5xl font-black text-white mb-4 leading-tight">
            Golf Cart Rentals in Delray Beach, Florida
          </h1>
          <p className="text-white/60 text-sm md:text-base max-w-2xl leading-relaxed mb-7">
            Golf carts offer the perfect way to explore Delray Beach's beautiful coastal scenery at a relaxed, unhurried pace.
          </p>
          <Link to="/cart-rentals" className="btn-primary !py-3 !px-7 !rounded-xl">Book Now →</Link>
        </motion.div>
      </section>

      {sections.map((s, i) => (
        <motion.section key={i} {...inView()} className={`section-pad ${i % 2 === 0 ? 'bg-white' : 'bg-[#F8F6F2]'}`}>
          <div className="container-xl">
            <div className={`grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-start ${i % 2 !== 0 ? '' : ''}`}>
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
          <h2 className="text-3xl md:text-4xl font-black text-white mb-4">Ready to Explore Delray Beach?</h2>
          <p className="text-white/50 mb-9 max-w-sm mx-auto leading-relaxed text-sm">
            Book your premium golf cart today and discover why we're South Florida's most trusted rental service.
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
