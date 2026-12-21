import { useEffect, useRef, useState } from 'react'
import { Mail, MapPin, Phone } from 'lucide-react'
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
      className="relative w-full border-t border-[#123B68]/20 py-16 sm:py-20 lg:py-24 overflow-hidden bg-[#123B68]"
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
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* LEFT: Main CTA Heading & Action Buttons */}
          <div
            className={`lg:col-span-7 transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
              isVisible
                ? 'opacity-100 translate-y-0'
                : 'opacity-0 translate-y-8'
            }`}
          >
            <div className="inline-flex items-center gap-3">
              <span className="h-[3px] w-8 bg-[#FFFFFF]" aria-hidden="true" />
              <span className="text-[13px] font-bold uppercase tracking-[0.18em] text-[#FFFFFF]">
                LET&apos;S CONNECT
              </span>
            </div>

            <h2
              id="cta-heading"
              className="mt-4 text-[34px] sm:text-[42px] lg:text-[50px] font-extrabold leading-[1.1] tracking-[-0.02em] text-[#FFFFFF]"
            >
              Looking for Quality Metal Materials?
            </h2>

            <p className="mt-5 max-w-xl text-[16px] sm:text-[17px] font-medium leading-[1.65] text-[#FFFFFF]/90">
              Connect with Ranuja Metal Industries for a wide range of ferrous
              and non-ferrous metal products. Get in touch with our team for
              your industrial material requirements.
            </p>

            {/* Primary & Secondary Action Buttons */}
            <div className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
              <a
                href="tel:+919649253077"
                className="group inline-flex items-center justify-center gap-2.5 rounded-md bg-[#07509A] px-7 py-4 text-[15px] font-bold uppercase tracking-[0.05em] text-[#FFFFFF] shadow-[0_8px_22px_rgba(7,80,154,0.35)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#FFFFFF] hover:text-[#123B68] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FFFFFF] focus-visible:ring-offset-2 focus-visible:ring-offset-[#123B68]"
              >
                <Phone className="h-5 w-5 transition-transform duration-200 group-hover:scale-110" strokeWidth={2.25} aria-hidden="true" />
                <span>Call Us Now</span>
              </a>

              <a
                href="https://wa.me/919649253077"
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center justify-center gap-2.5 rounded-md border-2 border-[#FFFFFF] bg-transparent px-7 py-4 text-[15px] font-bold uppercase tracking-[0.05em] text-[#FFFFFF] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#FFFFFF] hover:text-[#123B68] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FFFFFF] focus-visible:ring-offset-2 focus-visible:ring-offset-[#123B68]"
              >
                <WhatsAppIcon className="h-5 w-5 transition-transform duration-200 group-hover:scale-110" />
                <span>WhatsApp Us</span>
              </a>
            </div>

            {/* Company Tagline */}
            <p className="mt-7 inline-flex items-center gap-2.5 text-[14px] sm:text-[15px] font-semibold italic text-[#FFFFFF]/85">
              <span className="h-[2px] w-6 bg-[#07509A]" aria-hidden="true" />
              <span>&ldquo;Your Partner in Ferrous &amp; Non-Ferrous Metals.&rdquo;</span>
            </p>
          </div>

          {/* RIGHT: Floating Contact Information Panel */}
          <div
            id="quote"
            className={`lg:col-span-5 transition-all duration-700 delay-150 ease-[cubic-bezier(0.22,1,0.36,1)] ${
              isVisible
                ? 'opacity-100 translate-y-0'
                : 'opacity-0 translate-y-8'
            }`}
          >
            <div className="rounded-xl border border-[#FFFFFF]/20 border-t-[5px] border-t-[#07509A] bg-[#FFFFFF] p-6 sm:p-8 shadow-[0_18px_44px_rgba(18,59,104,0.38)]">
              <span className="inline-block text-[11.5px] font-bold uppercase tracking-[0.16em] text-[#07509A]">
                CONTACT DETAILS
              </span>
              <h3 className="mt-1.5 text-[24px] sm:text-[26px] font-extrabold leading-[1.2] text-[#123B68]">
                Ranuja Metal Industries
              </h3>
              <span
                className="mt-3 block h-[3px] w-12 bg-[#07509A]"
                aria-hidden="true"
              />

              <div className="mt-6 space-y-5">
                {/* Phone Numbers */}
                <div className="flex items-start gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-md bg-[#F5F8FC] text-[#07509A]">
                    <Phone className="h-5 w-5" strokeWidth={2.25} aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-[11.5px] font-bold uppercase tracking-[0.12em] text-[#123B68]/60">
                      Phone Numbers
                    </p>
                    <div className="mt-1 flex flex-col gap-1">
                      <a
                        href="tel:+919649253077"
                        className="text-[15px] sm:text-[16px] font-bold text-[#123B68] transition-colors duration-200 hover:text-[#07509A]"
                      >
                        +91 9649253077
                      </a>
                      <a
                        href="tel:+919829597388"
                        className="text-[15px] sm:text-[16px] font-bold text-[#123B68] transition-colors duration-200 hover:text-[#07509A]"
                      >
                        +91 9829597388
                      </a>
                    </div>
                  </div>
                </div>

                {/* Email */}
                <div className="flex items-start gap-4 pt-4 border-t border-[#123B68]/10">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-md bg-[#F5F8FC] text-[#07509A]">
                    <Mail className="h-5 w-5" strokeWidth={2.25} aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[11.5px] font-bold uppercase tracking-[0.12em] text-[#123B68]/60">
                      Email Address
                    </p>
                    <a
                      href="mailto:ranujametalsindustries@gmail.com"
                      className="mt-1 block break-all text-[14px] sm:text-[15px] font-bold text-[#123B68] transition-colors duration-200 hover:text-[#07509A]"
                    >
                      ranujametalsindustries@gmail.com
                    </a>
                  </div>
                </div>

                {/* Address */}
                <div className="flex items-start gap-4 pt-4 border-t border-[#123B68]/10">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-md bg-[#F5F8FC] text-[#07509A]">
                    <MapPin className="h-5 w-5" strokeWidth={2.25} aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-[11.5px] font-bold uppercase tracking-[0.12em] text-[#123B68]/60">
                      Business Address
                    </p>
                    <p className="mt-1 text-[14px] sm:text-[15px] font-semibold leading-[1.55] text-[#123B68]">
                      AS A Shop, Ground Floor, NH 8, IMT Chowk, Manesar, Behind
                      Haryana Hardware, District Gurugram, Haryana – 122052.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
