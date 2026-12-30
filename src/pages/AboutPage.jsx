import { useEffect } from 'react'
import { ArrowRight, MapPin } from 'lucide-react'
import { updatePageSeo } from '../utils/seo'
import aboutWarehouse from '../assets/about-warehouse.jpg'
import aboutMetals from '../assets/about-metals.jpg'
import AboutWhoWeAreSection from '../components/AboutWhoWeAreSection'
import AboutProductRangeSection from '../components/AboutProductRangeSection'
import OurStrengths from '../components/OurStrengths'
import OurBusinessApproach from '../components/OurBusinessApproach'

export default function AboutPage() {
  useEffect(() => {
    updatePageSeo({
      title: 'About Ranuja Metal Industries | Ferrous & Non-Ferrous Metal Supplier',
      description:
        'Learn about Ranuja Metal Industries, a ferrous metal stockist and non-ferrous metal supplier of stainless steel (SS 202, SS 304, SS 410), copper, brass, aluminium and industrial metal products.',
      keywords:
        'Ranuja Metal Industries, Ferrous Metal Stockist, Non Ferrous Metal Supplier, Metal Stockist and Supplier',
      path: '/about',
    })
  }, [])

  return (
    <>
      <section
        aria-labelledby="about-hero-heading"
        className="relative w-full bg-[#07509A] border-b-4 border-[#123B68] py-12 sm:py-14 lg:py-4.5 overflow-hidden"
      >
        {/* Subtle Architectural Blueprint Grid (No Gradients) */}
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
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
            {/* LEFT: Bold White Editorial Content */}
            <div className="lg:col-span-6 rmi-about-fade">
              <div className="inline-flex items-center gap-3 rounded-full border border-[#FFFFFF]/25 bg-[#123B68]/60 px-4 py-1.5">
                <span className="h-2 w-2 rounded-full bg-[#FFFFFF]" aria-hidden="true" />
                <span className="text-[11.5px] sm:text-[12px] font-bold uppercase tracking-[0.2em] text-[#FFFFFF]">
                  ABOUT RANUJA METAL INDUSTRIES
                </span>
              </div>

              <h1
                id="about-hero-heading"
                className="mt-6 text-[34px] sm:text-[44px] lg:text-[50px] xl:text-[56px] font-extrabold leading-[1.07] tracking-[-0.02em] text-[#FFFFFF]"
              >
                Your Trusted Source for Ferrous &amp; Non-Ferrous Metals
              </h1>

              <span
                className="mt-6 block h-[4px] w-16 bg-[#FFFFFF]"
                aria-hidden="true"
              />

              <p className="mt-6 max-w-xl text-[15.5px] sm:text-[17px] font-medium leading-[1.7] text-[#FFFFFF]/90">
                Ranuja Metal Industries is a stockist and supplier of ferrous
                and non-ferrous metals, offering a diverse range of industrial
                metal products. Our product range includes stainless steel,
                copper, brass, aluminium, pipes, fittings, sheets, plates, bars
                and other industrial raw materials.
              </p>

              {/* High-Contrast Action Buttons */}
              <div className="mt-9 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
                <a
                  href="/products"
                  className="group inline-flex items-center justify-center gap-2.5 rounded-md bg-[#FFFFFF] px-7 py-3.5 text-[14.5px] font-bold uppercase tracking-[0.05em] text-[#07509A] shadow-[0_8px_22px_rgba(18,59,104,0.28)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#123B68] hover:text-[#FFFFFF] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FFFFFF] focus-visible:ring-offset-2 focus-visible:ring-offset-[#07509A] whitespace-nowrap"
                >
                  <span>Explore Our Products</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                    strokeWidth={2.5}
                    aria-hidden="true"
                  />
                </a>

                <a
                  href="/contact"
                  className="inline-flex items-center justify-center rounded-md border-2 border-[#FFFFFF] bg-transparent px-7 py-3.5 text-[14.5px] font-bold uppercase tracking-[0.05em] text-[#FFFFFF] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#FFFFFF] hover:text-[#123B68] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FFFFFF] focus-visible:ring-offset-2 focus-visible:ring-offset-[#07509A] whitespace-nowrap"
                >
                  Contact Us
                </a>
              </div>
            </div>

            {/* RIGHT: Unique Framed Overlapping Industrial Photo Stack */}
            <div className="lg:col-span-6 relative pb-8 sm:pb-16 pl-0 sm:pl-8 rmi-about-reveal">
              {/* Crisp White Architectural Corner Bracket */}
              <div
                className="hidden sm:block absolute -top-4 -right-3 h-24 w-24 border-t-4 border-r-4 border-[#FFFFFF]"
                aria-hidden="true"
              />

              {/* Primary Large Bright Warehouse Image */}
              <div className="group relative overflow-hidden rounded-xl border-4 border-[#FFFFFF] bg-[#123B68] shadow-[0_18px_44px_rgba(18,59,104,0.38)]">
                <img
                  src={aboutWarehouse}
                  alt="Ranuja Metal Industries stocked metal warehouse with stainless steel sheets, coils, and industrial pipes"
                  className="aspect-[16/11] w-full object-cover object-center brightness-[1.12] contrast-[1.05] transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
              </div>

              {/* Overlapping Supporting Metal Stock Image */}
              <div className="relative sm:absolute sm:bottom-0 sm:left-0 mt-4 sm:mt-0 w-full sm:w-[54%] overflow-hidden rounded-lg border-4 border-[#FFFFFF] bg-[#123B68] shadow-[0_16px_38px_rgba(0,0,0,0.32)] group">
                <img
                  src={aboutMetals}
                  alt="Copper rods, brass round bars, and brushed aluminium bars stocked in racks"
                  className="aspect-[16/10] w-full object-cover object-center brightness-[1.12] contrast-[1.05] transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                />
              </div>

              {/* Location Tag */}
              <div className="hidden sm:inline-flex absolute bottom-5 right-3 items-center gap-2 rounded-md bg-[#FFFFFF] px-4 py-2.5 text-[12.5px] font-extrabold tracking-[0.04em] text-[#123B68] shadow-[0_10px_24px_rgba(0,0,0,0.22)]">
                <MapPin className="h-4 w-4 text-[#07509A]" strokeWidth={2.5} aria-hidden="true" />
                <span>IMT Manesar, Gurugram</span>
              </div>
            </div>
          </div>
        </div>

        {/* Subtle Reduced-Motion-Safe Entrance Animations */}
        <style>{`
          .rmi-about-fade {
            animation: rmiAboutUp 0.65s cubic-bezier(0.22, 1, 0.36, 1) both;
          }
          .rmi-about-reveal {
            animation: rmiAboutUp 0.75s cubic-bezier(0.22, 1, 0.36, 1) 0.12s both;
          }
          @keyframes rmiAboutUp {
            from {
              opacity: 0;
              transform: translateY(20px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }
          @media (prefers-reduced-motion: reduce) {
            .rmi-about-fade,
            .rmi-about-reveal {
              animation: none;
            }
          }
        `}</style>
      </section>

      <AboutWhoWeAreSection />
      <AboutProductRangeSection />
      <OurStrengths />
      <OurBusinessApproach />
    </>
  )
}
