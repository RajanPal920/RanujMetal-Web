// OurStrength.jsx
import { useEffect, useRef, useState } from 'react'
import imgStrengths from '../assets/strengths-warehouse.jpg' // replace with your actual asset

const STRENGTHS = [
  {
    number: '01',
    title: 'Diverse Product Portfolio',
    description:
      'An extensive range of metal products, including stainless steel, copper, brass, aluminium, pipes, fittings, sheets, plates, bars and industrial raw materials.',
  },
  {
    number: '02',
    title: 'Multiple Stainless Steel Grades',
    description:
      'Product availability includes stainless steel grades SS 202, SS 304 and SS 410.',
  },
  {
    number: '03',
    title: 'Ferrous & Non-Ferrous Metals',
    description:
      'Product offerings cover both ferrous and non-ferrous metal categories.',
  },
  {
    number: '04',
    title: 'Wide Industrial Material Selection',
    description:
      'Multiple product forms, including pipes, pipe fittings, sheets, plates, circles, rings, round bars, hex bars, nuts, bolts and filler wires.',
  },
  {
    number: '05',
    title: 'IMT Manesar Business Location',
    description:
      'Located at IMT Chowk, Manesar, Gurugram, Haryana, providing a business address within an established industrial area.',
  },
]

export default function OurStrength() {
  const [visible, setVisible] = useState(false)
  const sectionRef = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.12 }
    )
    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section
      ref={sectionRef}
      aria-labelledby="about-strengths-heading"
      className="w-full bg-[#F5F8FC] border-b border-[#123B68]/10 py-16 sm:py-20 lg:py-24 overflow-hidden"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* ── Editorial Section Heading (matches product range pattern) ── */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-end pb-10 sm:pb-12 border-b border-[#123B68]/12">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-3">
              <span className="h-[3px] w-10 bg-[#07509A]" aria-hidden="true" />
              <span className="text-[12.5px] sm:text-[13px] font-bold uppercase tracking-[0.2em] text-[#07509A]">
                WHY RANUJA METAL INDUSTRIES
              </span>
            </div>
            <h2
              id="about-strengths-heading"
              className="mt-3 text-[32px] sm:text-[42px] lg:text-[48px] font-extrabold leading-[1.08] tracking-[-0.02em] "
            >
              Our Strengths
            </h2>
            <p className="mt-3 text-[18px] sm:text-[20px] font-extrabold leading-[1.3] text-[#123B68]">
              A Diverse Metal Range. A Focus on Industrial Supply.
            </p>
          </div>

          <div className="lg:col-span-5">
            <p className="text-[15px] sm:text-[16px] font-medium leading-[1.65] text-[#123B68]/80">
              At Ranuja Metal Industries, our business is focused on supplying a
              diverse range of ferrous and non-ferrous metal products for
              different industrial material requirements.
            </p>
          </div>
        </div>

        {/* ── Asymmetric 12-Column Composition: 5/7 split (≈45% / 55%) ── */}
        <div className="mt-10 lg:mt-12 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
          {/* LEFT VISUAL AREA — 5 of 12 cols (~45%) */}
          <div className="lg:col-span-5 relative">
            <div
              className={`relative h-full min-h-[300px] sm:min-h-[380px] lg:min-h-[560px] overflow-hidden rounded-lg border border-[#123B68] bg-[#FFFFFF] transition-all duration-700 ease-out ${visible
                ? 'opacity-100 translate-y-0'
                : 'opacity-0 translate-y-4'
                }`}
            >
              <img
                src={imgStrengths}
                alt="Organized stainless steel sheets and plates in an industrial metal warehouse"
                className="h-full w-full object-cover"
                loading="lazy"
              />

              {/* Overlapping blue info label — same radius + tracking as your chips */}
              <div className="absolute bottom-5 left-5 sm:bottom-7 sm:left-7 bg-[#07509A] px-4 py-2.5 rounded">
                <span className="text-[12px] sm:text-[12.5px] font-extrabold uppercase tracking-[0.18em] text-[#FFFFFF]">
                  FERROUS &amp; NON-FERROUS METALS
                </span>
              </div>
            </div>
          </div>

          {/* RIGHT CONTENT AREA — 7 of 12 cols (~55%) */}
          <div className="lg:col-span-7 flex flex-col justify-between">
            <div>
              {STRENGTHS.map((item, index) => {
                // Subtle indent variation on items 2 & 4 — breaks the "generic list" feel
                const indentClass =
                  index === 1 || index === 3 ? 'sm:pl-6 lg:pl-10' : ''

                return (
                  <div
                    key={item.number}
                    className={`group border-b border-[#123B68]/12 transition-all duration-500 ease-out ${visible
                      ? 'opacity-100 translate-y-0'
                      : 'opacity-0 translate-y-4'
                      } ${indentClass} ${index === 0 ? 'pb-5 sm:pb-6' : 'pt-5 sm:pt-6 pb-5 sm:pb-6'
                      }`}
                    style={{
                      transitionDelay: visible
                        ? `${index * 90 + 120}ms`
                        : '0ms',
                    }}
                  >
                    <div className="flex items-start gap-4 sm:gap-5">
                      {/* Oversized blue number — uses same font-extrabold weight */}
                      <span
                        className="shrink-0 text-[36px] sm:text-[44px] lg:text-[48px] font-extrabold leading-[0.9] tracking-[-0.02em] text-[#07509A] transition-colors duration-200 group-hover:text-[#123B68]"
                        style={{
                          opacity: visible ? 1 : 0,
                          transition: `opacity 0.5s ease ${visible ? `${index * 90 + 180}ms` : '0ms'
                            }`,
                        }}
                        aria-hidden="true"
                      >
                        {item.number}
                      </span>

                      <div className="pt-1">
                        <h3 className="text-[18px] sm:text-[20px] font-extrabold leading-[1.25] text-[#123B68] transition-colors duration-200 group-hover:text-[#07509A]">
                          {item.title}
                        </h3>
                        <p className="mt-1.5 text-[14px] sm:text-[15px] font-medium leading-[1.65] text-[#123B68]/80">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>

            {/* Wide horizontal closing statement — mirrors your "Different materials..." accent line */}
            <div
              className={`mt-7 sm:mt-8 pt-5 sm:pt-6 border-t-2 border-[#07509A] transition-all duration-700 ease-out ${visible
                ? 'opacity-100 translate-y-0'
                : 'opacity-0 translate-y-4'
                }`}
              style={{ transitionDelay: visible ? '720ms' : '0ms' }}
            >
              <p className="text-[15px] sm:text-[16px] font-extrabold leading-[1.4] text-[#123B68]">
                A Broad Selection of Metals for Diverse Industrial Requirements.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Reduced-motion support */}
      <style>{`
        @media (prefers-reduced-motion: reduce) {
          * {
            transition: none !important;
            animation: none !important;
          }
        }
      `}</style>
    </section>
  )
}