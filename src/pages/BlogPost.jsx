import { useParams, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { blogPosts } from '../data/blogPosts'
import { fadeUpChild, inView, inViewStagger } from '../hooks/useAnimation'

export default function BlogPost() {
  const { slug } = useParams()
  const post = blogPosts.find((p) => p.slug === slug)

  if (!post) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center bg-[#F8F6F2]">
        <div className="text-center px-5">
          <div className="text-5xl mb-5">🏌️</div>
          <h1 className="text-2xl font-black text-[#0F172A] mb-3">Post Not Found</h1>
          <p className="text-[#64748B] mb-6 text-sm">The article you're looking for doesn't exist or has been moved.</p>
          <Link to="/blog" className="btn-primary !rounded-xl">← Back to Blog</Link>
        </div>
      </div>
    )
  }

  const related = blogPosts.filter((p) => p.id !== post.id).slice(0, 3)

  return (
    <>
      {/* ── HERO ──────────────────────────────────────────────────────── */}
      <section className="relative min-h-[55vh] flex items-end overflow-hidden" style={{
        backgroundImage: `url('${post.image}')`,
        backgroundSize: 'cover', backgroundPosition: 'center',
      }}>
        <div className="absolute inset-0 bg-gradient-to-b from-[#0F172A]/25 via-[#0F172A]/55 to-[#0F172A]/88" />
        <motion.div {...inView()} className="relative z-10 container-xl pb-12 pt-24 w-full">
          <div className="max-w-3xl">
            <div className="flex items-center gap-3 mb-4">
              <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-white bg-white/15 backdrop-blur-sm border border-white/20 px-3 py-1.5 rounded-full">
                {post.category}
              </span>
              <span className="text-white/45 text-xs">{post.date}</span>
            </div>
            <h1 className="text-2xl md:text-3xl lg:text-4xl font-black text-white leading-tight">{post.title}</h1>
          </div>
        </motion.div>
      </section>

      {/* ── ARTICLE ───────────────────────────────────────────────────── */}
      <motion.section {...inView()} className="bg-white py-14 md:py-20">
        <div className="max-w-2xl mx-auto px-5 md:px-8">
          <Link to="/blog"
            className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-widest text-[#64748B] hover:text-[#2563EB] transition-colors mb-10">
            <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M19 12H5M12 5l-7 7 7 7" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            Back to Blog
          </Link>

          <div className="prose-luxury" dangerouslySetInnerHTML={{ __html: post.content }} />

          <div className="mt-12 rounded-2xl overflow-hidden"
            style={{ background: 'linear-gradient(135deg, #0F172A 0%, #1e3a6e 100%)' }}>
            <div className="p-7 md:p-9 text-center">
              <p className="text-blue-300 text-[11px] font-bold uppercase tracking-[0.2em] mb-4 flex items-center justify-center gap-2">
                <span className="w-5 h-px bg-blue-400/70" />Ready to Ride?<span className="w-5 h-px bg-blue-400/70" />
              </p>
              <h3 className="text-xl md:text-2xl font-black text-white mb-2 leading-tight">
                Ready to Explore South Florida?
              </h3>
              <p className="text-white/50 mb-6 text-xs leading-relaxed">Book your premium golf cart rental today.</p>
              <div className="flex flex-col sm:flex-row gap-3 justify-center">
                <Link to="/cart-rentals" className="btn-primary !rounded-xl !py-3">View Cart Rentals →</Link>
                <a href="tel:5614406440" className="btn-outline-white !rounded-xl !py-3">Call 561-440-6440</a>
              </div>
            </div>
          </div>
        </div>
      </motion.section>

      {/* ── RELATED POSTS ─────────────────────────────────────────────── */}
      {related.length > 0 && (
        <section className="bg-[#F8F6F2] section-pad">
          <div className="container-xl">
            <motion.p {...inView()}
              className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#2563EB] mb-7 flex items-center gap-2">
              <span className="w-5 h-px bg-[#2563EB]" />Related Posts
            </motion.p>
            <motion.div {...inViewStagger()} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {related.map((p) => (
                <motion.article key={p.id} variants={fadeUpChild}
                  className="bg-white rounded-2xl overflow-hidden border border-black/5 shadow-sm card-hover group">
                  <Link to={`/blog/${p.slug}`}>
                    <div className="aspect-[16/9] overflow-hidden bg-gray-100">
                      <img src={p.image} alt={p.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" loading="lazy" />
                    </div>
                  </Link>
                  <div className="p-5">
                    <div className="flex items-center gap-2 mb-2.5">
                      <span className="text-[10px] font-bold uppercase tracking-[0.15em] text-[#2563EB] bg-blue-50 px-2.5 py-1 rounded-full">
                        {p.category}
                      </span>
                      <span className="text-[#94a3b8] text-[11px]">{p.date}</span>
                    </div>
                    <Link to={`/blog/${p.slug}`}>
                      <h3 className="font-bold text-[#0F172A] text-sm mb-3 leading-snug group-hover:text-[#2563EB] transition-colors line-clamp-2">
                        {p.title}
                      </h3>
                    </Link>
                    <Link to={`/blog/${p.slug}`}
                      className="inline-flex items-center gap-1.5 text-[11px] font-bold text-[#0F172A] uppercase tracking-widest hover:text-[#2563EB] transition-colors">
                      Read More
                      <svg className="w-3 h-3" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                        <path d="M5 12h14M12 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </Link>
                  </div>
                </motion.article>
              ))}
            </motion.div>
          </div>
        </section>
      )}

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
