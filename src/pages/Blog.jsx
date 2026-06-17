import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { blogPosts } from '../data/blogPosts'
import { fadeUpChild, inView, inViewStagger } from '../hooks/useAnimation'

function CategoryPill({ label }) {
  return (
    <span className="text-[10px] font-bold uppercase tracking-[0.15em] text-[#2563EB] bg-blue-50 px-2.5 py-1 rounded-full">
      {label}
    </span>
  )
}

function ArrowIcon() {
  return (
    <svg className="w-3 h-3 transition-transform group-hover:translate-x-0.5" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
      <path d="M5 12h14M12 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export default function Blog() {
  const [featured, ...rest] = blogPosts

  return (
    <>
      {/* ── HERO ──────────────────────────────────────────────────────── */}
      <section
        className="page-hero"
        style={{
          backgroundImage: `url('https://images.squarespace-cdn.com/content/v1/69528d3bf3d8825d87ac54aa/f347c195-03dd-40d9-beab-5c5a036373de/LSV_Hero2.webp?format=1500w')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="page-hero-overlay" />
        <motion.div {...inView()}
          className="relative z-10 text-center text-white px-5 max-w-2xl mx-auto">
          <p className="text-blue-300 text-[11px] font-bold uppercase tracking-[0.2em] mb-4 flex items-center justify-center gap-2">
            <span className="w-6 h-px bg-blue-400/70" />Insights &amp; Guides<span className="w-6 h-px bg-blue-400/70" />
          </p>
          <h1 className="text-3xl md:text-5xl font-black mb-3">Blog</h1>
          <p className="text-white/60 text-sm md:text-base max-w-md mx-auto leading-relaxed">
            Ride smarter, safer, and in style across South Florida.
          </p>
        </motion.div>
      </section>

      {/* ── FEATURED POST ─────────────────────────────────────────────── */}
      {featured && (
        <section className="bg-white py-14 md:py-18">
          <div className="container-xl">
            <motion.div {...inView()}>
              <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#2563EB] mb-5 flex items-center gap-2">
                <span className="w-5 h-px bg-[#2563EB]" />Featured Post
              </p>
              <Link to={`/blog/${featured.slug}`}
                className="group grid grid-cols-1 lg:grid-cols-2 gap-0 rounded-2xl overflow-hidden border border-black/5 shadow-lg shadow-black/5 hover:shadow-xl hover:shadow-black/8 transition-all duration-300">
                <div className="aspect-[3/2] lg:aspect-auto overflow-hidden bg-gray-100">
                  <img src={featured.image} alt={featured.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy" />
                </div>
                <div className="bg-[#F8F6F2] p-7 md:p-10 flex flex-col justify-center">
                  <div className="flex items-center gap-2.5 mb-3">
                    <CategoryPill label={featured.category} />
                    <span className="text-[#94a3b8] text-xs">{featured.date}</span>
                  </div>
                  <h2 className="text-xl md:text-2xl font-black text-[#0F172A] mb-3 leading-snug group-hover:text-[#2563EB] transition-colors">
                    {featured.title}
                  </h2>
                  <p className="text-[#64748B] text-xs leading-relaxed mb-5">{featured.excerpt}</p>
                  <span className="inline-flex items-center gap-2 text-[#2563EB] text-xs font-bold uppercase tracking-widest">
                    Read Article <ArrowIcon />
                  </span>
                </div>
              </Link>
            </motion.div>
          </div>
        </section>
      )}

      {/* ── GRID ──────────────────────────────────────────────────────── */}
      {rest.length > 0 && (
        <section className="bg-[#F8F6F2] py-14 md:py-20">
          <div className="container-xl">
            <motion.div {...inView()}>
              <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#2563EB] mb-7 flex items-center gap-2">
                <span className="w-5 h-px bg-[#2563EB]" />All Posts
              </p>
            </motion.div>
            <motion.div {...inViewStagger()}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {rest.map((post) => (
                <motion.article key={post.id} variants={fadeUpChild}
                  className="bg-white rounded-2xl overflow-hidden border border-black/5 shadow-sm card-hover group">
                  <Link to={`/blog/${post.slug}`}>
                    <div className="aspect-[16/9] overflow-hidden bg-gray-100">
                      <img src={post.image} alt={post.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        loading="lazy" />
                    </div>
                  </Link>
                  <div className="p-5">
                    <div className="flex items-center gap-2 mb-2.5">
                      <CategoryPill label={post.category} />
                      <span className="text-[#94a3b8] text-[11px]">{post.date}</span>
                    </div>
                    <Link to={`/blog/${post.slug}`}>
                      <h2 className="font-bold text-[#0F172A] text-sm mb-2 leading-snug group-hover:text-[#2563EB] transition-colors line-clamp-2">
                        {post.title}
                      </h2>
                    </Link>
                    <p className="text-[#64748B] text-xs leading-relaxed mb-4 line-clamp-2">{post.excerpt}</p>
                    <Link to={`/blog/${post.slug}`}
                      className="inline-flex items-center gap-1.5 text-[11px] font-bold text-[#0F172A] uppercase tracking-widest hover:text-[#2563EB] transition-colors">
                      Read More <ArrowIcon />
                    </Link>
                  </div>
                </motion.article>
              ))}
            </motion.div>
          </div>
        </section>
      )}

      {/* ── CTA ───────────────────────────────────────────────────────── */}
      <motion.section {...inView()}
        className="relative py-24 overflow-hidden"
        style={{ background: 'linear-gradient(135deg, #0F172A 0%, #1e3a6e 50%, #0F172A 100%)' }}>
        <div className="absolute inset-0 opacity-8"
          style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '40px 40px' }} />
        <div className="relative z-10 container-xl text-center">
          <p className="text-blue-300 text-[11px] font-bold uppercase tracking-[0.2em] mb-5 flex items-center justify-center gap-2">
            <span className="w-5 h-px bg-blue-400/70" />Ready to Ride?<span className="w-5 h-px bg-blue-400/70" />
          </p>
          <h2 className="text-3xl md:text-4xl font-black text-white mb-4 leading-tight">
            Experience South Florida by Golf Cart
          </h2>
          <p className="text-white/50 mb-9 max-w-sm mx-auto leading-relaxed text-sm">
            Book your premium golf cart today and start creating memories.
          </p>
          <Link to="/cart-rentals" className="btn-primary !py-3.5 !px-10 !rounded-xl">
            View Cart Rentals →
          </Link>
        </div>
      </motion.section>

      {/* ── MOBILE STICKY CTA ─────────────────────────────────────────── */}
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
