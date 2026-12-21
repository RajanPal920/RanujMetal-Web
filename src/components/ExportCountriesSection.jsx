import { Globe2 } from 'lucide-react'
import { EXPORT_COUNTRIES } from '../data/exportCountries'
import CountryCard from './CountryCard'
import exportPortBg from '../assets/export-port-bg.jpg'

export default function ExportCountriesSection() {
  return (
    <section
      id="export-countries"
      aria-labelledby="export-countries-heading"
      className="relative w-full border-t border-[#123B68]/20 py-16 sm:py-20 lg:py-24 overflow-hidden"
    >
      {/* Full-Width International Shipping Port Background Image */}
      <img
        src={exportPortBg}
        alt="International shipping port with cargo containers and cranes"
        className="absolute inset-0 h-full w-full object-cover object-center"
        aria-hidden="true"
      />

      {/* Solid Dark-Blue Readability Overlay (No Gradients) */}
      <div
        className="absolute inset-0 bg-[#123B68]/65"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading Card-Like Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end pb-10 sm:pb-12 border-b border-[#FFFFFF]/25">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-3">
              <span className="h-[3px] w-8 bg-[#FFFFFF]" aria-hidden="true" />
              <span className="text-[13px] font-bold uppercase tracking-[0.18em] text-[#FFFFFF]">
                OUR GLOBAL REACH
              </span>
            </div>
            <h2
              id="export-countries-heading"
              className="mt-3 text-[32px] sm:text-[40px] lg:text-[46px] font-extrabold leading-[1.1] tracking-[-0.02em] text-[#FFFFFF]"
            >
              Countries We Export
            </h2>
            <p className="mt-4 max-w-2xl text-[15px] sm:text-[16px] font-medium leading-[1.65] text-[#FFFFFF]/90">
              Connecting quality metal products with international markets
              through our diverse range of ferrous and non-ferrous materials.
            </p>
          </div>

          {/* Secondary Minimal Global Connectivity Visual */}
          <div
            className="hidden lg:flex lg:col-span-5 justify-end"
            aria-hidden="true"
          >
            <svg
              viewBox="0 0 360 120"
              className="h-28 w-full max-w-[340px]"
              fill="none"
            >
              <path
                d="M28 84 Q 110 18 190 54"
                stroke="#FFFFFF"
                strokeWidth="1.5"
                strokeDasharray="4 4"
                opacity="0.6"
              />
              <path
                d="M190 54 Q 260 14 332 62"
                stroke="#FFFFFF"
                strokeWidth="1.5"
                strokeDasharray="4 4"
                opacity="0.6"
              />
              <path
                d="M72 96 Q 175 112 292 84"
                stroke="#FFFFFF"
                strokeWidth="1.2"
                strokeDasharray="3 4"
                opacity="0.4"
              />
              <circle cx="28" cy="84" r="4.5" fill="#FFFFFF" opacity="0.7" />
              <circle cx="72" cy="96" r="4" fill="#FFFFFF" opacity="0.85" />
              <circle cx="190" cy="54" r="9" fill="#07509A" opacity="0.6" />
              <circle cx="190" cy="54" r="5" fill="#FFFFFF" />
              <circle cx="292" cy="84" r="4" fill="#FFFFFF" opacity="0.85" />
              <circle cx="332" cy="62" r="4.5" fill="#FFFFFF" opacity="0.7" />
            </svg>
          </div>
        </div>

        {/* Data-Driven Country Cards Over Port Background */}
        {EXPORT_COUNTRIES.length > 0 ? (
          <div className="mt-10 lg:mt-12 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-5 lg:gap-6">
            {EXPORT_COUNTRIES.map((country) => (
              <CountryCard key={country.code} country={country} />
            ))}
          </div>
        ) : (
          <div className="mt-10 lg:mt-12 flex flex-col items-center justify-center rounded-xl border border-[#FFFFFF]/25 bg-[#FFFFFF]/95 px-6 py-14 text-center shadow-[0_14px_36px_rgba(18,59,104,0.28)]">
            <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#07509A] text-[#FFFFFF]">
              <Globe2 className="h-7 w-7" strokeWidth={2} aria-hidden="true" />
            </div>
            <h3 className="mt-5 text-[20px] font-extrabold text-[#123B68]">
              Confirmed Export Countries Ready to Add
            </h3>
            <p className="mt-2 max-w-lg text-[14px] sm:text-[15px] font-medium leading-[1.6] text-[#123B68]/80">
              Share your verified list of export destination countries to
              populate this grid with official national flag cards via{' '}
              <code className="rounded bg-[#F5F8FC] px-1.5 py-0.5 text-[13px] font-bold text-[#07509A] border border-[#123B68]/10">
                src/data/exportCountries.js
              </code>
              .
            </p>
          </div>
        )}
      </div>
    </section>
  )
}
