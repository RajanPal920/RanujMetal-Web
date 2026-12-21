import { useEffect, useRef, useState } from 'react'
import { Layers, MapPin, Package, ShieldCheck, Wrench } from 'lucide-react'
import featureWarehouse from '../assets/hero-warehouse.jpg'

export default function WhyChooseSection() {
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
      { threshold: 0.1 }
    )

    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  return (
    <section
      id="why-choose-us"
      ref={sectionRef}
      aria-labelledby="why-choose-heading"
      className="relative w-full bg-[#07509A] border-t border-[#123B68]/20 py-16 sm:py-20 lg:py-24 overflow-hidden"
    >
      {/* Subtle Industrial Blueprint Grid Lines (No Gradients) */}
      <div
        className="pointer-events-none absolute inset-0 opacity-60"
        aria-hidden="true"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(255,255,255,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.08) 1px, transparent 1px)',
          backgroundSize: '48px 48px',
        }}
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* TOP AREA: Label + Heading Left + Supporting Description Right */}
        <div
          className={`flex flex-col lg:flex-row lg:items-end lg:justify-between gap-5 lg:gap-10 pb-10 sm:pb-12 border-b border-[#FFFFFF]/20 transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
          }`}
        >
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-3">
              <span className="h-[3px] w-8 bg-[#FFFFFF]" aria-hidden="true" />
              <span className="text-[13px] font-bold uppercase tracking-[0.18em] text-[#FFFFFF]">
                WHY CHOOSE US
              </span>
            </div>
            <h2
              id="why-choose-heading"
              className="mt-3 text-[32px] sm:text-[40px] lg:text-[46px] font-extrabold leading-[1.1] tracking-[-0.02em] text-[#FFFFFF]"
            >
              Why Choose Ranuja Metal Industries?
            </h2>
          </div>

          <p className="max-w-md text-[16px] sm:text-[17px] font-semibold leading-[1.6] text-[#FFFFFF]/90 lg:text-right">
            Your Trusted Partner for Ferrous &amp; Non-Ferrous Metal Supplies.
          </p>
        </div>

        {/* MAIN AREA: 12-Column Asymmetric Blueprint Grid */}
        <div className="mt-10 lg:mt-12 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-7 items-stretch">
          {/* LEFT SIDE (~58%): Large Featured Dark-Blue Panel with Industrial Image */}
          <article
            className={`lg:col-span-7 group flex flex-col overflow-hidden rounded-xl border border-[#FFFFFF]/15 bg-[#123B68] shadow-[0_14px_34px_rgba(18,59,104,0.32)] transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
              isVisible
                ? 'opacity-100 translate-y-0'
                : 'opacity-0 translate-y-8'
            }`}
          >
            {/* Bright, Clear Industrial Warehouse Photo (No Dark Overlay) */}
            <div className="relative h-64 sm:h-80 lg:h-[360px] w-full overflow-hidden bg-[#FFFFFF]">
              <img
                src={featureWarehouse}
                alt="Organized metal stockist warehouse with stainless steel coils, sheets, copper, brass, and aluminium stock"
                className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
              />
              {/* Small Solid Feature Number Tag */}
              <div className="absolute top-4 left-4 rounded bg-[#07509A] px-3 py-1.5 text-[12px] font-bold tracking-[0.14em] text-[#FFFFFF]">
                01 / FEATURED
              </div>
            </div>

            {/* Clean Dark-Blue Content Panel Below Photo */}
            <div className="flex flex-1 flex-col justify-between p-6 sm:p-8 lg:p-9">
              <div>
                <div className="flex h-12 w-12 items-center justify-center rounded-md bg-[#07509A] text-[#FFFFFF] transition-transform duration-300 group-hover:-translate-y-0.5">
                  <Layers className="h-6 w-6" strokeWidth={2.2} aria-hidden="true" />
                </div>
                <h3 className="mt-5 text-[24px] sm:text-[28px] lg:text-[30px] font-extrabold leading-[1.2] tracking-[-0.01em] text-[#FFFFFF]">
                  A Diverse Range of Metal Products
                </h3>
                <p className="mt-3.5 max-w-xl text-[15px] sm:text-[16px] font-medium leading-[1.65] text-[#FFFFFF]/90">
                  Explore a wide selection of stainless steel, copper, brass,
                  aluminium, pipes, fittings, sheets, plates, bars and
                  industrial raw materials.
                </p>
              </div>

              <div className="mt-7 pt-5 border-t border-[#FFFFFF]/15 flex items-center gap-3">
                <span className="h-[3px] w-10 bg-[#07509A]" aria-hidden="true" />
                <span className="text-[12px] font-bold uppercase tracking-[0.16em] text-[#FFFFFF]/80">
                  WIDE PRODUCT RANGE
                </span>
              </div>
            </div>
          </article>

          {/* RIGHT SIDE (~42%): 4 Distinct Asymmetric Feature Blocks */}
          <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 gap-5 lg:gap-6">
            {/* FEATURE 02: Full-Width Horizontal White Card */}
            <article
              style={{ transitionDelay: '100ms' }}
              className={`sm:col-span-2 group flex flex-col justify-between rounded-xl border border-[#123B68]/12 border-l-4 border-l-[#07509A] bg-[#FFFFFF] p-6 shadow-[0_4px_18px_rgba(18,59,104,0.06)] transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-[#07509A] hover:shadow-[0_10px_26px_rgba(18,59,104,0.1)] ${
                isVisible
                  ? 'opacity-100 translate-y-0'
                  : 'opacity-0 translate-y-8'
              }`}
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-md bg-[#F5F8FC] text-[#07509A] transition-colors duration-200 group-hover:bg-[#07509A] group-hover:text-[#FFFFFF]">
                  <ShieldCheck className="h-5 w-5" strokeWidth={2.25} aria-hidden="true" />
                </div>
                <span className="text-[12px] font-bold tracking-[0.16em] text-[#07509A]">
                  02
                </span>
              </div>
              <h3 className="mt-4 text-[19px] sm:text-[20px] font-extrabold leading-[1.25] text-[#123B68]">
                Popular Stainless Steel Grades
              </h3>
              <p className="mt-2 text-[14px] sm:text-[15px] font-medium leading-[1.6] text-[#123B68]/75">
                Our listed stainless steel range includes SS 202, SS 304 and SS
                410 to serve different material requirements.
              </p>
            </article>

            {/* FEATURE 03: Compact Crisp White Card */}
            <article
              style={{ transitionDelay: '180ms' }}
              className={`sm:col-span-1 group flex flex-col justify-between rounded-xl border border-[#123B68]/12 bg-[#FFFFFF] p-5 sm:p-6 shadow-[0_4px_18px_rgba(18,59,104,0.06)] transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-[#07509A] hover:shadow-[0_10px_26px_rgba(18,59,104,0.1)] ${
                isVisible
                  ? 'opacity-100 translate-y-0'
                  : 'opacity-0 translate-y-8'
              }`}
            >
              <div className="flex items-start justify-between gap-2">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-md bg-[#07509A] text-[#FFFFFF] transition-transform duration-200 group-hover:-translate-y-0.5">
                  <Package className="h-5 w-5" strokeWidth={2.2} aria-hidden="true" />
                </div>
                <span className="text-[12px] font-bold tracking-[0.16em] text-[#07509A]">
                  03
                </span>
              </div>
              <h3 className="mt-4 text-[18px] font-extrabold leading-[1.25] text-[#123B68]">
                Ferrous &amp; Non-Ferrous Metal Supply
              </h3>
              <p className="mt-2 text-[14px] font-medium leading-[1.55] text-[#123B68]/75">
                A range of ferrous and non-ferrous metal products including
                stainless steel, copper, brass and aluminium.
              </p>
            </article>

            {/* FEATURE 04: Compact Solid Dark-Blue Accent Card */}
            <article
              style={{ transitionDelay: '240ms' }}
              className={`sm:col-span-1 group flex flex-col justify-between rounded-xl border border-[#FFFFFF]/20 bg-[#123B68] p-5 sm:p-6 shadow-[0_8px_22px_rgba(18,59,104,0.28)] transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-[#FFFFFF]/50 ${
                isVisible
                  ? 'opacity-100 translate-y-0'
                  : 'opacity-0 translate-y-8'
              }`}
            >
              <div className="flex items-start justify-between gap-2">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-md bg-[#FFFFFF] text-[#07509A] transition-transform duration-200 group-hover:-translate-y-0.5">
                  <Wrench className="h-5 w-5" strokeWidth={2.25} aria-hidden="true" />
                </div>
                <span className="text-[12px] font-bold tracking-[0.16em] text-[#FFFFFF]/80">
                  04
                </span>
              </div>
              <h3 className="mt-4 text-[18px] font-extrabold leading-[1.25] text-[#FFFFFF]">
                Multiple Industrial Material Categories
              </h3>
              <p className="mt-2 text-[14px] font-medium leading-[1.55] text-[#FFFFFF]/90">
                Our product range includes pipes, pipe fittings, sheets, plates,
                circles, rings, round bars, hex bars, nuts, bolts and filler
                wires.
              </p>
            </article>

            {/* FEATURE 05: Full-Width Location Card */}
            <article
              style={{ transitionDelay: '300ms' }}
              className={`sm:col-span-2 group flex flex-col justify-between rounded-xl border border-[#123B68]/12 border-b-4 border-b-[#123B68] bg-[#FFFFFF] p-6 shadow-[0_4px_18px_rgba(18,59,104,0.06)] transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-b-[#07509A] hover:shadow-[0_10px_26px_rgba(18,59,104,0.1)] ${
                isVisible
                  ? 'opacity-100 translate-y-0'
                  : 'opacity-0 translate-y-8'
              }`}
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-md bg-[#123B68] text-[#FFFFFF] transition-colors duration-200 group-hover:bg-[#07509A]">
                  <MapPin className="h-5 w-5" strokeWidth={2.25} aria-hidden="true" />
                </div>
                <span className="text-[12px] font-bold tracking-[0.16em] text-[#07509A]">
                  05
                </span>
              </div>
              <h3 className="mt-4 text-[19px] sm:text-[20px] font-extrabold leading-[1.25] text-[#123B68]">
                Located at IMT Manesar
              </h3>
              <p className="mt-2 text-[14px] sm:text-[15px] font-medium leading-[1.6] text-[#123B68]/80">
                Visit Ranuja Metal Industries at AS A Shop, Ground Floor, NH 8,
                IMT Chowk, Manesar, Behind Haryana Hardware, District Gurugram,
                Haryana – 122052.
              </p>
            </article>
          </div>
        </div>
      </div>
    </section>
  )
}
