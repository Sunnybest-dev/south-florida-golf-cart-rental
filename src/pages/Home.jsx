import { Link } from 'react-router-dom'
import { useState, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useFadeIn, fadeUp, fadeUpStagger, fadeUpChild} from '../hooks/useAnimation'

const heroSlides = [
  {
    img: 'https://images.squarespace-cdn.com/content/v1/69528d3bf3d8825d87ac54aa/f65a19eb-0926-4bde-8c4e-46a6b6fabd71/Untitled+design+%2845%29.png?format=1500w',
    tag: "South Florida's #1 Golf Cart Rental",
    headline: ['Luxury Golf Cart Rentals', 'Delivered Anywhere', 'in South Florida'],
    sub: 'Explore Boca Raton, Delray Beach, and surrounding areas with clean, reliable, street-legal golf carts delivered right to your door.',
  },
  {
    img: 'https://images.squarespace-cdn.com/content/v1/69528d3bf3d8825d87ac54aa/ab4952a0-294c-4295-9f04-09f5c3b0efcd/boca-raton.jpg?format=1500w',
    tag: 'Premium Fleet · Street Legal · Delivered',
    headline: ['Explore South Florida', 'in Style &', 'Comfort'],
    sub: 'From weekend getaways to corporate events — we have the perfect cart for every occasion, delivered to your door.',
  },
  {
    img: 'https://images.squarespace-cdn.com/content/v1/69528d3bf3d8825d87ac54aa/f347c195-03dd-40d9-beab-5c5a036373de/LSV_Hero2.webp?format=1500w',
    tag: 'Serving Boca Raton & Surrounding Areas',
    headline: ['Your Premium', 'Golf Cart', 'Awaits'],
    sub: 'Professionally maintained, street-legal golf carts available for short-term, long-term, events, and weddings.',
  },
]

const cartCategories = [
  {
    title: '4 Passenger Cart',
    img: 'https://images.squarespace-cdn.com/content/v1/69528d3bf3d8825d87ac54aa/b4da217a-8af0-4fae-bd69-d250fffd205d/CD12767F-8B9E-4232-9CE6-BFBDFA5AA8AB.jpeg?format=500w',
    href: 'https://www.southfloridagolfcartrentals.com/catalog?category=ea54125d16e111f1a8e706d94fa19d11',
    passengers: 4,
    badge: 'Most Popular',
    badgeColor: '#2563EB',
    features: ['Street Legal', 'Bluetooth Audio', 'USB Charging'],
  },
  {
    title: '6 Passenger Cart',
    img: 'https://images.squarespace-cdn.com/content/v1/69528d3bf3d8825d87ac54aa/eab937f3-d5d4-4c53-9d8c-4d3652afb0c4/imgi_16_GC-Picture-48D.png?format=500w',
    href: 'https://www.southfloridagolfcartrentals.com/catalog?category=fdc15f9516e111f1a8e706d94fa19d11',
    passengers: 6,
    badge: 'Great for Families',
    badgeColor: '#059669',
    features: ['Street Legal', 'Extended Range', 'Canopy Top'],
  },
  {
    title: '8 Passenger Cart',
    img: 'https://images.squarespace-cdn.com/content/v1/69528d3bf3d8825d87ac54aa/d676f111-20a5-400f-bb91-107231af9db5/image+%284%29.png?format=500w',
    href: 'https://www.southfloridagolfcartrentals.com/catalog?category=05c740b916e211f1a8e706d94fa19d11',
    passengers: 8,
    badge: 'Perfect for Groups',
    badgeColor: '#7C3AED',
    features: ['Street Legal', 'Premium Seating', 'Rear Facing Seats'],
  },
  {
    title: 'Utility Carts',
    img: 'https://images.squarespace-cdn.com/content/v1/69528d3bf3d8825d87ac54aa/757860bc-cce7-4a3d-9a80-7024f03bf0b3/tupianchuli.webp?format=500w',
    href: 'https://www.southfloridagolfcartrentals.com/catalog?category=2749293216e211f1a8e706d94fa19d11',
    passengers: null,
    badge: 'Heavy Duty',
    badgeColor: '#D97706',
    features: ['Cargo Bed', 'High Load Capacity', 'Commercial Grade'],
  },
]

const stats = [
  { number: '500+', label: 'Happy Customers' },
  { number: '4', label: 'Service Areas' },
  { number: '4', label: 'Cart Categories' },
  { number: '100%', label: 'Street Legal' },
]

const whyItems = [
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6">
        <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
      </svg>
    ),
    title: 'Expert Maintained',
    desc: 'Every cart professionally inspected and serviced by in-house technicians before delivery.',
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6">
        <rect x="1" y="3" width="15" height="13" rx="2" /><path d="M16 8h4l3 3v5h-7V8z" />
        <circle cx="5.5" cy="18.5" r="2.5" /><circle cx="18.5" cy="18.5" r="2.5" />
      </svg>
    ),
    title: 'Delivered To You',
    desc: 'Clean, reliable, street-legal golf carts delivered right to your location anywhere in South Florida.',
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6">
        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" /><circle cx="12" cy="10" r="3" />
      </svg>
    ),
    title: 'Local Experts',
    desc: 'We know South Florida inside and out. From Boca Raton to Delray Beach, we cover it all.',
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6">
        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
      </svg>
    ),
    title: 'Premium Service',
    desc: 'Full-service company offering rentals, repairs, service, and sales across South Florida.',
  },
]

const reviews = [
  {
    name: 'Sarah M.',
    location: 'Delray Beach, FL',
    rating: 5,
    text: 'Absolutely amazing experience! The cart was spotless, delivered on time, and perfect for our beach weekend. Will definitely book again!',
    avatar: 'SM',
    color: '#2563EB',
  },
  {
    name: 'James R.',
    location: 'Boca Raton, FL',
    rating: 5,
    text: 'Best golf cart rental in South Florida by far. The 8-passenger cart was perfect for our family reunion. Professional team!',
    avatar: 'JR',
    color: '#059669',
  },
  {
    name: 'Lisa T.',
    location: 'Boynton Beach, FL',
    rating: 5,
    text: 'We rented for our wedding and it was a highlight of the day. Everyone loved it. Customer service was exceptional.',
    avatar: 'LT',
    color: '#7C3AED',
  },
]

function Stars({ count = 5 }) {
  return (
    <div className="flex items-center gap-0.5">
      {Array.from({ length: count }).map((_, i) => (
        <svg key={i} className="w-3.5 h-3.5 text-amber-400 fill-current" viewBox="0 0 20 20">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  )
}

// Framer section wrapper
function Section({ children, className = '' }) {
  const { ref, animate } = useFadeIn()
  return (
    <motion.section
      ref={ref}
      variants={fadeUp}
      initial="hidden"
      animate={animate}
      className={className}>
      {children}
    </motion.section>
  )
}

export default function Home() {
  const [slide, setSlide] = useState(0)
  const [dir, setDir] = useState(1)

  const goTo = useCallback((idx) => {
    setDir(idx > slide ? 1 : -1)
    setSlide(idx)
  }, [slide])

  const next = useCallback(() => goTo((slide + 1) % heroSlides.length), [slide, goTo])
  const prev = useCallback(() => goTo((slide - 1 + heroSlides.length) % heroSlides.length), [slide, goTo])

  // Auto-advance
  useEffect(() => {
    const id = setInterval(next, 6000)
    return () => clearInterval(id)
  }, [next])

  const fleetRef = useFadeIn()
  const statsRef = useFadeIn()
  const whyRef = useFadeIn()
  const rentalsRef = useFadeIn()
  const reviewsRef = useFadeIn()
  const ctaRef = useFadeIn()
  const inventoryRef = useFadeIn()

  const slideVariants = {
    enter: (d) => ({ opacity: 0, x: d > 0 ? 60 : -60 }),
    center: { opacity: 1, x: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
    exit: (d) => ({ opacity: 0, x: d > 0 ? -60 : 60, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } }),
  }

  return (
    <>
      {/* ── HERO CAROUSEL ─────────────────────────────────────────────── */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Background slides */}
        <AnimatePresence custom={dir} initial={false}>
          <motion.div
            key={slide}
            custom={dir}
            variants={{
              enter: (d) => ({ opacity: 0 }),
              center: { opacity: 1, transition: { duration: 0.9, ease: 'easeInOut' } },
              exit: { opacity: 0, transition: { duration: 0.6 } },
            }}
            initial="enter"
            animate="center"
            exit="exit"
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url('${heroSlides[slide].img}')` }}
          />
        </AnimatePresence>

        {/* Overlays */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#0F172A]/75 via-[#0F172A]/55 to-[#0F172A]/82 z-10" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0F172A]/35 via-transparent to-transparent z-10" />

        {/* Slide dots */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-30 flex items-center gap-2">
          {heroSlides.map((_, i) => (
            <button key={i} onClick={() => goTo(i)} aria-label={`Go to slide ${i + 1}`}
              className={`rounded-full transition-all duration-300 ${i === slide ? 'w-6 h-2 bg-white' : 'w-2 h-2 bg-white/40 hover:bg-white/70'}`} />
          ))}
        </div>

        {/* Content */}
        <div className="relative z-20 text-center text-white px-5 max-w-5xl mx-auto pt-20 w-full">
          <AnimatePresence mode="wait" custom={dir}>
            <motion.div
              key={slide}
              custom={dir}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
            >
              <p className="text-blue-300 text-[11px] font-bold uppercase tracking-[0.2em] mb-4 flex items-center justify-center gap-2">
                <span className="w-6 h-px bg-blue-400/70" />
                {heroSlides[slide].tag}
                <span className="w-6 h-px bg-blue-400/70" />
              </p>
              <h1 className="text-3xl md:text-5xl font-black leading-[1.05] mb-6 tracking-tight">
                {heroSlides[slide].headline.map((line, i) => (
                  <span key={i} className="block">{line}</span>
                ))}
              </h1>
              <p className="text-white/60 text-sm md:text-base max-w-2xl mx-auto mb-10 leading-relaxed">
                {heroSlides[slide].sub}
              </p>
            </motion.div>
          </AnimatePresence>

          <div className="flex flex-wrap gap-4 justify-center">
            <Link to="/cart-rentals" className="btn-primary !py-4 !px-8 !text-sm !rounded-xl">
              View Available Carts →
            </Link>
            <a href="tel:5614406440" className="btn-outline-white !py-4 !px-8 !text-sm !rounded-xl">
              Call 561-440-6440
            </a>
          </div>

          {/* Trust bar */}
          <div className="mt-12 flex flex-wrap items-center justify-center gap-x-7 gap-y-3 text-white/55 text-[11px] uppercase tracking-widest font-medium">
            {['100% Street Legal', 'Free Delivery', 'Expert Maintained', '500+ 5-Star Reviews'].map((item, i) => (
              <span key={item} className="flex items-center gap-1.5">
                {i === 3
                  ? <svg className="w-3 h-3 text-amber-400 fill-current" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>
                  : <svg className="w-3 h-3 text-green-400" fill="currentColor" viewBox="0 0 20 20"><path d="M16.707 5.293a1 1 0 0 1 0 1.414l-8 8a1 1 0 0 1-1.414 0l-4-4a1 1 0 1 1 1.414-1.414L8 12.586l7.293-7.293a1 1 0 0 1 1.414 0z" /></svg>
                }
                {item}
              </span>
            ))}
          </div>
        </div>

      </section>

      {/* ── FLEET SECTION ──────────────────────────────────────────────── */}
      <motion.section
        ref={fleetRef.ref} variants={fadeUp} initial="hidden" animate={fleetRef.animate}
        className="bg-[#F8F6F2] py-20 md:py-28">
        <div className="max-w-[1400px] mx-auto px-5 md:px-8">
          <div className="text-center mb-14">
            <p className="section-tag justify-center">Our Fleet</p>
            <h2 className="text-4xl md:text-5xl font-black text-[#0F172A] mb-4">
              South Florida Golf Cart Rentals
            </h2>
            <p className="text-[#64748B] max-w-xl mx-auto leading-relaxed text-[15px]">
              Choose from our premium fleet of street-legal golf carts. All vehicles are professionally maintained and delivered to your location.
            </p>
          </div>

          <motion.div
            variants={fadeUpStagger} initial="hidden" animate={fleetRef.animate}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {cartCategories.map((cart) => (
              <motion.div key={cart.title} variants={fadeUpChild}
                className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100/80 card-hover group cursor-pointer">
                <div className="relative aspect-[4/3] overflow-hidden bg-gray-50">
                  <img src={cart.img} alt={cart.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    loading="lazy" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />
                  <span className="absolute top-3 left-3 text-white text-[10px] font-bold px-3 py-1 rounded-full"
                    style={{ backgroundColor: cart.badgeColor }}>
                    {cart.badge}
                  </span>
                  {cart.passengers && (
                    <span className="absolute bottom-3 right-3 bg-white/92 backdrop-blur-sm text-[#0F172A] text-[10px] font-bold px-2.5 py-1.5 rounded-full flex items-center gap-1.5">
                      <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M9 6a3 3 0 1 1-6 0 3 3 0 0 1 6 0zm8 0a3 3 0 1 1-6 0 3 3 0 0 1 6 0zM0 16a6 6 0 0 1 12 0H0zm14 0a6 6 0 0 1 12 0H14z" />
                      </svg>
                      {cart.passengers} Passengers
                    </span>
                  )}
                </div>
                <div className="p-5">
                  <h3 className="font-bold text-[#0F172A] text-base mb-3">{cart.title}</h3>
                  <div className="flex flex-col gap-1.5 mb-5">
                    {cart.features.map(f => (
                      <span key={f} className="flex items-center gap-2 text-[#64748B] text-xs">
                        <svg className="w-3.5 h-3.5 text-[#2563EB] shrink-0" fill="currentColor" viewBox="0 0 20 20">
                          <path d="M16.707 5.293a1 1 0 0 1 0 1.414l-8 8a1 1 0 0 1-1.414 0l-4-4a1 1 0 1 1 1.414-1.414L8 12.586l7.293-7.293a1 1 0 0 1 1.414 0z" />
                        </svg>
                        {f}
                      </span>
                    ))}
                  </div>
                  <a href={cart.href} target="_blank" rel="noreferrer"
                    className="btn-primary w-full justify-center !py-3 !text-xs !rounded-xl">
                    Reserve Now
                  </a>
                </div>
              </motion.div>
            ))}
          </motion.div>

          <div className="text-center mt-10">
            <Link to="/cart-rentals" className="btn-dark !rounded-xl !px-8">
              View Full Inventory →
            </Link>
          </div>
        </div>
      </motion.section>

      {/* ── STATS ──────────────────────────────────────────────────────── */}
      <motion.section
        ref={statsRef.ref} variants={fadeUp} initial="hidden" animate={statsRef.animate}
        className="relative py-20 overflow-hidden"
        style={{ background: 'linear-gradient(135deg, #0F172A 0%, #1e3a6e 50%, #0F172A 100%)' }}>
        <div className="absolute inset-0 opacity-10"
          style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '40px 40px' }} />
        <div className="relative z-10 max-w-[1400px] mx-auto px-5 md:px-8">
          <motion.div
            variants={fadeUpStagger} initial="hidden" animate={statsRef.animate}
            className="grid grid-cols-2 md:grid-cols-4 gap-10">
            {stats.map((s) => (
              <motion.div key={s.label} variants={fadeUpChild} className="text-center group">
                <div className="text-4xl md:text-5xl font-black text-white mb-2 transition-transform duration-300 group-hover:scale-110">
                  {s.number}
                </div>
                <div className="text-blue-300 text-xs uppercase tracking-[0.15em] font-semibold">{s.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </motion.section>

      {/* ── WHY CHOOSE US ──────────────────────────────────────────────── */}
      <motion.section
        ref={whyRef.ref} variants={fadeUp} initial="hidden" animate={whyRef.animate}
        className="bg-white py-20 md:py-28">
        <div className="max-w-[1400px] mx-auto px-5 md:px-8">
          <div className="text-center mb-14">
            <p className="section-tag justify-center">Why Choose Us</p>
            <h2 className="text-4xl md:text-5xl font-black text-[#0F172A] mb-4">
              Premium Service. Local Expertise. Unmatched Style.
            </h2>
            <p className="text-[#64748B] max-w-xl mx-auto leading-relaxed text-[15px]">
              We go beyond basic rentals to deliver a premium experience backed by South Florida's most trusted golf cart company.
            </p>
          </div>
          <motion.div
            variants={fadeUpStagger} initial="hidden" animate={whyRef.animate}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {whyItems.map((item) => (
              <motion.div key={item.title} variants={fadeUpChild}
                className="group relative bg-[#F8F6F2] rounded-2xl p-7 border border-gray-100 card-hover overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-0.5 bg-gradient-to-r from-[#2563EB] to-cyan-400 scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
                <div className="w-12 h-12 bg-[#2563EB]/10 text-[#2563EB] rounded-xl flex items-center justify-center mb-5 group-hover:bg-[#2563EB] group-hover:text-white transition-colors duration-300">
                  {item.icon}
                </div>
                <h4 className="font-bold text-[#0F172A] text-base mb-2">{item.title}</h4>
                <p className="text-[#64748B] text-sm leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </motion.section>

      {/* ── SHORT & LONG TERM ──────────────────────────────────────────── */}
      <motion.section
        ref={rentalsRef.ref} variants={fadeUp} initial="hidden" animate={rentalsRef.animate}
        className="bg-[#F8F6F2] py-20 md:py-28">
        <div className="max-w-[1400px] mx-auto px-5 md:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <div>
              <p className="section-tag">Flexible Rentals</p>
              <h2 className="text-4xl md:text-5xl font-black text-[#0F172A] mb-6 leading-tight">
                Short-Term &amp;<br />Long-Term Rentals
              </h2>
              <p className="text-[#64748B] leading-relaxed mb-5 text-[15px]">
                Whether you need a cart for a weekend getaway, a corporate event, a wedding, or an extended stay, we have flexible rental options to fit your needs and schedule.
              </p>
              <p className="text-[#64748B] leading-relaxed mb-8 text-[15px]">
                Every rental cart is professionally inspected and serviced by our in-house technicians before delivery — so you can enjoy your event or stay without breakdowns or surprises.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 mb-10">
                {[{ label: 'Weekend Rentals', icon: '🏖️' }, { label: 'Event Rentals', icon: '🎉' }, { label: 'Long-Term', icon: '📅' }].map(item => (
                  <div key={item.label} className="flex items-center gap-2.5 bg-white rounded-xl px-4 py-3 border border-gray-100 text-sm font-semibold text-[#0F172A]">
                    <span>{item.icon}</span>{item.label}
                  </div>
                ))}
              </div>
              <Link to="/cart-rentals" className="btn-dark !rounded-xl !px-8">View Inventory →</Link>
            </div>
            <div className="relative">
              <div className="absolute -inset-4 bg-gradient-to-br from-[#2563EB]/10 to-cyan-400/10 rounded-3xl" />
              <img
                src="https://images.squarespace-cdn.com/content/v1/69528d3bf3d8825d87ac54aa/5fbd9aa6-e36f-4426-8c75-95b82f551ad5/GoldCruiser5.png?format=750w"
                alt="Golf Cart Rental"
                className="relative rounded-2xl w-full object-cover shadow-2xl shadow-black/10"
                loading="lazy" />
              <div className="absolute -bottom-5 -left-5 bg-white rounded-2xl shadow-2xl shadow-black/10 p-4 border border-gray-100">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-green-50 rounded-xl flex items-center justify-center">
                    <svg className="w-5 h-5 text-green-600" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <div>
                    <div className="font-bold text-[#0F172A] text-sm">Fully Insured</div>
                    <div className="text-[#64748B] text-xs">Street Legal & Ready</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </motion.section>

      {/* ── REVIEWS ────────────────────────────────────────────────────── */}
      <motion.section
        ref={reviewsRef.ref} variants={fadeUp} initial="hidden" animate={reviewsRef.animate}
        className="bg-white py-20 md:py-28">
        <div className="max-w-[1400px] mx-auto px-5 md:px-8">
          <div className="text-center mb-14">
            <p className="section-tag justify-center">Customer Reviews</p>
            <h2 className="text-4xl md:text-5xl font-black text-[#0F172A] mb-4">
              Trusted by Hundreds Across South Florida
            </h2>
            <div className="flex items-center justify-center gap-2 mt-4">
              <Stars />
              <span className="font-bold text-[#0F172A]">5.0</span>
              <span className="text-[#64748B] text-sm">· 500+ Reviews</span>
              <span className="ml-2 text-sm font-medium text-[#64748B] flex items-center gap-1">
                <svg className="w-4 h-4" viewBox="0 0 48 48">
                  <path fill="#4285F4" d="M44.5 20H24v8.5h11.8C34.7 33.9 30 37 24 37c-7.2 0-13-5.8-13-13s5.8-13 13-13c3.1 0 5.9 1.1 8.1 2.9l6.4-6.4C34.6 4.1 29.6 2 24 2 11.8 2 2 11.8 2 24s9.8 22 22 22c11 0 21-8 21-22 0-1.3-.2-2.7-.5-4z" />
                </svg>
                Google Reviews
              </span>
            </div>
          </div>
          <motion.div
            variants={fadeUpStagger} initial="hidden" animate={reviewsRef.animate}
            className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {reviews.map((r) => (
              <motion.div key={r.name} variants={fadeUpChild}
                className="bg-[#F8F6F2] rounded-2xl p-7 border border-gray-100 card-hover">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-11 h-11 rounded-full flex items-center justify-center text-white text-sm font-bold shrink-0"
                      style={{ backgroundColor: r.color }}>
                      {r.avatar}
                    </div>
                    <div>
                      <div className="font-bold text-[#0F172A] text-sm">{r.name}</div>
                      <div className="text-[#64748B] text-xs">{r.location}</div>
                    </div>
                  </div>
                  <svg className="w-5 h-5 shrink-0" viewBox="0 0 48 48">
                    <path fill="#4285F4" d="M44.5 20H24v8.5h11.8C34.7 33.9 30 37 24 37c-7.2 0-13-5.8-13-13s5.8-13 13-13c3.1 0 5.9 1.1 8.1 2.9l6.4-6.4C34.6 4.1 29.6 2 24 2 11.8 2 2 11.8 2 24s9.8 22 22 22c11 0 21-8 21-22 0-1.3-.2-2.7-.5-4z" />
                  </svg>
                </div>
                <Stars count={r.rating} />
                <p className="text-[#64748B] text-sm leading-relaxed mt-4 italic">"{r.text}"</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </motion.section>

      {/* ── CTA BANNER ─────────────────────────────────────────────────── */}
      <motion.section
        ref={ctaRef.ref} variants={fadeUp} initial="hidden" animate={ctaRef.animate}
        className="relative py-28 flex items-center justify-center overflow-hidden"
        style={{
          backgroundImage: `url('https://images.squarespace-cdn.com/content/v1/69528d3bf3d8825d87ac54aa/ab4952a0-294c-4295-9f04-09f5c3b0efcd/boca-raton.jpg?format=1500w')`,
          backgroundSize: 'cover', backgroundPosition: 'center',
        }}>
        <div className="absolute inset-0 bg-gradient-to-b from-[#0F172A]/75 to-[#0F172A]/90" />
        <div className="relative z-10 text-center text-white px-5 max-w-2xl mx-auto">
          <p className="text-blue-300 text-[11px] font-bold uppercase tracking-[0.2em] mb-5">Ready to Explore?</p>
          <h2 className="text-4xl md:text-5xl font-black mb-5 leading-tight">
            Ready to Explore<br />South Florida?
          </h2>
          <p className="text-white/65 mb-10 leading-relaxed text-[15px]">
            Book your premium golf cart rental today and discover why we're South Florida's most trusted rental service.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/cart-rentals" className="btn-primary !py-4 !px-8 !rounded-xl">Book Your Cart →</Link>
            <a href="tel:5614406440" className="btn-outline-white !py-4 !px-8 !rounded-xl">Call 561-440-6440</a>
          </div>
        </div>
      </motion.section>

      {/* ── INVENTORY WIDGET ───────────────────────────────────────────── */}
      <motion.section
        ref={inventoryRef.ref} variants={fadeUp} initial="hidden" animate={inventoryRef.animate}
        className="bg-[#F8F6F2] py-20 pb-28 lg:pb-20">
        <div className="max-w-[1400px] mx-auto px-5 md:px-8">
          <div className="text-center mb-12">
            <p className="section-tag justify-center">Live Inventory</p>
            <h2 className="text-4xl font-black text-[#0F172A]">Browse Our Inventory</h2>
          </div>
          <div id="rentmy-products-list" />
        </div>
      </motion.section>

      {/* ── MOBILE STICKY CTA ──────────────────────────────────────────── */}
      <div className="fixed bottom-0 left-0 right-0 z-40 lg:hidden">
        <div className="bg-white/96 backdrop-blur-xl border-t border-gray-200/80 px-4 py-3 flex gap-3 shadow-2xl">
          <a href="tel:5614406440" className="flex-1 btn-dark !rounded-xl !py-3.5 justify-center !text-sm">
            📞 Call Now
          </a>
          <Link to="/cart-rentals" className="flex-1 btn-primary !rounded-xl !py-3.5 justify-center !text-sm">
            Book Now →
          </Link>
        </div>
      </div>
    </>
  )
}
