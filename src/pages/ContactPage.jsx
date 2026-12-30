import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { updatePageSeo } from '../utils/seo'
import CtaSection from '../components/CtaSection'
import {
  Check,
  ChevronRight,
  Copy,
  ExternalLink,
  Mail,
  MapPin,
  Phone,
  Send,
  User,
} from 'lucide-react'
import { WhatsAppIcon } from '../components/FloatingContactButtons'
import contactHeroImg from '../assets/contact-hero-support.jpg'

const MAP_QUERY =
  'Plot No 432, Banipur Chowk, Bawal Rewari Road, Bawal Industrial Model Town, Bawal, Haryana, India'
'Plot no 432 banipur chowk bawal rewari road bawal industrial modal town bawal, Pin 123501'
const MAP_DIRECTIONS_URL = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(MAP_QUERY)}`
const MAP_EMBED_URL =
  'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3520.0697636080163!2d76.5904831!3d28.083414800000003!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390d53afa9701c23%3A0x2ab9a3ab79004f70!2sRanuja%20Metal%20Industries!5e0!3m2!1sen!2sin!4v1798616313090!5m2!1sen!2sin'

export default function ContactPage() {
  useEffect(() => {
    updatePageSeo({
      title: 'Contact Ranuja Metal Industries | Metal Supplier in Haryana',
      description:
        'Contact Ranuja Metal Industries for enquiries about stainless steel (SS 202, SS 304, SS 410), copper, brass, aluminium, pipes, fittings and industrial metal products.',
      keywords:
        'Metal Supplier in Haryana, Steel Supplier in Haryana, Industrial Metal Supplier in Haryana, Stainless Steel Supplier in Haryana, Ranuja Metal Industries',
      path: '/contact',
    })
  }, [])
  const [copiedKey, setCopiedKey] = useState(null)
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  })
  const [errors, setErrors] = useState({})
  const [submitNotice, setSubmitNotice] = useState(null)

  const handleCopy = async (text, key) => {
    try {
      await navigator.clipboard.writeText(text)
      setCopiedKey(key)
      setTimeout(() => setCopiedKey(null), 2000)
    } catch {
      // Clipboard API unavailable
    }
  }

  const validate = () => {
    const nextErrors = {}
    if (!formData.fullName.trim()) {
      nextErrors.fullName = 'Full Name is required.'
    }
    if (!formData.email.trim()) {
      nextErrors.email = 'Email Address is required.'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.'
    }
    const digitsOnly = formData.phone.replace(/\D/g, '')
    if (!formData.phone.trim()) {
      nextErrors.phone = 'Phone Number is required.'
    } else if (digitsOnly.length < 10) {
      nextErrors.phone = 'Please enter a valid 10-digit phone number.'
    }
    if (!formData.subject.trim()) {
      nextErrors.subject = 'Subject is required.'
    }
    if (!formData.message.trim()) {
      nextErrors.message = 'Message is required.'
    }
    return nextErrors
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }))
    }
    if (submitNotice) setSubmitNotice(null)
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const validationErrors = validate()
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors)
      setSubmitNotice(null)
      return
    }
    setErrors({})
    const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=ranujametalsindustries@gmail.com&su=${encodeURIComponent(
      formData.subject.trim()
    )}&body=${encodeURIComponent(
      `Name: ${formData.fullName.trim()}\nEmail: ${formData.email.trim()}\nPhone: ${formData.phone.trim()}\n\nMessage:\n${formData.message.trim()}`
    )}`
    window.open(gmailUrl, '_blank', 'noopener,noreferrer')
    setSubmitNotice({
      type: 'info',
      text: 'Opening Gmail with your enquiry details. If Gmail did not open, use the direct Email or WhatsApp buttons below.',
    })
  }

  const mailtoFallback = `mailto:ranujametalsindustries@gmail.com?subject=${encodeURIComponent(
    formData.subject || 'Product Enquiry'
  )}&body=${encodeURIComponent(
    `Name: ${formData.fullName}\nEmail: ${formData.email}\nPhone: ${formData.phone}\n\n${formData.message}`
  )}`

  const whatsappFallback = `https://wa.me/919649253077?text=${encodeURIComponent(
    `Hello Ranuja Metal Industries,\nName: ${formData.fullName}\nPhone: ${formData.phone}\nSubject: ${formData.subject}\nMessage: ${formData.message}`
  )}`

  return (
    <div className="bg-[#FFFFFF]">
      {/* 1. HERO SECTION */}
      <section
        aria-labelledby="contact-hero-heading"
        className="relative w-full bg-[#07509A] border-b-4 border-[#123B68] py-24 sm:py-28 lg:py-36 overflow-hidden"
      >
        {/* Subtle Architectural Blueprint Grid */}
        <div
          className="pointer-events-none absolute inset-0 opacity-50"
          aria-hidden="true"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(255,255,255,0.07) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.07) 1px, transparent 1px)',
            backgroundSize: '56px 56px',
          }}
        />
        {/* Right-Side Solid Dark-Blue Architectural Block */}
        <div
          className="pointer-events-none hidden lg:block absolute top-0 right-0 h-full w-[34%] bg-[#123B68]"
          aria-hidden="true"
        />

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* LEFT: Content */}
            <div className="lg:col-span-6">
              {/* Breadcrumb */}
              <nav aria-label="Breadcrumb" className="mb-5">
                <ol className="flex items-center gap-2 text-[13px] font-bold text-[#FFFFFF]/80">
                  <li>
                    <Link to="/" className="hover:text-[#FFFFFF] transition-colors">
                      Home
                    </Link>
                  </li>
                  <li aria-hidden="true">
                    <ChevronRight className="h-3.5 w-3.5" strokeWidth={2.5} />
                  </li>
                  <li aria-current="page" className="text-[#FFFFFF]">
                    Contact Us
                  </li>
                </ol>
              </nav>

              <div className="inline-flex items-center gap-3 rounded-full border border-[#FFFFFF]/25 bg-[#123B68]/60 px-4 py-1.5">
                <span className="h-2 w-2 rounded-full bg-[#FFFFFF]" aria-hidden="true" />
                <span className="text-[11.5px] sm:text-[12px] font-bold uppercase tracking-[0.2em] text-[#FFFFFF]">
                  RANUJA METAL INDUSTRIES
                </span>
              </div>

              <h1
                id="contact-hero-heading"
                className="mt-5 text-[36px] sm:text-[46px] lg:text-[54px] font-extrabold uppercase leading-[1.08] tracking-[-0.02em] text-[#FFFFFF]"
              >
                GET IN TOUCH
              </h1>

              <span
                className="mt-5 block h-[4px] w-16 bg-[#FFFFFF]"
                aria-hidden="true"
              />

              <p className="mt-5 max-w-xl text-[15.5px] sm:text-[17px] font-medium leading-[1.7] text-[#FFFFFF]/90">
                Have questions about our products or metal requirements? Connect
                with our team. We are here to help you.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <a
                  href="tel:+919649253077"
                  className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md bg-[#FFFFFF] px-6 py-3 text-[13px] font-bold uppercase tracking-[0.05em] text-[#07509A] shadow-[0_6px_18px_rgba(18,59,104,0.25)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#123B68] hover:text-[#FFFFFF]"
                >
                  <Phone className="h-4 w-4" strokeWidth={2.5} aria-hidden="true" />
                  <span>Call +91 9649253077</span>
                </a>
                <a
                  href="mailto:ranujametalsindustries@gmail.com"
                  className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md border-2 border-[#FFFFFF] bg-transparent px-6 py-3 text-[13px] font-bold uppercase tracking-[0.05em] text-[#FFFFFF] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#FFFFFF] hover:text-[#123B68]"
                >
                  <Mail className="h-4 w-4" strokeWidth={2.5} aria-hidden="true" />
                  <span>Email Us</span>
                </a>
              </div>
            </div>

            {/* RIGHT: Framed Support Image */}
            <div className="lg:col-span-6 relative pb-4 sm:pb-6">
              <div
                className="hidden sm:block absolute -top-3.5 -right-3.5 h-24 w-24 border-t-4 border-r-4 border-[#FFFFFF] z-20 pointer-events-none"
                aria-hidden="true"
              />
              <div className="relative group overflow-hidden rounded-xl border-4 border-[#FFFFFF] bg-[#123B68] shadow-[0_18px_44px_rgba(18,59,104,0.38)]">
                <img
                  src={contactHeroImg}
                  alt="Ranuja Metal Industries customer support representative"
                  className="aspect-[16/10] max-h-[420px] w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
              </div>
              <div className="hidden sm:inline-flex absolute bottom-0 right-4 z-20 items-center gap-2 rounded-md bg-[#FFFFFF] px-4 py-2 text-[12px] font-extrabold tracking-[0.04em] text-[#123B68] shadow-[0_10px_24px_rgba(0,0,0,0.22)]">
                <span className="h-2 w-2 rounded-full bg-[#07509A]" aria-hidden="true" />
                <span>Direct Sales &amp; Enquiry Support</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. CONTACT INFORMATION CARDS (4 Equal-Height Cards) */}
      <section
        aria-label="Contact Information"
        className="w-full bg-[#F5F8FC] border-b border-[#123B68]/10 py-14 sm:py-16 lg:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6 items-stretch">
            {/* Card 1: Contact Person */}
            <article className="group flex h-full flex-col justify-between rounded-xl border border-[#123B68]/12 border-t-4 border-t-[#07509A] bg-[#FFFFFF] p-6 shadow-[0_4px_18px_rgba(18,59,104,0.06)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_12px_28px_rgba(18,59,104,0.12)]">
              <div>
                <div className="flex h-12 w-12 items-center justify-center rounded-md bg-[#07509A] text-[#FFFFFF]">
                  <User className="h-6 w-6" strokeWidth={2.2} aria-hidden="true" />
                </div>
                <p className="mt-5 text-[12px] font-extrabold uppercase tracking-[0.14em] text-[#07509A]">
                  CONTACT PERSON
                </p>
                <h2 className="mt-2 text-[22px] font-extrabold text-[#123B68]">
                  Mr. Jagdish Devasi
                </h2>
                <p className="mt-1.5 text-[13.5px] font-semibold text-[#123B68]/70">
                  Ranuja Metal Industries
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-[#123B68]/10">
                <span className="text-[12px] font-bold uppercase tracking-[0.08em] text-[#123B68]/60">
                  Ferrous &amp; Non-Ferrous Metals
                </span>
              </div>
            </article>

            {/* Card 2: Phone Numbers */}
            <article className="group flex h-full flex-col justify-between rounded-xl border border-[#123B68]/12 border-t-4 border-t-[#07509A] bg-[#FFFFFF] p-6 shadow-[0_4px_18px_rgba(18,59,104,0.06)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_12px_28px_rgba(18,59,104,0.12)]">
              <div>
                <div className="flex h-12 w-12 items-center justify-center rounded-md bg-[#07509A] text-[#FFFFFF]">
                  <Phone className="h-6 w-6" strokeWidth={2.2} aria-hidden="true" />
                </div>
                <p className="mt-5 text-[12px] font-extrabold uppercase tracking-[0.14em] text-[#07509A]">
                  PHONE NUMBERS
                </p>
                <div className="mt-2.5 space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <a
                      href="tel:+919649253077"
                      className="text-[16px] font-extrabold text-[#123B68] hover:text-[#07509A]"
                    >
                      +91 9649253077
                    </a>
                    <button
                      type="button"
                      onClick={() => handleCopy('+91 9649253077', 'phone1')}
                      aria-label="Copy +91 9649253077"
                      className="inline-flex h-8 w-8 items-center justify-center rounded bg-[#F5F8FC] text-[#07509A] hover:bg-[#07509A] hover:text-[#FFFFFF] transition-colors"
                    >
                      {copiedKey === 'phone1' ? (
                        <Check className="h-4 w-4" strokeWidth={2.5} />
                      ) : (
                        <Copy className="h-4 w-4" strokeWidth={2.2} />
                      )}
                    </button>
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <a
                      href="tel:+919728556398"
                      className="text-[16px] font-extrabold text-[#123B68] hover:text-[#07509A]"
                    >
                      +91 9728556398
                    </a>
                    <button
                      type="button"
                      onClick={() => handleCopy('+91 9728556398', 'phone3')}
                      aria-label="Copy +91 9728556398"
                      className="inline-flex h-8 w-8 items-center justify-center rounded bg-[#F5F8FC] text-[#07509A] hover:bg-[#07509A] hover:text-[#FFFFFF] transition-colors"
                    >
                      {copiedKey === 'phone3' ? (
                        <Check className="h-4 w-4" strokeWidth={2.5} />
                      ) : (
                        <Copy className="h-4 w-4" strokeWidth={2.2} />
                      )}
                    </button>
                  </div>
                </div>
              </div>
              <div className="mt-6 pt-4 border-t border-[#123B68]/10">
                <a
                  href="tel:+919649253077"
                  className="text-[12.5px] font-bold uppercase tracking-[0.08em] text-[#07509A] hover:text-[#123B68]"
                >
                  Call Now →
                </a>
              </div>
            </article>

            {/* Card 3: Email Address */}
            <article className="group flex h-full flex-col justify-between rounded-xl border border-[#123B68]/12 border-t-4 border-t-[#07509A] bg-[#FFFFFF] p-6 shadow-[0_4px_18px_rgba(18,59,104,0.06)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_12px_28px_rgba(18,59,104,0.12)]">
              <div>
                <div className="flex h-12 w-12 items-center justify-center rounded-md bg-[#07509A] text-[#FFFFFF]">
                  <Mail className="h-6 w-6" strokeWidth={2.2} aria-hidden="true" />
                </div>
                <p className="mt-5 text-[12px] font-extrabold uppercase tracking-[0.14em] text-[#07509A]">
                  EMAIL ADDRESS
                </p>
                <a
                  href="mailto:ranujametalsindustries@gmail.com"
                  className="mt-2.5 block break-all text-[15px] font-extrabold leading-[1.45] text-[#123B68] hover:text-[#07509A]"
                >
                  ranujametalsindustries@gmail.com
                </a>
              </div>
              <div className="mt-6 pt-4 border-t border-[#123B68]/10 flex items-center justify-between gap-2">
                <a
                  href="mailto:ranujametalsindustries@gmail.com"
                  className="text-[12.5px] font-bold uppercase tracking-[0.08em] text-[#07509A] hover:text-[#123B68]"
                >
                  Send Email →
                </a>
                <button
                  type="button"
                  onClick={() =>
                    handleCopy('ranujametalsindustries@gmail.com', 'email')
                  }
                  aria-label="Copy email address"
                  className="inline-flex h-8 w-8 items-center justify-center rounded bg-[#F5F8FC] text-[#07509A] hover:bg-[#07509A] hover:text-[#FFFFFF] transition-colors"
                >
                  {copiedKey === 'email' ? (
                    <Check className="h-4 w-4" strokeWidth={2.5} />
                  ) : (
                    <Copy className="h-4 w-4" strokeWidth={2.2} />
                  )}
                </button>
              </div>
            </article>

            {/* Card 4: Office Address */}
            <article className="group flex h-full flex-col justify-between rounded-xl border border-[#123B68]/12 border-t-4 border-t-[#07509A] bg-[#FFFFFF] p-6 shadow-[0_4px_18px_rgba(18,59,104,0.06)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_12px_28px_rgba(18,59,104,0.12)]">
              <div>
                <div className="flex h-12 w-12 items-center justify-center rounded-md bg-[#07509A] text-[#FFFFFF]">
                  <MapPin className="h-6 w-6" strokeWidth={2.2} aria-hidden="true" />
                </div>
                <p className="mt-5 text-[12px] font-extrabold uppercase tracking-[0.14em] text-[#07509A]">
                  OFFICE ADDRESS
                </p>
                <p className="mt-2.5 text-[14px] font-bold leading-[1.6] text-[#123B68]">
                  Plot No. 432, Banipur Chowk, Bawal Rewari Road, Bawal
                  Industrial Model Town, Bawal, Haryana.
                  Pin - 123501
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-[#123B68]/10">
                <a
                  href={MAP_DIRECTIONS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[12.5px] font-bold uppercase tracking-[0.08em] text-[#07509A] hover:text-[#123B68]"
                >
                  <span>Get Directions</span>
                  <ExternalLink className="h-3.5 w-3.5" strokeWidth={2.5} aria-hidden="true" />
                </a>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* 3. CONTACT / ENQUIRY FORM */}
      <section
        aria-labelledby="enquiry-form-heading"
        className="w-full bg-[#FFFFFF] py-14 sm:py-18 lg:py-20 border-b border-[#123B68]/10"
      >
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="inline-flex items-center gap-3">
              <span className="h-[3px] w-8 bg-[#07509A]" aria-hidden="true" />
              <span className="text-[12.5px] font-bold uppercase tracking-[0.18em] text-[#07509A]">
                SEND AN ENQUIRY
              </span>
              <span className="h-[3px] w-8 bg-[#07509A]" aria-hidden="true" />
            </div>
            <h2
              id="enquiry-form-heading"
              className="mt-3 text-[30px] sm:text-[38px] font-extrabold leading-[1.12] tracking-[-0.02em] text-[#123B68]"
            >
              Request A Quote or Product Information
            </h2>
          </div>

          <form
            onSubmit={handleSubmit}
            noValidate
            className="mt-10 rounded-xl border-2 border-[#123B68] bg-[#07509A] p-6 sm:p-8 lg:p-10 shadow-[0_14px_36px_rgba(18,59,104,0.2)]"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {/* Full Name */}
              <div>
                <label
                  htmlFor="fullName"
                  className="block text-[13px] font-bold uppercase tracking-[0.06em] text-[#FFFFFF]"
                >
                  Full Name <span className="text-[#F5F8FC]">*</span>
                </label>
                <input
                  id="fullName"
                  name="fullName"
                  type="text"
                  value={formData.fullName}
                  onChange={handleChange}
                  placeholder="Enter your full name"
                  className="mt-2 w-full rounded-md border border-[#FFFFFF]/30 bg-[#FFFFFF] px-4 py-3 text-[15px] font-medium text-[#123B68] placeholder:text-[#123B68]/45 focus:border-[#FFFFFF] focus:outline-none focus:ring-2 focus:ring-[#FFFFFF]/40"
                />
                {errors.fullName && (
                  <p className="mt-1.5 text-[12.5px] font-bold text-[#FEF2F2]">
                    {errors.fullName}
                  </p>
                )}
              </div>

              {/* Email Address */}
              <div>
                <label
                  htmlFor="email"
                  className="block text-[13px] font-bold uppercase tracking-[0.06em] text-[#FFFFFF]"
                >
                  Email Address <span className="text-[#F5F8FC]">*</span>
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="you@company.com"
                  className="mt-2 w-full rounded-md border border-[#FFFFFF]/30 bg-[#FFFFFF] px-4 py-3 text-[15px] font-medium text-[#123B68] placeholder:text-[#123B68]/45 focus:border-[#FFFFFF] focus:outline-none focus:ring-2 focus:ring-[#FFFFFF]/40"
                />
                {errors.email && (
                  <p className="mt-1.5 text-[12.5px] font-bold text-[#FEF2F2]">
                    {errors.email}
                  </p>
                )}
              </div>

              {/* Phone Number */}
              <div>
                <label
                  htmlFor="phone"
                  className="block text-[13px] font-bold uppercase tracking-[0.06em] text-[#FFFFFF]"
                >
                  Phone Number <span className="text-[#F5F8FC]">*</span>
                </label>
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="+91 98XXXXXXXX"
                  className="mt-2 w-full rounded-md border border-[#FFFFFF]/30 bg-[#FFFFFF] px-4 py-3 text-[15px] font-medium text-[#123B68] placeholder:text-[#123B68]/45 focus:border-[#FFFFFF] focus:outline-none focus:ring-2 focus:ring-[#FFFFFF]/40"
                />
                {errors.phone && (
                  <p className="mt-1.5 text-[12.5px] font-bold text-[#FEF2F2]">
                    {errors.phone}
                  </p>
                )}
              </div>

              {/* Subject */}
              <div>
                <label
                  htmlFor="subject"
                  className="block text-[13px] font-bold uppercase tracking-[0.06em] text-[#FFFFFF]"
                >
                  Subject <span className="text-[#F5F8FC]">*</span>
                </label>
                <input
                  id="subject"
                  name="subject"
                  type="text"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="e.g. Stainless Steel Pipes / Round Bars"
                  className="mt-2 w-full rounded-md border border-[#FFFFFF]/30 bg-[#FFFFFF] px-4 py-3 text-[15px] font-medium text-[#123B68] placeholder:text-[#123B68]/45 focus:border-[#FFFFFF] focus:outline-none focus:ring-2 focus:ring-[#FFFFFF]/40"
                />
                {errors.subject && (
                  <p className="mt-1.5 text-[12.5px] font-bold text-[#FEF2F2]">
                    {errors.subject}
                  </p>
                )}
              </div>
            </div>

            {/* Message */}
            <div className="mt-5">
              <label
                htmlFor="message"
                className="block text-[13px] font-bold uppercase tracking-[0.06em] text-[#FFFFFF]"
              >
                Message <span className="text-[#F5F8FC]">*</span>
              </label>
              <textarea
                id="message"
                name="message"
                rows={4}
                value={formData.message}
                onChange={handleChange}
                placeholder="Share your material grade, dimensions, quantity, or requirement..."
                className="mt-2 w-full rounded-md border border-[#FFFFFF]/30 bg-[#FFFFFF] px-4 py-3 text-[15px] font-medium text-[#123B68] placeholder:text-[#123B68]/45 focus:border-[#FFFFFF] focus:outline-none focus:ring-2 focus:ring-[#FFFFFF]/40"
              />
              {errors.message && (
                <p className="mt-1.5 text-[12.5px] font-bold text-[#FEF2F2]">
                  {errors.message}
                </p>
              )}
            </div>

            {/* Honest Validation / Integration Notice */}
            {submitNotice && (
              <div
                role="status"
                className="mt-5 rounded-md border border-[#07509A]/30 bg-[#FFFFFF] p-4 text-[14px] font-semibold text-[#123B68]"
              >
                <p>{submitNotice.text}</p>
                <div className="mt-3 flex flex-wrap gap-3">
                  <a
                    href={mailtoFallback}
                    className="inline-flex items-center gap-2 rounded bg-[#07509A] px-4 py-2 text-[13px] font-bold text-[#FFFFFF] hover:bg-[#123B68]"
                  >
                    <Mail className="h-4 w-4" aria-hidden="true" />
                    <span>Send via Email</span>
                  </a>
                  <a
                    href={whatsappFallback}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded bg-[#25D366] px-4 py-2 text-[13px] font-bold text-[#FFFFFF]"
                  >
                    <WhatsAppIcon className="h-4 w-4" />
                    <span>Send via WhatsApp</span>
                  </a>
                </div>
              </div>
            )}

            <div className="mt-7 flex justify-end">
              <button
                type="submit"
                className="inline-flex w-full sm:w-auto items-center justify-center gap-2.5 rounded-md bg-[#FFFFFF] px-8 py-3.5 text-[15px] font-extrabold uppercase tracking-[0.05em] text-[#07509A] shadow-[0_6px_18px_rgba(18,59,104,0.25)] transition-colors duration-200 hover:bg-[#123B68] hover:text-[#FFFFFF] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FFFFFF] focus-visible:ring-offset-2 focus-visible:ring-offset-[#07509A]"
              >
                <Send className="h-4 w-4" strokeWidth={2.5} aria-hidden="true" />
                <span>Submit Enquiry</span>
              </button>
            </div>
          </form>
        </div>
      </section>

      {/* 4. FULL-WIDTH GOOGLE MAP SECTION (Immediately Above Footer) */}
      <section aria-labelledby="find-location-heading" className="w-full bg-[#F5F8FC]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 sm:py-12 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-3">
              <span className="h-[3px] w-8 bg-[#07509A]" aria-hidden="true" />
              <span className="text-[12.5px] font-bold uppercase tracking-[0.18em] text-[#07509A]">
                VISIT OUR OFFICE
              </span>
            </div>
            <h2
              id="find-location-heading"
              className="mt-2.5 text-[28px] sm:text-[34px] font-extrabold leading-[1.12] text-[#123B68]"
            >
              FIND OUR LOCATION
            </h2>
            <p className="mt-2 text-[15px] font-medium text-[#123B68]/80">
              Visit us at our location in IMT Manesar, Gurugram, Haryana.
            </p>
          </div>

          <a
            href={MAP_DIRECTIONS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-md bg-[#07509A] px-5 py-2.5 text-[13.5px] font-bold uppercase tracking-[0.05em] text-[#FFFFFF] transition-colors duration-200 hover:bg-[#123B68] whitespace-nowrap"
          >
            <span>Open in Google Maps</span>
            <ExternalLink className="h-4 w-4" strokeWidth={2.5} aria-hidden="true" />
          </a>
        </div>

        {/* 100% Full-Width Edge-to-Edge Map */}
        <div className="w-full h-[350px] lg:h-[450px] border-t border-[#123B68]/15">
          <iframe
            title="Ranuja Metal Industries Location Map"
            src={MAP_EMBED_URL}
            className="h-full w-full border-0"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        </div>
      </section>

      <CtaSection />
    </div>
  )
}
