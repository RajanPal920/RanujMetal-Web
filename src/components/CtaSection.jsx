import { useEffect, useRef, useState } from 'react'
import { Phone } from 'lucide-react'
import { WhatsAppIcon } from './FloatingContactButtons'
import ctaBg from '../assets/about-warehouse.jpg'

export default function CtaSection() {
  const sectionRef = useRef(null)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const node = sectionRef.current
    if (!node) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.12 }
    )

    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  return (
    <section
      id="contact"
      ref={sectionRef}
      aria-labelledby="cta-heading"
      className="relative w-full border-t-[6px] border-[#FFFFFF] py-10 sm:py-12 lg:py-14 overflow-hidden bg-[#123B68]"
    >
      {/* Background Industrial Warehouse Photo */}
      <img
        src={ctaBg}
        alt="Ranuja Metal Industries stocked metal warehouse"
        className="absolute inset-0 h-full w-full object-cover object-center"
        aria-hidden="true"
      />

      {/* Subtle Solid Dark-Blue Overlay for Readability (No Gradients) */}
      <div
        className="absolute inset-0 bg-[#123B68]/72"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div
          id="quote"
          className={`flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8 transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-3">
              <span className="h-[3px] w-8 bg-[#FFFFFF]" aria-hidden="true" />
              <span className="text-[13px] font-bold uppercase tracking-[0.18em] text-[#FFFFFF]">
                LET&apos;S CONNECT
              </span>
            </div>

            <h2
              id="cta-heading"
              className="mt-3 text-[28px] sm:text-[34px] lg:text-[38px] font-extrabold leading-[1.1] tracking-[-0.02em] text-[#FFFFFF]"
            >
              Looking for Quality Metal Materials?
            </h2>

            <p className="mt-3 text-[14.5px] sm:text-[15.5px] font-medium leading-[1.6] text-[#FFFFFF]/90">
              Connect with Ranuja Metal Industries for a wide range of ferrous
              and non-ferrous metal products. Get in touch with our team for
              your industrial material requirements.
            </p>

            {/* Company Tagline */}
            <p className="mt-4 inline-flex items-center gap-2.5 text-[13.5px] sm:text-[14px] font-semibold italic text-[#FFFFFF]/85">
              <span className="h-[2px] w-6 bg-[#07509A]" aria-hidden="true" />
              <span>&ldquo;Your Partner in Ferrous &amp; Non-Ferrous Metals.&rdquo;</span>
            </p>
          </div>

          {/* Primary & Secondary Action Buttons */}
          <div className="flex flex-col sm:flex-row lg:flex-col xl:flex-row shrink-0 items-stretch sm:items-center gap-3.5">
            <a
              href="tel:+919649253077"
              className="group inline-flex items-center justify-center gap-2 rounded-md bg-[#07509A] px-6 py-3 text-[14px] font-bold uppercase tracking-[0.05em] text-[#FFFFFF] shadow-[0_8px_22px_rgba(7,80,154,0.35)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#FFFFFF] hover:text-[#123B68] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FFFFFF] focus-visible:ring-offset-2 focus-visible:ring-offset-[#123B68] whitespace-nowrap"
            >
              <Phone className="h-4.5 w-4.5 transition-transform duration-200 group-hover:scale-110" strokeWidth={2.25} aria-hidden="true" />
              <span>Call Us Now</span>
            </a>

            <a
              href="https://wa.me/919649253077"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center justify-center gap-2 rounded-md border-2 border-[#FFFFFF] bg-transparent px-6 py-3 text-[14px] font-bold uppercase tracking-[0.05em] text-[#FFFFFF] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#FFFFFF] hover:text-[#123B68] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FFFFFF] focus-visible:ring-offset-2 focus-visible:ring-offset-[#123B68] whitespace-nowrap"
            >
              <WhatsAppIcon className="h-4.5 w-4.5 transition-transform duration-200 group-hover:scale-110" />
              <span>WhatsApp Us</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
