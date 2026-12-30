import { useState } from 'react'
import {
  ArrowRight,
  Building2,
  Car,
  Cog,
  Flame,
  FlaskConical,
  Pill,
  Utensils,
  Zap,
} from 'lucide-react'
import imgOilGas from '../assets/industry-oil-gas.jpg'
import imgConstruction from '../assets/industry-construction.jpg'
import imgAutomotive from '../assets/industry-automotive.jpg'
import imgEngineering from '../assets/industry-engineering.jpg'
import imgPower from '../assets/industry-power.jpg'
import imgChemical from '../assets/industry-chemical.jpg'
import imgFood from '../assets/industry-food.jpg'
import imgPharma from '../assets/industry-pharma.jpg'

const INDUSTRIES = [
  {
    id: '01',
    name: 'Oil & Gas',
    description:
      'Metal materials find applications across oil and gas infrastructure, industrial pipelines and related engineering requirements.',
    materials: 'Stainless Steel, Pipes & Pipe Fittings',
    image: imgOilGas,
    imageAlt: 'Industrial stainless steel pipes and pipeline infrastructure for oil and gas',
    icon: Flame,
    href: '#industries',
  },
  {
    id: '02',
    name: 'Construction & Infrastructure',
    description:
      'Metal products are used across structural construction, infrastructure development and various engineering applications.',
    materials: 'Steel Bars, Sheets & Plates',
    image: imgConstruction,
    imageAlt: 'Structural steel sheets, coils, and warehouse stock for construction and infrastructure',
    icon: Building2,
    href: '#industries',
  },
  {
    id: '03',
    name: 'Automotive',
    description:
      'Metal materials support different automotive manufacturing, fabrication and engineering applications.',
    materials: 'Stainless Steel, Aluminium and Metal Bars',
    image: imgAutomotive,
    imageAlt: 'Precision stainless steel sheets and coils used in automotive manufacturing',
    icon: Car,
    href: '#industries',
  },
  {
    id: '04',
    name: 'Engineering & Manufacturing',
    description:
      'A wide range of metal materials is used in engineering workshops, fabrication and industrial manufacturing applications.',
    materials: 'Stainless Steel, Copper, Brass and Metal Bars',
    image: imgEngineering,
    imageAlt: 'Copper, brass, and aluminium metal stock for engineering and manufacturing',
    icon: Cog,
    href: '#industries',
  },
  {
    id: '05',
    name: 'Power & Energy',
    description:
      'Metal products are used across power infrastructure, industrial equipment and associated engineering applications.',
    materials: 'Stainless Steel, Pipes & Plates',
    image: imgPower,
    imageAlt: 'Industrial metal warehouse supplying power and energy infrastructure',
    icon: Zap,
    href: '#industries',
  },
  {
    id: '06',
    name: 'Chemical & Petrochemical',
    description:
      'Metal materials are used in chemical processing infrastructure, industrial piping and related equipment applications.',
    materials: 'Stainless Steel, Pipes & Pipe Fittings',
    image: imgChemical,
    imageAlt: 'Round bars, hex bars, and industrial metal stock for chemical and petrochemical applications',
    icon: FlaskConical,
    href: '#industries',
  },
  {
    id: '07',
    name: 'Food & Dairy Industry',
    description:
      'Hygienic SS 304 and SS 316 sanitary pipes, TC clamps, reducers and fittings for food, beverage and dairy processing.',
    materials: 'SS 304 / SS 316 TC Clamps, Reducers & Pipes',
    image: imgFood,
    imageAlt: 'Sanitary stainless steel 304 and 316 pipes for food and dairy processing',
    icon: Utensils,
    href: '#industries',
  },
  {
    id: '08',
    name: 'Pharmaceutical & Medicine',
    description:
      'Corrosion-resistant SS 316 and SS 316L hygienic tubing, TC clamps, reducers and fittings for pharmaceutical plants.',
    materials: 'SS 316 / SS 316L Pipes, TC Clamps & Fittings',
    image: imgPharma,
    imageAlt: 'Stainless steel 316 hygienic piping for pharmaceutical and medicine manufacturing',
    icon: Pill,
    href: '#industries',
  },
]

function IndustryFlipCard({ industry }) {
  const [isFlipped, setIsFlipped] = useState(false)
  const Icon = industry.icon

  const toggleFlip = () => {
    setIsFlipped((prev) => !prev)
  }

  const handleKeyDown = (event) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault()
      toggleFlip()
    }
  }

  return (
    <div
      className="group rmi-flip-perspective h-[410px] w-full cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#07509A] focus-visible:ring-offset-2 rounded-xl"
      role="button"
      tabIndex={0}
      aria-pressed={isFlipped}
      aria-label={`${industry.name} – hover or tap to flip for details`}
      onClick={toggleFlip}
      onKeyDown={handleKeyDown}
    >
      <div
        className={`rmi-flip-inner relative h-full w-full rounded-xl transition-all duration-[800ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none lg:group-hover:-translate-y-1.5 lg:group-hover:[transform:rotateY(180deg)] ${
          isFlipped ? '[transform:rotateY(180deg)]' : ''
        }`}
      >
        {/* FRONT SIDE: Unobstructed Full Clear Image + Aligned Title Footer */}
        <div className="rmi-flip-face absolute inset-0 flex flex-col overflow-hidden rounded-xl border border-[#123B68]/15 bg-[#FFFFFF] shadow-[0_8px_24px_rgba(18,59,104,0.1)]">
          {/* Image Area (100% Clear, Zero Text Overlay) */}
          <div className="relative h-[300px] w-full shrink-0 overflow-hidden bg-[#F5F8FC]">
            <img
              src={industry.image}
              alt={industry.imageAlt}
              className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
            />
            <div className="absolute top-3.5 left-3.5 rounded bg-[#07509A] px-2.5 py-1 text-[12px] font-bold tracking-[0.12em] text-[#FFFFFF]">
              {industry.id}
            </div>
          </div>

          {/* Uniform Height Bottom Title Strip */}
          <div className="flex flex-1 items-center justify-between gap-3 border-t-4 border-[#07509A] bg-[#FFFFFF] px-5 py-4">
            <h3 className="text-[18px] sm:text-[19px] font-extrabold leading-[1.25] text-[#123B68] line-clamp-2">
              {industry.name}
            </h3>
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-[#F5F8FC] text-[#07509A]">
              <Icon className="h-4 w-4" strokeWidth={2.25} aria-hidden="true" />
            </span>
          </div>
        </div>

        {/* BACK SIDE: Clear Industry Image Banner + Structured Aligned Content */}
        <div
          className="rmi-flip-face rmi-flip-back absolute inset-0 flex flex-col overflow-hidden rounded-xl border-2 border-[#07509A] bg-[#123B68] shadow-[0_12px_30px_rgba(18,59,104,0.2)]"
          aria-hidden={!isFlipped}
        >
          {/* Clear Image Visible After Flip */}
          <div className="relative h-[145px] w-full shrink-0 overflow-hidden bg-[#07509A]">
            <img
              src={industry.image}
              alt={industry.imageAlt}
              className="h-full w-full object-cover object-center"
            />
            <div className="absolute top-3 left-3 flex h-9 w-9 items-center justify-center rounded-md bg-[#07509A] text-[#FFFFFF] shadow">
              <Icon className="h-4 w-4" strokeWidth={2.25} aria-hidden="true" />
            </div>
          </div>

          {/* Uniform Content Area */}
          <div className="flex flex-1 flex-col justify-between p-5 border-t-4 border-[#07509A]">
            <div>
              <h3 className="text-[19px] font-extrabold leading-[1.25] text-[#FFFFFF]">
                {industry.name}
              </h3>
              <p className="mt-2.5 text-[13.5px] sm:text-[14px] font-medium leading-[1.55] text-[#FFFFFF]/90">
                {industry.description}
              </p>
            </div>

            <div className="mt-4 pt-3 border-t border-[#FFFFFF]/15">
              <p className="text-[10.5px] font-bold uppercase tracking-[0.14em] text-[#FFFFFF]/65">
                Relevant Materials
              </p>
              <div className="mt-1 flex items-center justify-between gap-3">
                <p className="text-[13px] font-bold text-[#FFFFFF] leading-[1.35]">
                  {industry.materials}
                </p>
                <a
                  href={industry.href}
                  onClick={(e) => e.stopPropagation()}
                  className="inline-flex shrink-0 items-center gap-1 rounded bg-[#07509A] px-3 py-1.5 text-[11.5px] font-bold uppercase tracking-[0.06em] text-[#FFFFFF] transition-colors duration-200 hover:bg-[#FFFFFF] hover:text-[#123B68]"
                >
                  <span>More</span>
                  <ArrowRight className="h-3.5 w-3.5" strokeWidth={2.5} aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default function IndustriesSection() {
  return (
    <section
      id="industries"
      aria-labelledby="industries-heading"
      className="w-full bg-[#F5F8FC] border-t border-[#123B68]/10 py-16 sm:py-20 lg:py-24 overflow-hidden"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-5 lg:gap-10 pb-10 sm:pb-12 border-b border-[#123B68]/10">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-3">
              <span className="h-[3px] w-8 bg-[#07509A]" aria-hidden="true" />
              <span className="text-[13px] font-bold uppercase tracking-[0.18em] text-[#07509A]">
                INDUSTRIES WE SERVE
              </span>
            </div>
            <h2
              id="industries-heading"
              className="mt-3 text-[32px] sm:text-[40px] lg:text-[46px] font-extrabold leading-[1.1] tracking-[-0.02em] text-[#123B68]"
            >
              Industries We Support
            </h2>
          </div>

          <p className="max-w-md text-[15px] sm:text-[16px] font-medium leading-[1.65] text-[#123B68]/75 lg:text-right">
            Our diverse range of ferrous and non-ferrous metal materials caters
            to various industrial and commercial applications.
          </p>
        </div>

        {/* 3-Column Uniform Height 3D Flip Card Grid (last 2 centered on desktop) */}
        <div className="mt-10 lg:mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-6 lg:gap-7 items-stretch">
          {INDUSTRIES.map((industry, index) => (
            <div
              key={industry.id}
              className={index === 6 ? 'lg:col-span-2 lg:col-start-2' : 'lg:col-span-2'}
            >
              <IndustryFlipCard industry={industry} />
            </div>
          ))}
        </div>
      </div>

      {/* True 3D Flip CSS Helpers */}
      <style>{`
        .rmi-flip-perspective {
          perspective: 1400px;
        }
        .rmi-flip-inner {
          transform-style: preserve-3d;
          will-change: transform;
        }
        .rmi-flip-face {
          backface-visibility: hidden;
          -webkit-backface-visibility: hidden;
          transform: translateZ(0);
        }
        .rmi-flip-back {
          transform: rotateY(180deg) translateZ(0);
        }
      `}</style>
    </section>
  )
}
