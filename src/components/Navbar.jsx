import { useState, useEffect, useRef } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'

const cartRentalsLinks = [
  { label: 'All Inventories', to: '/cart-rentals' },
  { label: '4 Passenger Carts', to: '/catalog/4-passenger' },
  { label: '6 Passenger Carts', to: '/catalog/6-passenger' },
  { label: '8 Passenger Carts', to: '/catalog/8-passenger' },
  { label: 'Utility Carts', to: '/catalog/utility' },
]

const serviceAreaLinks = [
  { label: 'All Areas', to: '/service-areas' },
  { label: 'Delray Beach', to: '/golf-cart-rentals-in-delray-beach-fl' },
  { label: 'Boynton Beach', to: '/golf-cart-rentals-in-boynton-beach-fl' },
  { label: 'Deerfield Beach', to: '/golf-cart-rentals-in-deerfield-beach-fl' },
  { label: 'Pompano Beach', to: '/golf-cart-rentals-in-pompano-beach-fl' },
]

const resourceLinks = [
  { label: 'Best Ways To Get Around Delray Beach', to: '/best-ways-to-get-around-delray-beach' },
  { label: 'Golf Cart Rentals For Weddings', to: '/golf-cart-rentals-for-weddings-in-south-florida' },
  { label: 'Street Legal Golf Cart Laws', to: '/street-legal-golf-cart-laws-in-florida' },
  { label: 'Delray Beach Vacation Guide', to: '/delray-beach-vacation-transportation-guide' },
  { label: 'Golf Cart Rentals for Events', to: '/golf-cart-rentals-for-events' },
]

const Chevron = ({ open }) => (
  <svg className={`w-3 h-3 shrink-0 transition-transform duration-200 ${open ? 'rotate-180' : ''}`}
    viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M2 4l4 4 4-4" />
  </svg>
)

function DropdownItem({ item, onClose }) {
  const cls = 'flex items-center px-5 py-2.5 text-[15px] font-bold tracking-wide text-gray-700 hover:text-[#2563EB] hover:bg-blue-50/60 transition-colors rounded-lg mx-1'
  return item.href
    ? <a href={item.href} target="_blank" rel="noreferrer" className={cls} onClick={onClose}>{item.label}</a>
    : <Link to={item.to} className={cls} onClick={onClose}>{item.label}</Link>
}

function DropdownMenu({ items, onClose }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: -8, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -6, scale: 0.97 }}
      transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
      className="absolute top-full left-1/2 -translate-x-1/2 bg-white rounded-2xl shadow-2xl shadow-black/10 border border-gray-100 min-w-[240px] py-2 z-50"
      style={{ marginTop: 0 }}>
      <div className="absolute -top-3 left-0 right-0 h-3" />
      {items.map(item => <DropdownItem key={item.label} item={item} onClose={onClose} />)}
    </motion.div>
  )
}

function NavDropdown({ label, items, isGlass, onClose }) {
  const [open, setOpen] = useState(false)
  const ref = useRef(null)
  const timerRef = useRef(null)
  const show = () => { clearTimeout(timerRef.current); setOpen(true) }
  const hide = () => { timerRef.current = setTimeout(() => setOpen(false), 120) }

  useEffect(() => {
    const handler = (e) => { if (ref.current && !ref.current.contains(e.target)) setOpen(false) }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [])

  const btnCls = `flex flex-row items-center gap-1 px-2 py-2 rounded-lg whitespace-nowrap transition-colors text-[14px] font-bold leading-none ${isGlass ? 'nav-glass' : 'nav-dark'}`

  return (
    <div ref={ref} className="relative" onMouseEnter={show} onMouseLeave={hide}>
      <button onClick={() => setOpen(p => !p)} className={btnCls}>
        <span className="whitespace-nowrap">{label}</span>
        <Chevron open={open} />
      </button>
      <AnimatePresence>
        {open && <DropdownMenu items={items} onClose={() => { setOpen(false); onClose() }} />}
      </AnimatePresence>
    </div>
  )
}

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [mobileExpanded, setMobileExpanded] = useState(null)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const closeAll = () => { setMobileOpen(false); setMobileExpanded(null) }
  const isGlass = !scrolled && !mobileOpen
  const navBg = scrolled || mobileOpen ? 'glass-white shadow-md' : 'glass'

  const dropdowns = [
    { key: 'carts', label: 'Cart Rentals', items: cartRentalsLinks },
    { key: 'areas', label: 'Service Areas', items: serviceAreaLinks },
    { key: 'resources', label: 'Resources', items: resourceLinks },
  ]

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${navBg}`}>
      <div className="max-w-[1400px] mx-auto px-5 md:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">

          {/* Logo */}
          <Link to="/" onClick={closeAll} className="shrink-0">
            <img
              src="https://images.squarespace-cdn.com/content/v1/69528d3bf3d8825d87ac54aa/16bc9d17-30e3-401b-820e-9855525bf935/imgi_26_newsouthsf-01-scaled.png?format=300w"
              alt="South Florida Golf Cart Rentals"
              className={`h-10 md:h-12 object-contain transition-all duration-300 ${isGlass ? 'brightness-0 invert' : ''}`}
            />
          </Link>

          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center gap-1">
            <NavLink to="/" end onClick={closeAll}
              className={({ isActive }) =>
                `nav-link text-[15px] font-bold tracking-normal transition-colors inline-block px-2 py-2 rounded-lg whitespace-nowrap ${isActive ? 'nav-active' : isGlass ? 'nav-glass' : 'nav-dark'}`}>
              Home
            </NavLink>

            {dropdowns.map(({ key, label, items }) => (
              <NavDropdown key={key} label={label} items={items} isGlass={isGlass} onClose={closeAll} />
            ))}

            {['About', 'Services', 'Blog'].map(label => (
              <NavLink key={label} to={`/${label.toLowerCase()}`} onClick={closeAll}
                className={({ isActive }) =>
                  `nav-link text-[15px] font-bold tracking-normal transition-colors inline-block px-2 py-2 rounded-lg whitespace-nowrap ${isActive ? 'nav-active' : isGlass ? 'nav-glass' : 'nav-dark'}`}>
                {label}
              </NavLink>
            ))}
          </nav>

          {/* Desktop right */}
          <div className="hidden lg:flex items-center gap-3">
            <a href="https://www.facebook.com/profile.php?id=61580224631825" target="_blank" rel="noreferrer"
              aria-label="Facebook"
              className={`nav-link transition-colors ${isGlass ? 'nav-glass' : 'nav-dark'}`}>
              <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current">
                <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
              </svg>
            </a>
            <a href="https://www.instagram.com/southfloridagolfcartrentals" target="_blank" rel="noreferrer"
              aria-label="Instagram"
              className={`nav-link transition-colors ${isGlass ? 'nav-glass' : 'nav-dark'}`}>
              <svg viewBox="0 0 24 24" className="w-4 h-4 fill-none stroke-current" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="2" width="20" height="20" rx="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" />
              </svg>
            </a>
            <a href="tel:5614406440"
              className={`nav-link text-[14px] font-bold tracking-normal transition-colors whitespace-nowrap ${isGlass ? 'nav-glass' : 'nav-dark'}`}>
              561-440-6440
            </a>
            <Link to="/booking" onClick={closeAll} className="btn-primary !py-2.5 !px-5 !text-[13px] !rounded-lg">
              Book Now
            </Link>
          </div>

          {/* Mobile hamburger */}
          <div className="lg:hidden flex items-center gap-2">
            <a href="tel:5614406440"
              className={`nav-link text-xs font-bold hidden sm:block ${isGlass ? 'nav-glass' : 'nav-dark'}`}>
              561-440-6440
            </a>
            <Link to="/cart-rentals" onClick={closeAll}
              className="btn-primary !py-2 !px-3 !text-[11px] !rounded-lg sm:hidden">
              Book
            </Link>
            <button className="w-10 h-10 flex flex-col items-center justify-center gap-[5px] rounded-xl"
              onClick={() => setMobileOpen(p => !p)} aria-label="Menu">
              <span className={`block w-5 h-0.5 transition-all duration-300 ${isGlass ? 'bg-white' : 'bg-[#0F172A]'} ${mobileOpen ? 'rotate-45 translate-y-[7px]' : ''}`} />
              <span className={`block w-5 h-0.5 transition-all duration-300 ${isGlass ? 'bg-white' : 'bg-[#0F172A]'} ${mobileOpen ? 'opacity-0' : ''}`} />
              <span className={`block w-5 h-0.5 transition-all duration-300 ${isGlass ? 'bg-white' : 'bg-[#0F172A]'} ${mobileOpen ? '-rotate-45 -translate-y-[7px]' : ''}`} />
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="lg:hidden bg-white overflow-hidden">
            <nav className="flex flex-col border-t border-gray-100 overflow-y-auto max-h-[80vh]">
              <NavLink to="/" end
                className="px-6 py-4 text-[15px] font-bold tracking-wide text-[#0F172A] border-b border-gray-50 hover:text-[#2563EB] hover:bg-blue-50/30 transition-colors"
                onClick={closeAll}>Home</NavLink>

              {dropdowns.map(({ key, label, items }) => (
                <div key={key} className="border-b border-gray-50">
                  <button
                    onClick={() => setMobileExpanded(mobileExpanded === key ? null : key)}
                    className="w-full flex items-center justify-between px-4 py-4 text-[13px] font-bold tracking-wide text-[#0F172A] hover:bg-blue-50/30 transition-colors">
                    {label}
                    <Chevron open={mobileExpanded === key} />
                  </button>
                  <AnimatePresence>
                    {mobileExpanded === key && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25 }}
                        className="overflow-hidden bg-[#F8F6F2]">
                        {items.map(item => item.href
                          ? <a key={item.label} href={item.href} target="_blank" rel="noreferrer"
                              className="block px-10 py-3 text-[15px] font-bold tracking-wide text-gray-600 hover:text-[#2563EB] transition-colors"
                              onClick={closeAll}>{item.label}</a>
                          : <Link key={item.label} to={item.to}
                              className="block px-10 py-3 text-[15px] font-bold tracking-wide text-gray-600 hover:text-[#2563EB] transition-colors"
                              onClick={closeAll}>{item.label}</Link>
                        )}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}

              {['About', 'Services', 'Blog'].map(label => (
                <NavLink key={label} to={`/${label.toLowerCase()}`}
                  className="px-6 py-4 text-[15px] font-bold tracking-wide text-[#0F172A] border-b border-gray-50 hover:text-[#2563EB] hover:bg-blue-50/30 transition-colors"
                  onClick={closeAll}>{label}</NavLink>
              ))}

              <div className="p-5 flex gap-3">
                <a href="https://www.facebook.com/profile.php?id=61580224631825" target="_blank" rel="noreferrer"
                  className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center text-gray-600 hover:text-[#2563EB] hover:border-[#2563EB] transition-colors">
                  <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current">
                    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                  </svg>
                </a>
                <a href="https://www.instagram.com/southfloridagolfcartrentals" target="_blank" rel="noreferrer"
                  className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center text-gray-600 hover:text-[#2563EB] hover:border-[#2563EB] transition-colors">
                  <svg viewBox="0 0 24 24" className="w-4 h-4 fill-none stroke-current" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="2" y="2" width="20" height="20" rx="5" />
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                    <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" />
                  </svg>
                </a>
              </div>
              <div className="px-5 pb-6">
                <Link to="/booking" className="btn-primary w-full !rounded-xl justify-center" onClick={closeAll}>
                  Book Now →
                </Link>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
