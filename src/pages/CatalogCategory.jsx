import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { inView } from '../hooks/useAnimation'

const categories = {
  '4-passenger': {
    title: '4 Passenger Golf Carts',
    badge: 'Most Popular',
    img: 'https://images.squarespace-cdn.com/content/v1/69528d3bf3d8825d87ac54aa/b4da217a-8af0-4fae-bd69-d250fffd205d/CD12767F-8B9E-4232-9CE6-BFBDFA5AA8AB.jpeg?format=1500w',
    categoryId: 'ea54125d16e111f1a8e706d94fa19d11',
    desc: 'Perfect for couples and small families exploring South Florida. Our 4-passenger carts are street-legal, professionally maintained, and delivered to your location.',
    features: ['Street Legal LSV', 'Bluetooth Audio', 'USB Charging Ports', 'Professionally Maintained', 'Free Delivery'],
  },
  '6-passenger': {
    title: '6 Passenger Golf Carts',
    badge: 'Family Favorite',
    img: 'https://images.squarespace-cdn.com/content/v1/69528d3bf3d8825d87ac54aa/eab937f3-d5d4-4c53-9d8c-4d3652afb0c4/imgi_16_GC-Picture-48D.png?format=1500w',
    categoryId: 'fdc15f9516e111f1a8e706d94fa19d11',
    desc: 'Ideal for medium-sized groups and family outings. The 6-passenger cart offers extra seating and extended range for longer explorations across South Florida.',
    features: ['Street Legal LSV', 'Extended Range Battery', 'Canopy Top', 'Rear Bench Seating', 'Free Delivery'],
  },
  '8-passenger': {
    title: '8 Passenger Golf Carts',
    badge: 'Perfect for Groups',
    img: 'https://images.squarespace-cdn.com/content/v1/69528d3bf3d8825d87ac54aa/d676f111-20a5-400f-bb91-107231af9db5/image+%284%29.png?format=1500w',
    categoryId: '05c740b916e211f1a8e706d94fa19d11',
    desc: 'Great for large groups, events, corporate outings, and weddings. Our 8-passenger carts keep everyone together comfortably.',
    features: ['Street Legal LSV', 'Premium Seating', 'Rear Facing Seats', 'Large Group Capacity', 'Free Delivery'],
  },
  'utility': {
    title: 'Utility Golf Carts',
    badge: 'Heavy Duty',
    img: 'https://images.squarespace-cdn.com/content/v1/69528d3bf3d8825d87ac54aa/757860bc-cce7-4a3d-9a80-7024f03bf0b3/tupianchuli.webp?format=1500w',
    categoryId: '2749293216e211f1a8e706d94fa19d11',
    desc: 'Versatile utility carts for work, events, and special purposes. High load capacity and commercial-grade build for demanding applications.',
    features: ['Cargo Bed', 'High Load Capacity', 'Commercial Grade', 'Heavy Duty Build', 'Free Delivery'],
  },
}

export default function CatalogCategory({ category }) {
  const data = categories[category]

  useEffect(() => {
    if (!document.getElementById('rentmy-script')) {
      const script = document.createElement('script')
      script.id = 'rentmy-script'
      script.src = 'https://s3.us-east-2.amazonaws.com/cdn.rentmy.co/embed/index.js'
      script.async = true
      document.body.appendChild(script)
    }
  }, [])

  if (!data) return null

  return (
    <>
      <section className="page-hero" style={{
        backgroundImage: `url('${data.img}')`,
        backgroundSize: 'cover', backgroundPosition: 'center',
      }}>
        <div className="page-hero-overlay" />
        <motion.div {...inView()} className="relative z-10 text-center text-white px-5 max-w-3xl mx-auto">
          <p className="text-blue-300 text-[11px] font-bold uppercase tracking-[0.2em] mb-4 flex items-center justify-center gap-2">
            <span className="w-6 h-px bg-blue-400/70" />{data.badge}<span className="w-6 h-px bg-blue-400/70" />
          </p>
          <h1 className="text-3xl md:text-5xl font-black mb-3">{data.title}</h1>
          <p className="text-white/60 text-sm md:text-base max-w-xl mx-auto leading-relaxed">{data.desc}</p>
        </motion.div>
      </section>

      <motion.section {...inView()} className="bg-white section-pad">
        <div className="container-xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <div className="relative overflow-hidden rounded-2xl shadow-lg aspect-[4/3]">
              <img src={data.img} alt={data.title} className="w-full h-full object-cover" loading="lazy" />
            </div>
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#2563EB] mb-4 flex items-center gap-2">
                <span className="w-5 h-px bg-[#2563EB]" />Features & Details
              </p>
              <h2 className="text-3xl md:text-4xl font-black text-[#0F172A] mb-5 leading-tight">{data.title}</h2>
              <p className="text-[#475569] leading-relaxed mb-7 text-sm">{data.desc}</p>
              <ul className="space-y-3 mb-8">
                {data.features.map(f => (
                  <li key={f} className="flex items-center gap-3">
                    <span className="w-5 h-5 rounded-full bg-green-50 flex items-center justify-center shrink-0">
                      <svg className="w-3 h-3 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M16.707 5.293a1 1 0 0 1 0 1.414l-8 8a1 1 0 0 1-1.414 0l-4-4a1 1 0 1 1 1.414-1.414L8 12.586l7.293-7.293a1 1 0 0 1 1.414 0z" />
                      </svg>
                    </span>
                    <span className="text-[#475569] text-sm">{f}</span>
                  </li>
                ))}
              </ul>
              <a href="tel:5614406440" className="btn-dark !rounded-xl !px-8">Call to Book: 561-440-6440</a>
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
              Browse available {data.title.toLowerCase()} and book directly below.
            </p>
          </div>
          <div id="rentmy-products-list" data-category={data.categoryId} />
        </div>
      </motion.section>

      <motion.section {...inView()} className="relative py-24 overflow-hidden"
        style={{ background: 'linear-gradient(135deg, #0F172A 0%, #1e3a6e 50%, #0F172A 100%)' }}>
        <div className="relative z-10 container-xl text-center">
          <h2 className="text-3xl md:text-4xl font-black text-white mb-4">Ready to Book Your {data.title}?</h2>
          <p className="text-white/50 mb-9 max-w-sm mx-auto leading-relaxed text-sm">
            Call us or browse our full inventory to find the perfect cart for your needs.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="tel:5614406440" className="btn-primary !py-3.5 !px-8 !rounded-xl">Call 561-440-6440</a>
            <Link to="/cart-rentals" className="btn-outline-white !py-3.5 !px-8 !rounded-xl">View All Carts →</Link>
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
