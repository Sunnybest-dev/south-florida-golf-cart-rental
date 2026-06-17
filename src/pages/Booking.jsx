import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { inView } from '../hooks/useAnimation'

const cartOptions = [
  { value: '4-passenger', label: '4 Passenger Cart', price: 'From $150/day' },
  { value: '6-passenger', label: '6 Passenger Cart', price: 'From $175/day' },
  { value: '8-passenger', label: '8 Passenger Cart', price: 'From $200/day' },
  { value: 'utility', label: 'Utility Cart', price: 'From $125/day' },
]

const rentalTypes = ['Daily', 'Weekend (2 days)', 'Weekly', 'Monthly', 'Event / Wedding']

const serviceAreas = [
  'Delray Beach, FL',
  'Boynton Beach, FL',
  'Boca Raton, FL',
  'Deerfield Beach, FL',
  'Pompano Beach, FL',
  'Other (specify in notes)',
]

const initialForm = {
  // Rental details
  cartType: '',
  rentalType: '',
  startDate: '',
  endDate: '',
  pickupTime: '',
  // Delivery
  deliveryAddress: '',
  city: '',
  zipCode: '',
  serviceArea: '',
  // Contact
  firstName: '',
  lastName: '',
  email: '',
  phone: '',
  // Billing
  billingFirstName: '',
  billingLastName: '',
  billingAddress: '',
  billingCity: '',
  billingState: 'FL',
  billingZip: '',
  // Extra
  specialRequests: '',
  agreeTerms: false,
}

function FieldGroup({ label, required, children }) {
  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-[12px] font-bold uppercase tracking-[0.12em] text-[#0F172A]">
        {label}{required && <span className="text-red-500 ml-0.5">*</span>}
      </label>
      {children}
    </div>
  )
}

const inputCls = 'w-full border border-gray-200 rounded-xl px-4 py-3 text-sm text-[#0F172A] bg-white focus:outline-none focus:border-[#2563EB] focus:ring-1 focus:ring-[#2563EB]/30 transition-colors placeholder:text-gray-400'
const selectCls = inputCls + ' appearance-none cursor-pointer'

function SectionHeading({ step, title, desc }) {
  return (
    <div className="flex items-start gap-4 mb-6">
      <div className="w-8 h-8 rounded-full bg-[#2563EB] text-white text-sm font-black flex items-center justify-center shrink-0">
        {step}
      </div>
      <div>
        <h2 className="text-lg font-black text-[#0F172A] leading-tight">{title}</h2>
        {desc && <p className="text-[#64748B] text-xs mt-0.5">{desc}</p>}
      </div>
    </div>
  )
}

export default function Booking() {
  const [form, setForm] = useState(initialForm)
  const [submitted, setSubmitted] = useState(false)
  const [errors, setErrors] = useState({})

  const set = (field) => (e) => {
    const val = e.target.type === 'checkbox' ? e.target.checked : e.target.value
    setForm(f => ({ ...f, [field]: val }))
    if (errors[field]) setErrors(e => ({ ...e, [field]: '' }))
  }

  const validate = () => {
    const required = [
      'cartType', 'rentalType', 'startDate', 'deliveryAddress', 'city', 'zipCode', 'serviceArea',
      'firstName', 'lastName', 'email', 'phone',
      'billingFirstName', 'billingLastName', 'billingAddress', 'billingCity', 'billingZip',
    ]
    const errs = {}
    required.forEach(k => { if (!form[k]) errs[k] = 'Required' })
    if (form.email && !/\S+@\S+\.\S+/.test(form.email)) errs.email = 'Invalid email'
    if (form.phone && form.phone.replace(/\D/g, '').length < 10) errs.phone = 'Invalid phone'
    if (!form.agreeTerms) errs.agreeTerms = 'You must agree to the terms'
    return errs
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const errs = validate()
    if (Object.keys(errs).length) { setErrors(errs); return }
    setSubmitted(true)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const selectedCart = cartOptions.find(c => c.value === form.cartType)

  if (submitted) {
    return (
      <div className="min-h-[80vh] flex items-center justify-center bg-[#F8F6F2] px-5 pt-24">
        <motion.div {...inView()} className="bg-white rounded-3xl p-10 md:p-14 text-center max-w-lg w-full shadow-xl shadow-black/5 border border-gray-100">
          <div className="w-16 h-16 bg-green-50 rounded-2xl flex items-center justify-center mx-auto mb-6">
            <svg className="w-8 h-8 text-green-500" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <h1 className="text-2xl font-black text-[#0F172A] mb-3">Booking Request Received!</h1>
          <p className="text-[#64748B] text-sm leading-relaxed mb-2">
            Thank you, <strong className="text-[#0F172A]">{form.firstName}</strong>! Your booking request has been submitted.
          </p>
          <p className="text-[#64748B] text-sm leading-relaxed mb-8">
            Our team will contact you at <strong className="text-[#0F172A]">{form.email}</strong> or <strong className="text-[#0F172A]">{form.phone}</strong> within 1–2 hours to confirm your reservation and process payment.
          </p>
          <div className="bg-[#F8F6F2] rounded-2xl p-5 text-left mb-8 space-y-2">
            <p className="text-xs text-[#64748B]"><span className="font-bold text-[#0F172A]">Cart:</span> {selectedCart?.label}</p>
            <p className="text-xs text-[#64748B]"><span className="font-bold text-[#0F172A]">Rental type:</span> {form.rentalType}</p>
            <p className="text-xs text-[#64748B]"><span className="font-bold text-[#0F172A]">Start date:</span> {form.startDate}</p>
            <p className="text-xs text-[#64748B]"><span className="font-bold text-[#0F172A]">Delivery to:</span> {form.deliveryAddress}, {form.city}, FL {form.zipCode}</p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3">
            <Link to="/" className="flex-1 btn-primary !rounded-xl justify-center">Back to Home</Link>
            <Link to="/cart-rentals" className="flex-1 btn-ghost !rounded-xl justify-center">View More Carts</Link>
          </div>
        </motion.div>
      </div>
    )
  }

  return (
    <>
      {/* Hero */}
      <section className="relative bg-gradient-to-br from-[#0F172A] via-[#1e3a6e] to-[#0F172A] pt-28 pb-14 px-5">
        <div className="max-w-3xl mx-auto text-center">
          <p className="text-blue-300 text-[11px] font-bold uppercase tracking-[0.2em] mb-4 flex items-center justify-center gap-2">
            <span className="w-6 h-px bg-blue-400/70" />Secure Booking<span className="w-6 h-px bg-blue-400/70" />
          </p>
          <h1 className="text-3xl md:text-4xl font-black text-white mb-3">Book Your Golf Cart</h1>
          <p className="text-white/55 text-sm md:text-base leading-relaxed max-w-xl mx-auto">
            Fill out the form below to reserve your cart. Our team will confirm your booking within 1–2 hours.
          </p>
        </div>
      </section>

      <section className="bg-[#F8F6F2] py-12 px-5">
        <div className="max-w-5xl mx-auto">
          <form onSubmit={handleSubmit} noValidate>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">

              {/* LEFT — main form */}
              <div className="lg:col-span-2 space-y-6">

                {/* Step 1 — Rental Details */}
                <div className="bg-white rounded-2xl p-6 md:p-8 border border-gray-100 shadow-sm">
                  <SectionHeading step="1" title="Rental Details" desc="Choose your cart type, rental period, and dates." />
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <FieldGroup label="Cart Type" required>
                      <select className={selectCls} value={form.cartType} onChange={set('cartType')}>
                        <option value="">Select a cart</option>
                        {cartOptions.map(o => (
                          <option key={o.value} value={o.value}>{o.label} — {o.price}</option>
                        ))}
                      </select>
                      {errors.cartType && <p className="text-red-500 text-[11px]">{errors.cartType}</p>}
                    </FieldGroup>

                    <FieldGroup label="Rental Type" required>
                      <select className={selectCls} value={form.rentalType} onChange={set('rentalType')}>
                        <option value="">Select type</option>
                        {rentalTypes.map(t => <option key={t} value={t}>{t}</option>)}
                      </select>
                      {errors.rentalType && <p className="text-red-500 text-[11px]">{errors.rentalType}</p>}
                    </FieldGroup>

                    <FieldGroup label="Start Date" required>
                      <input type="date" className={inputCls} value={form.startDate} onChange={set('startDate')}
                        min={new Date().toISOString().split('T')[0]} />
                      {errors.startDate && <p className="text-red-500 text-[11px]">{errors.startDate}</p>}
                    </FieldGroup>

                    <FieldGroup label="End Date">
                      <input type="date" className={inputCls} value={form.endDate} onChange={set('endDate')}
                        min={form.startDate || new Date().toISOString().split('T')[0]} />
                    </FieldGroup>

                    <FieldGroup label="Preferred Pickup / Delivery Time">
                      <input type="time" className={inputCls} value={form.pickupTime} onChange={set('pickupTime')} />
                    </FieldGroup>

                    <FieldGroup label="Service Area" required>
                      <select className={selectCls} value={form.serviceArea} onChange={set('serviceArea')}>
                        <option value="">Select area</option>
                        {serviceAreas.map(a => <option key={a} value={a}>{a}</option>)}
                      </select>
                      {errors.serviceArea && <p className="text-red-500 text-[11px]">{errors.serviceArea}</p>}
                    </FieldGroup>
                  </div>
                </div>

                {/* Step 2 — Delivery Address */}
                <div className="bg-white rounded-2xl p-6 md:p-8 border border-gray-100 shadow-sm">
                  <SectionHeading step="2" title="Delivery Address" desc="Where should we deliver your cart?" />
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div className="sm:col-span-2">
                      <FieldGroup label="Street Address" required>
                        <input type="text" className={inputCls} placeholder="123 Ocean Blvd" value={form.deliveryAddress} onChange={set('deliveryAddress')} />
                        {errors.deliveryAddress && <p className="text-red-500 text-[11px]">{errors.deliveryAddress}</p>}
                      </FieldGroup>
                    </div>
                    <FieldGroup label="City" required>
                      <input type="text" className={inputCls} placeholder="Delray Beach" value={form.city} onChange={set('city')} />
                      {errors.city && <p className="text-red-500 text-[11px]">{errors.city}</p>}
                    </FieldGroup>
                    <FieldGroup label="ZIP Code" required>
                      <input type="text" className={inputCls} placeholder="33444" value={form.zipCode} onChange={set('zipCode')} maxLength={5} />
                      {errors.zipCode && <p className="text-red-500 text-[11px]">{errors.zipCode}</p>}
                    </FieldGroup>
                  </div>
                </div>

                {/* Step 3 — Contact Info */}
                <div className="bg-white rounded-2xl p-6 md:p-8 border border-gray-100 shadow-sm">
                  <SectionHeading step="3" title="Contact Information" desc="How can we reach you about your booking?" />
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <FieldGroup label="First Name" required>
                      <input type="text" className={inputCls} placeholder="John" value={form.firstName} onChange={set('firstName')} />
                      {errors.firstName && <p className="text-red-500 text-[11px]">{errors.firstName}</p>}
                    </FieldGroup>
                    <FieldGroup label="Last Name" required>
                      <input type="text" className={inputCls} placeholder="Smith" value={form.lastName} onChange={set('lastName')} />
                      {errors.lastName && <p className="text-red-500 text-[11px]">{errors.lastName}</p>}
                    </FieldGroup>
                    <FieldGroup label="Email Address" required>
                      <input type="email" className={inputCls} placeholder="john@email.com" value={form.email} onChange={set('email')} />
                      {errors.email && <p className="text-red-500 text-[11px]">{errors.email}</p>}
                    </FieldGroup>
                    <FieldGroup label="Phone Number" required>
                      <input type="tel" className={inputCls} placeholder="(561) 000-0000" value={form.phone} onChange={set('phone')} />
                      {errors.phone && <p className="text-red-500 text-[11px]">{errors.phone}</p>}
                    </FieldGroup>
                  </div>
                </div>

                {/* Step 4 — Billing Info */}
                <div className="bg-white rounded-2xl p-6 md:p-8 border border-gray-100 shadow-sm">
                  <SectionHeading step="4" title="Billing Information" desc="Billing address for your reservation confirmation." />
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <FieldGroup label="First Name" required>
                      <input type="text" className={inputCls} placeholder="John" value={form.billingFirstName} onChange={set('billingFirstName')} />
                      {errors.billingFirstName && <p className="text-red-500 text-[11px]">{errors.billingFirstName}</p>}
                    </FieldGroup>
                    <FieldGroup label="Last Name" required>
                      <input type="text" className={inputCls} placeholder="Smith" value={form.billingLastName} onChange={set('billingLastName')} />
                      {errors.billingLastName && <p className="text-red-500 text-[11px]">{errors.billingLastName}</p>}
                    </FieldGroup>
                    <div className="sm:col-span-2">
                      <FieldGroup label="Billing Address" required>
                        <input type="text" className={inputCls} placeholder="123 Main St" value={form.billingAddress} onChange={set('billingAddress')} />
                        {errors.billingAddress && <p className="text-red-500 text-[11px]">{errors.billingAddress}</p>}
                      </FieldGroup>
                    </div>
                    <FieldGroup label="City" required>
                      <input type="text" className={inputCls} placeholder="Boca Raton" value={form.billingCity} onChange={set('billingCity')} />
                      {errors.billingCity && <p className="text-red-500 text-[11px]">{errors.billingCity}</p>}
                    </FieldGroup>
                    <div className="grid grid-cols-2 gap-3">
                      <FieldGroup label="State" required>
                        <input type="text" className={inputCls} value={form.billingState} onChange={set('billingState')} maxLength={2} />
                      </FieldGroup>
                      <FieldGroup label="ZIP" required>
                        <input type="text" className={inputCls} placeholder="33431" value={form.billingZip} onChange={set('billingZip')} maxLength={5} />
                        {errors.billingZip && <p className="text-red-500 text-[11px]">{errors.billingZip}</p>}
                      </FieldGroup>
                    </div>
                  </div>
                </div>

                {/* Step 5 — Special Requests */}
                <div className="bg-white rounded-2xl p-6 md:p-8 border border-gray-100 shadow-sm">
                  <SectionHeading step="5" title="Special Requests" desc="Anything we should know? Event details, accessibility needs, etc." />
                  <textarea
                    className={inputCls + ' resize-none'}
                    rows={4}
                    placeholder="e.g. Wedding on Saturday evening, need delivery by 3pm, accessible seating needed..."
                    value={form.specialRequests}
                    onChange={set('specialRequests')}
                  />
                </div>

                {/* Terms + Submit */}
                <div className="bg-white rounded-2xl p-6 md:p-8 border border-gray-100 shadow-sm">
                  <label className="flex items-start gap-3 cursor-pointer group mb-6">
                    <div className={`w-5 h-5 rounded-md border-2 flex items-center justify-center shrink-0 mt-0.5 transition-colors ${form.agreeTerms ? 'bg-[#2563EB] border-[#2563EB]' : 'border-gray-300 group-hover:border-[#2563EB]'}`}>
                      {form.agreeTerms && (
                        <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                          <path d="M16.707 5.293a1 1 0 0 1 0 1.414l-8 8a1 1 0 0 1-1.414 0l-4-4a1 1 0 1 1 1.414-1.414L8 12.586l7.293-7.293a1 1 0 0 1 1.414 0z" />
                        </svg>
                      )}
                    </div>
                    <input type="checkbox" className="sr-only" checked={form.agreeTerms} onChange={set('agreeTerms')} />
                    <span className="text-sm text-[#475569] leading-relaxed">
                      I agree to the <span className="text-[#2563EB] font-semibold">rental terms and conditions</span>. I understand that my booking is subject to availability and that a team member will contact me to confirm and process payment. A valid driver's license is required to operate the cart.
                    </span>
                  </label>
                  {errors.agreeTerms && <p className="text-red-500 text-[11px] -mt-3 mb-5">{errors.agreeTerms}</p>}

                  <button type="submit"
                    className="w-full btn-primary !py-4 !rounded-xl !text-base justify-center font-black tracking-wide">
                    Submit Booking Request →
                  </button>
                  <p className="text-center text-[#94a3b8] text-xs mt-4">
                    No payment charged now. Our team will contact you within 1–2 hours to confirm and process payment.
                  </p>
                </div>
              </div>

              {/* RIGHT — Order Summary */}
              <div className="lg:col-span-1">
                <div className="sticky top-24 space-y-4">

                  {/* Summary card */}
                  <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
                    <h3 className="font-black text-[#0F172A] text-sm mb-5 uppercase tracking-wide">Booking Summary</h3>

                    {form.cartType ? (
                      <div className="space-y-3 mb-5">
                        <div className="aspect-[4/3] rounded-xl overflow-hidden bg-gray-50">
                          <img
                            src={cartOptions.find(c => c.value === form.cartType) ? {
                              '4-passenger': 'https://images.squarespace-cdn.com/content/v1/69528d3bf3d8825d87ac54aa/b4da217a-8af0-4fae-bd69-d250fffd205d/CD12767F-8B9E-4232-9CE6-BFBDFA5AA8AB.jpeg?format=500w',
                              '6-passenger': 'https://images.squarespace-cdn.com/content/v1/69528d3bf3d8825d87ac54aa/eab937f3-d5d4-4c53-9d8c-4d3652afb0c4/imgi_16_GC-Picture-48D.png?format=500w',
                              '8-passenger': 'https://images.squarespace-cdn.com/content/v1/69528d3bf3d8825d87ac54aa/d676f111-20a5-400f-bb91-107231af9db5/image+%284%29.png?format=500w',
                              'utility': 'https://images.squarespace-cdn.com/content/v1/69528d3bf3d8825d87ac54aa/757860bc-cce7-4a3d-9a80-7024f03bf0b3/tupianchuli.webp?format=500w',
                            }[form.cartType] : ''}
                            alt={selectedCart?.label}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div className="flex justify-between items-start">
                          <span className="text-sm font-bold text-[#0F172A]">{selectedCart?.label}</span>
                          <span className="text-xs text-[#2563EB] font-bold">{selectedCart?.price}</span>
                        </div>
                      </div>
                    ) : (
                      <div className="aspect-[4/3] rounded-xl bg-[#F8F6F2] flex items-center justify-center mb-5">
                        <p className="text-[#94a3b8] text-xs text-center px-4">Select a cart type to see a preview</p>
                      </div>
                    )}

                    <div className="space-y-2.5 border-t border-gray-100 pt-4">
                      {[
                        { label: 'Rental Type', value: form.rentalType || '—' },
                        { label: 'Start Date', value: form.startDate || '—' },
                        { label: 'End Date', value: form.endDate || '—' },
                        { label: 'Delivery Time', value: form.pickupTime || '—' },
                        { label: 'Service Area', value: form.serviceArea || '—' },
                      ].map(row => (
                        <div key={row.label} className="flex justify-between gap-2">
                          <span className="text-[#94a3b8] text-xs">{row.label}</span>
                          <span className="text-[#0F172A] text-xs font-semibold text-right">{row.value}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Trust badges */}
                  <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm space-y-3">
                    {[
                      { icon: '✅', text: 'No payment charged now' },
                      { icon: '📞', text: 'Team confirms within 1–2 hrs' },
                      { icon: '🚚', text: 'Free delivery to your location' },
                      { icon: '🔒', text: 'Street-legal & fully insured' },
                    ].map(item => (
                      <div key={item.text} className="flex items-center gap-3">
                        <span className="text-base">{item.icon}</span>
                        <span className="text-xs text-[#475569] font-medium">{item.text}</span>
                      </div>
                    ))}
                  </div>

                  {/* Need help */}
                  <div className="bg-[#0F172A] rounded-2xl p-5 text-center">
                    <p className="text-white/60 text-xs mb-2">Need help booking?</p>
                    <a href="tel:5614406440" className="text-white font-black text-base hover:text-blue-300 transition-colors">
                      561-440-6440
                    </a>
                    <p className="text-white/40 text-[11px] mt-1">Mon – Sun · 8am – 8pm</p>
                  </div>
                </div>
              </div>

            </div>
          </form>
        </div>
      </section>

      {/* Mobile sticky CTA */}
      <div className="fixed bottom-0 left-0 right-0 z-40 lg:hidden">
        <div className="bg-white/96 backdrop-blur-xl border-t border-gray-200/80 px-4 py-3 flex gap-3 shadow-2xl">
          <a href="tel:5614406440" className="flex-1 btn-dark !rounded-xl !py-3.5 justify-center !text-sm">📞 Call Now</a>
          <button onClick={handleSubmit} className="flex-1 btn-primary !rounded-xl !py-3.5 justify-center !text-sm">Submit Booking →</button>
        </div>
      </div>
    </>
  )
}
