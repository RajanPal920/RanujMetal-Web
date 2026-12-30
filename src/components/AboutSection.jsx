import { useEffect, useRef, useState } from 'react'
import { ArrowRight, Layers, MapPin, Package, ShieldCheck } from 'lucide-react'
import aboutWarehouse from '../assets/about-warehouse.jpg'
import aboutMetals from '../assets/about-metals.jpg'

const HIGHLIGHTS = [
  {
    id: '01',
    title: 'FERROUS METALS',
    description: 'Stainless steel SS 202, 304, 316, 316L, 410 etc.',
    icon: ShieldCheck,
  },
  {
    id: '02',
    title: 'NON-FERROUS METALS',
    description: 'Copper, Brass and Aluminium.',
    icon: Layers,
  },
  {
    id: '03',
    title: 'INDUSTRIAL MATERIALS',
    description:
      'Pipes, fittings, sheets, plates, bars, fasteners and other industrial raw materials.',
    icon: Package,
  },
]

export default function AboutSection() {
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
      id="about"
      ref={sectionRef}
      aria-labelledby="about-heading"
      className="w-full bg-[#FFFFFF] py-16 sm:py-20 lg:py-24 border-t border-[#123B68]/10 overflow-hidden"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Asymmetric Editorial Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          {/* LEFT: Asymmetric Image Composition */}
          <div
            className={`lg:col-span-6 relative pb-10 sm:pb-14 pr-0 sm:pr-8 transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
              isVisible
                ? 'opacity-100 translate-y-0'
                : 'opacity-0 translate-y-8'
            }`}
          >
            {/* Subtle Blue Architectural Accent Frame */}
            <div
              className="hidden sm:block absolute -top-4 -left-4 h-24 w-24 border-t-4 border-l-4 border-[#07509A]"
              aria-hidden="true"
            />

            {/* Primary Large Landscape Warehouse Image */}
            <div className="relative overflow-hidden rounded-lg border border-[#123B68]/12 bg-[#F5F8FC] shadow-[0_12px_32px_rgba(18,59,104,0.1)] group">
              <img
                src={aboutWarehouse}
                alt="Ranuja Metal Industries stocked metal warehouse with stainless steel sheets, coils, and industrial pipes"
                className="aspect-[16/11] w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.03]"
              />
            </div>

            {/* Overlapping Smaller Metal Products Image */}
            <div className="relative sm:absolute sm:bottom-0 sm:right-0 mt-4 sm:mt-0 w-full sm:w-[56%] overflow-hidden rounded-lg border-4 border-[#FFFFFF] bg-[#F5F8FC] shadow-[0_14px_34px_rgba(18,59,104,0.18)] group">
              <img
                src={aboutMetals}
                alt="Copper rods, brass round bars, and brushed aluminium bars stocked in racks"
                className="aspect-[16/10] w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.04]"
              />
            </div>

            {/* Bottom-Left Solid Blue Accent Block */}
            <div
              className="hidden sm:block absolute bottom-8 left-4 h-2.5 w-16 bg-[#07509A]"
              aria-hidden="true"
            />
          </div>

          {/* RIGHT: Editorial Company Content */}
          <div
            className={`lg:col-span-6 transition-all duration-700 delay-150 ease-[cubic-bezier(0.22,1,0.36,1)] ${
              isVisible
                ? 'opacity-100 translate-y-0'
                : 'opacity-0 translate-y-8'
            }`}
          >
            {/* Small Label */}
            <div className="inline-flex items-center gap-3">
              <span className="h-[3px] w-8 bg-[#07509A]" aria-hidden="true" />
              <span className="text-[13px] font-bold uppercase tracking-[0.18em] text-[#07509A]">
                WHO WE ARE
              </span>
            </div>

            {/* Large Bold Heading */}
            <h2
              id="about-heading"
              className="mt-3 text-[34px] sm:text-[42px] lg:text-[46px] xl:text-[52px] font-extrabold leading-[1.1] tracking-[-0.02em] text-[#123B68]"
            >
              About Ranuja Metal Industries
            </h2>

            {/* Supporting Subheading */}
            <p className="mt-3 text-[18px] sm:text-[19px] font-bold text-[#07509A]">
              Your Trusted Partner in Ferrous &amp; Non-Ferrous Metals
            </p>

            {/* Authentic Company Introduction */}
            <div className="mt-5 space-y-4 text-[15px] sm:text-[16px] font-medium leading-[1.7] text-[#123B68]/80">
              <p>
                Ranuja Metal Industries is a stockist and supplier of ferrous
                and non-ferrous metals, offering a diverse range of industrial
                metal products to meet varied commercial and industrial needs.
              </p>
              <p>
                Our product range encompasses stainless steel grades{' '}
                <strong className="font-bold text-[#123B68]">
                  SS 202, 304, 316, 316L, 410 etc.
                </strong>
                , alongside{' '}
                <strong className="font-bold text-[#123B68]">
                  copper, brass and aluminium
                </strong>
                . We also supply pipes and pipe fittings, sheets, plates,
                circles, rings, round bars, hex bars, nuts, bolts, filler wires
                and different types of industrial raw materials.
              </p>
            </div>

            {/* Location Detail */}
            <div className="mt-6 flex items-start gap-3 rounded-lg bg-[#F5F8FC] border-l-4 border-[#07509A] px-4 py-3.5">
              <MapPin
                className="mt-0.5 h-5 w-5 shrink-0 text-[#07509A]"
                strokeWidth={2.25}
                aria-hidden="true"
              />
              <p className="text-[14px] sm:text-[15px] font-bold text-[#123B68]">
                Plot No. 432, Banipur Chowk, Bawal Rewari Road, IMT Bawal, Haryana
              </p>
            </div>

            {/* Call to Action Button */}
            <div className="mt-7">
              <a
                href="#about"
                className="group inline-flex items-center justify-center gap-2.5 rounded-md bg-[#07509A] px-7 py-3.5 text-[15px] font-bold uppercase tracking-[0.04em] text-[#FFFFFF] transition-colors duration-200 hover:bg-[#123B68] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#07509A] focus-visible:ring-offset-2"
              >
                <span>Know More About Us</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                  strokeWidth={2.5}
                  aria-hidden="true"
                />
              </a>
            </div>
          </div>
        </div>

        {/* Three Compact Horizontal Information Highlights */}
        <div className="mt-14 lg:mt-16 grid grid-cols-1 md:grid-cols-3 gap-5 lg:gap-6">
          {HIGHLIGHTS.map((item, index) => {
            const Icon = item.icon
            return (
              <div
                key={item.id}
                style={{ transitionDelay: `${200 + index * 100}ms` }}
                className={`flex items-start gap-4 rounded-lg border border-[#123B68]/12 border-t-4 border-t-[#07509A] bg-[#F5F8FC] p-5 sm:p-6 transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] hover:shadow-[0_8px_22px_rgba(18,59,104,0.08)] ${
                  isVisible
                    ? 'opacity-100 translate-y-0'
                    : 'opacity-0 translate-y-6'
                }`}
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-md bg-[#07509A] text-[#FFFFFF]">
                  <Icon className="h-6 w-6" strokeWidth={2.2} aria-hidden="true" />
                </div>
                <div>
                  <h3 className="text-[16px] sm:text-[17px] font-extrabold uppercase tracking-[0.03em] text-[#123B68]">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-[14px] sm:text-[15px] font-medium leading-[1.55] text-[#123B68]/75">
                    {item.description}
                  </p>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
