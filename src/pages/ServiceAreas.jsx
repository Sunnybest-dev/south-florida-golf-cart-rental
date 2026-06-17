import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { inView } from '../hooks/useAnimation'

const areas = [
  {
    name: 'Delray Beach, Florida',
    img: 'https://images.squarespace-cdn.com/content/v1/69528d3bf3d8825d87ac54aa/61361bb0-5425-499c-b15c-93f7397db792/delray+beach.jpg?format=750w',
    desc: "Exploring Delray Beach by golf cart means effortlessly navigating the vibrant Atlantic Avenue with its galleries, boutiques, and cafés, then cruising straight to the oceanfront — all while soaking up the sunshine and beachy vibe. The leisurely pace allows you to appreciate the area's charm and discover the artistic Pineapple Grove district.",
    mapSrc: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d57151.856991267356!2d-80.09274205000001!3d26.45601705!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x88d8dffc90ec6ae3%3A0xc7780128536eb8b8!2sDelray%20Beach%2C%20FL!5e0!3m2!1sen!2sus!4v1771534092101!5m2!1sen!2sus',
  },
  {
    name: 'Boynton Beach, Florida',
    img: 'https://images.squarespace-cdn.com/content/v1/69528d3bf3d8825d87ac54aa/78a2e37d-a669-4e3f-a5f6-a467ea004169/Boynton+Beach.jpg?format=750w',
    desc: "Golf cart rentals in Boynton Beach offer the ideal way to experience Ocean Avenue's dining and entertainment scene, then glide over to the beautiful Oceanfront Park and scenic Intracoastal Waterway views. This fun transportation keeps families and friends together while accessing hidden neighborhood treasures.",
    mapSrc: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d28558.040467264298!2d-80.10272546386902!3d26.528001070212003!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x88d8df208877e343%3A0xeeeca5b1b3279236!2sBoynton%20Beach%2C%20FL!5e0!3m2!1sen!2sus!4v1771534646937!5m2!1sen!2sus',
  },
  {
    name: 'Deerfield Beach, Florida',
    img: 'https://images.squarespace-cdn.com/content/v1/69528d3bf3d8825d87ac54aa/f65a19eb-0926-4bde-8c4e-46a6b6fabd71/Untitled+design+%2845%29.png?format=750w',
    desc: "Deerfield Beach is a vibrant coastal community where a golf cart gives you the perfect freedom to explore the iconic pier, beautiful beach, and charming downtown. Glide along A1A or discover the scenic waterways and local dining spots that make this city a beloved destination.",
    mapSrc: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d57087.37399!2d-80.13058!3d26.31814!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x88d9153c8e6e65b5%3A0x2d5a0e5c5c5c5c5c!2sDeerfield%20Beach%2C%20FL!5e0!3m2!1sen!2sus',
  },
  {
    name: 'Pompano Beach, Florida',
    img: 'https://images.squarespace-cdn.com/content/v1/69528d3bf3d8825d87ac54aa/59b34f79-4b25-4961-9b9f-942c18f58430/EZ-Go-Golf-Cart.webp?format=750w',
    desc: "Pompano Beach offers stunning Atlantic views, a charming pier, and a thriving arts and dining scene — all perfect for exploring by golf cart. Cruise through the vibrant neighborhoods, enjoy the waterfront parks, and make the most of South Florida's beautiful weather.",
    mapSrc: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d57087.37399!2d-80.12479!3d26.23730!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x88d9153c8e6e65b5%3A0x2d5a0e5c5c5c5c5c!2sPompano%20Beach%2C%20FL!5e0!3m2!1sen!2sus',
  },
]

export default function ServiceAreas() {
  return (
    <>
      {/* ── HERO ──────────────────────────────────────────────────────── */}
      <section className="relative min-h-[60vh] flex items-end overflow-hidden" style={{
        backgroundImage: `url('https://images.squarespace-cdn.com/content/v1/69528d3bf3d8825d87ac54aa/1771533972783-364OWPPVP2ME8AKPC4QU/unsplash-image-g0Qdolm3K14.jpg?format=1500w')`,
        backgroundSize: 'cover', backgroundPosition: 'center',
      }}>
        <div className="absolute inset-0 bg-gradient-to-b from-[#0F172A]/50 via-[#0F172A]/60 to-[#0F172A]/92" />
        <motion.div {...inView()} className="relative z-10 container-xl pb-14 pt-24 md:pt-32 w-full">
          <p className="text-blue-300 text-[11px] font-bold uppercase tracking-[0.2em] mb-4 flex items-center gap-2">
            <span className="w-5 h-px bg-blue-400/70" />Where We Serve
          </p>
          <h1 className="text-3xl md:text-5xl font-black text-white mb-4 leading-tight max-w-3xl">
            Service Areas in Florida
          </h1>
          <p className="text-white/60 text-sm md:text-base max-w-2xl leading-relaxed mb-7">
            South Florida Golf Cart Rentals proudly serves the beautiful coastal communities of Florida — from iconic piers and pristine beaches to charming downtown districts and scenic waterfront parks.
          </p>
          <Link to="/cart-rentals" className="btn-primary !py-3 !px-7 !rounded-xl">Book Now →</Link>
        </motion.div>
      </section>

      {/* ── AREA PILLS ────────────────────────────────────────────────── */}
      <div className="bg-white border-b border-gray-100 py-4">
        <div className="container-xl flex flex-wrap gap-2 justify-center">
          {areas.map((area) => (
            <a key={area.name}
              href={`#${area.name.split(',')[0].toLowerCase().replace(' ', '-')}`}
              className="area-pill text-xs font-semibold text-[#475569] bg-[#F8F6F2] border border-gray-200 px-4 py-2 rounded-full hover:bg-[#2563EB] hover:text-white hover:border-[#2563EB] transition-all duration-200">
              {area.name.split(',')[0]}
            </a>
          ))}
        </div>
      </div>

      {/* ── AREAS ─────────────────────────────────────────────────────── */}
      {areas.map((area, i) => (
        <motion.section
          key={area.name}
          {...inView()}
          id={area.name.split(',')[0].toLowerCase().replace(' ', '-')}
          className={`section-pad ${i % 2 === 0 ? 'bg-[#F8F6F2]' : 'bg-white'}`}>
          <div className="container-xl">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-start">
              <div className={i % 2 !== 0 ? 'lg:order-2' : ''}>
                <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#2563EB] mb-4 flex items-center gap-2">
                  <span className="w-4 h-px bg-[#2563EB]" />{`Area ${i + 1} of ${areas.length}`}
                </p>
                <h2 className="text-2xl md:text-3xl font-black text-[#0F172A] mb-4 leading-tight">{area.name}</h2>
                <p className="text-[#475569] leading-relaxed mb-7 text-sm">{area.desc}</p>
                <div className="flex flex-wrap gap-3">
                  <Link to="/cart-rentals" className="btn-primary !rounded-xl !py-3 !px-6">Book Now →</Link>
                  <Link to="/cart-rentals" className="btn-ghost !rounded-xl !py-3 !px-6">Learn More</Link>
                </div>
              </div>
              <div className={`space-y-4 ${i % 2 !== 0 ? 'lg:order-1' : ''}`}>
                <div className="relative overflow-hidden rounded-2xl shadow-lg shadow-black/8 aspect-[4/3]">
                  <img src={area.img} alt={area.name}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" loading="lazy" />
                </div>
                <div className="rounded-2xl overflow-hidden shadow-md border border-gray-100 h-48">
                  <iframe src={area.mapSrc} width="100%" height="100%" style={{ border: 0 }}
                    allowFullScreen="" loading="lazy" referrerPolicy="no-referrer-when-downgrade"
                    title={`Map of ${area.name}`} />
                </div>
              </div>
            </div>
          </div>
        </motion.section>
      ))}

      {/* ── CTA ───────────────────────────────────────────────────────── */}
      <motion.section {...inView()}
        className="relative py-24 overflow-hidden"
        style={{ background: 'linear-gradient(135deg, #0F172A 0%, #1e3a6e 50%, #0F172A 100%)' }}>
        <div className="absolute inset-0 opacity-8"
          style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '40px 40px' }} />
        <div className="relative z-10 container-xl text-center">
          <p className="text-blue-300 text-[11px] font-bold uppercase tracking-[0.2em] mb-5 flex items-center justify-center gap-2">
            <span className="w-5 h-px bg-blue-400/70" />Ready to Explore?<span className="w-5 h-px bg-blue-400/70" />
          </p>
          <h2 className="text-3xl md:text-4xl font-black text-white mb-4">Ready to Explore South Florida?</h2>
          <p className="text-white/50 mb-9 max-w-sm mx-auto leading-relaxed text-sm">
            Book your premium golf cart today and experience the best of South Florida's coastal communities.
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
