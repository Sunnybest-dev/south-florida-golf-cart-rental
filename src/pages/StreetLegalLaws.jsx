import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { inView } from '../hooks/useAnimation'

const rules = [
  { title: 'Speed Requirements', body: 'Golf carts in Florida must be capable of speeds between 20–25 mph to qualify as Low Speed Vehicles (LSVs). Standard golf carts (under 20 mph) are restricted to designated golf cart paths and private property.' },
  { title: 'Road Speed Limits', body: 'Street-legal golf carts (LSVs) may only operate on roads with posted speed limits of 35 mph or less. They cannot be driven on highways, interstates, or roads with higher speed limits.' },
  { title: 'Required Equipment', body: 'LSVs must be equipped with headlights, tail lights, turn signals, brake lights, mirrors, seat belts, a windshield, and a VIN number. All safety equipment must be fully functional.' },
  { title: 'Registration & Insurance', body: 'Street-legal golf carts must be registered with the Florida Department of Motor Vehicles and carry the minimum required auto insurance coverage.' },
  { title: "Driver's License", body: "A valid driver's license is required to operate a street-legal golf cart on public roads in Florida. Unlicensed drivers may only operate carts on private property." },
  { title: 'Age Requirements', body: 'Drivers must be at least 14 years old to operate a golf cart on public roads in Florida, though a valid driver\'s license is still required for street-legal LSVs.' },
]

export default function StreetLegalLaws() {
  return (
    <>
      <section className="relative min-h-[60vh] flex items-end overflow-hidden" style={{
        backgroundImage: `url('https://images.squarespace-cdn.com/content/v1/69528d3bf3d8825d87ac54aa/eab937f3-d5d4-4c53-9d8c-4d3652afb0c4/imgi_16_GC-Picture-48D.png?format=1500w')`,
        backgroundSize: 'cover', backgroundPosition: 'center',
      }}>
        <div className="absolute inset-0 bg-gradient-to-b from-[#0F172A]/40 via-[#0F172A]/55 to-[#0F172A]/88" />
        <motion.div {...inView()} className="relative z-10 container-xl pb-14 pt-24 md:pt-32 w-full max-w-3xl">
          <h1 className="text-3xl md:text-5xl font-black text-white mb-4 leading-tight">
            Street Legal Golf Cart Laws in Florida
          </h1>
          <p className="text-white/60 text-sm md:text-base leading-relaxed">
            A complete guide to Florida's regulations for operating golf carts on public roads.
          </p>
        </motion.div>
      </section>

      <motion.section {...inView()} className="bg-white section-pad">
        <div className="container-xl">
          <div className="max-w-3xl mx-auto">
            <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#2563EB] mb-4 flex items-center gap-2">
              <span className="w-5 h-px bg-[#2563EB]" />Florida LSV Regulations
            </p>
            <h2 className="text-2xl md:text-3xl font-black text-[#0F172A] mb-5 leading-tight">
              What Makes a Golf Cart Street Legal in Florida?
            </h2>
            <p className="text-[#475569] text-sm leading-relaxed mb-4">
              In Florida, there is an important distinction between a standard golf cart and a Low Speed Vehicle (LSV). To legally operate on public roads, a golf cart must meet specific requirements and be classified as an LSV.
            </p>
            <p className="text-[#475569] text-sm leading-relaxed mb-8">
              All rental carts from South Florida Golf Cart Rentals are fully street-legal LSVs that comply with Florida state law, so you can enjoy your rental with complete peace of mind.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {rules.map((rule) => (
                <div key={rule.title} className="bg-[#F8F6F2] rounded-2xl p-6 border border-black/5">
                  <div className="w-8 h-8 bg-[#2563EB]/10 rounded-lg flex items-center justify-center mb-3">
                    <svg className="w-4 h-4 text-[#2563EB]" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M16.707 5.293a1 1 0 0 1 0 1.414l-8 8a1 1 0 0 1-1.414 0l-4-4a1 1 0 1 1 1.414-1.414L8 12.586l7.293-7.293a1 1 0 0 1 1.414 0z" />
                    </svg>
                  </div>
                  <h3 className="font-bold text-[#0F172A] text-sm mb-2">{rule.title}</h3>
                  <p className="text-[#64748B] text-xs leading-relaxed">{rule.body}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </motion.section>

      <motion.section {...inView()} className="bg-[#F8F6F2] section-pad">
        <div className="container-xl">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-2xl md:text-3xl font-black text-[#0F172A] mb-5">Where Can You Drive a Golf Cart in South Florida?</h2>
            <p className="text-[#475569] text-sm leading-relaxed mb-4">
              In communities like Delray Beach, Boynton Beach, Deerfield Beach, and Pompano Beach, golf carts are a popular and accepted form of transportation. Many neighborhoods and beach communities have designated golf cart-friendly roads.
            </p>
            <p className="text-[#475569] text-sm leading-relaxed mb-4">
              LSVs can travel on any road with a posted speed limit of 35 mph or less. This includes most residential streets, downtown areas, and beach access roads throughout South Florida.
            </p>
            <p className="text-[#475569] text-sm leading-relaxed">
              Our team is always happy to advise on the best and safest routes for your golf cart rental in any of our service areas.
            </p>
          </div>
        </div>
      </motion.section>

      <motion.section {...inView()} className="relative py-24 overflow-hidden"
        style={{ background: 'linear-gradient(135deg, #0F172A 0%, #1e3a6e 50%, #0F172A 100%)' }}>
        <div className="relative z-10 container-xl text-center">
          <h2 className="text-3xl md:text-4xl font-black text-white mb-4">Rent a Street-Legal Golf Cart Today</h2>
          <p className="text-white/50 mb-9 max-w-sm mx-auto leading-relaxed text-sm">
            All our carts are fully compliant with Florida law and ready to roll.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/cart-rentals" className="btn-primary !py-3.5 !px-8 !rounded-xl">View Cart Rentals →</Link>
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
