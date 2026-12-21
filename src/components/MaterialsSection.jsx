import { useEffect, useRef, useState } from 'react'
import { ArrowRight } from 'lucide-react'
import materialStainless from '../assets/product-stainless.jpg'
import materialCopper from '../assets/product-copper-brass.jpg'
import materialBrass from '../assets/about-metals.jpg'
import materialAluminium from '../assets/material-aluminium.jpg'

const MATERIALS = [
  {
    id: '01',
    name: 'Stainless Steel',
    tag: 'FERROUS',
    description:
      'Explore our stainless steel range, including SS 202, SS 304 and SS 410.',
    image: materialStainless,
    imageAlt: 'Stainless steel sheets, polished coil, and round bars',
    imageFit: 'contain',
    featured: true,
    href: '#materials',
  },
  {
    id: '02',
    name: 'Copper',
    tag: 'NON-FERROUS',
    description:
      'Copper materials suitable for various industrial and commercial requirements.',
    image: materialCopper,
    imageAlt: 'Copper sheets, copper rods, and metal stock',
    imageFit: 'contain',
    featured: false,
    href: '#materials',
  },
  {
    id: '03',
    name: 'Brass',
    tag: 'NON-FERROUS',
    description:
      'Brass metal materials for diverse industrial applications.',
    image: materialBrass,
    imageAlt: 'Brass rods, round bars, and metal stock arranged neatly',
    imageFit: 'cover',
    featured: false,
    href: '#materials',
  },
  {
    id: '04',
    name: 'Aluminium',
    tag: 'NON-FERROUS',
    description:
      'Aluminium metal materials for a wide range of industrial requirements.',
    image: materialAluminium,
    imageAlt: 'Aluminium sheets, plates, and solid aluminium bars',
    imageFit: 'contain',
    featured: false,
    href: '#materials',
  },
]

function MaterialCard({ material }) {
  return (
    <article className="group/card flex h-full w-[290px] sm:w-[330px] lg:w-[360px] shrink-0 flex-col overflow-hidden rounded-2xl border-2 border-[#07509A] bg-[#07509A] p-4 shadow-[0_10px_26px_rgba(7,80,154,0.2)] transition-all duration-300 hover:border-[#123B68] hover:bg-[#123B68] hover:shadow-[0_16px_36px_rgba(18,59,104,0.28)]">
      {/* TOP: Clean Rounded White Image Frame Inside Blue Card */}
      <div
        className={`relative w-full overflow-hidden rounded-xl bg-[#FFFFFF] h-52 sm:h-56 lg:h-60 ${
          material.imageFit === 'contain' ? 'p-4' : 'p-0'
        }`}
      >
        <img
          src={material.image}
          alt={material.imageAlt}
          className={`h-full w-full transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/card:scale-105 ${
            material.imageFit === 'contain'
              ? 'object-contain object-center'
              : 'object-cover object-center'
          }`}
        />
      </div>

      {/* BOTTOM: Material Name & Button Only */}
      <div className="flex flex-1 flex-col justify-between gap-4 pt-5 pb-1 px-1">
        <h3 className="text-center text-[22px] sm:text-[24px] font-extrabold leading-[1.2] tracking-[-0.01em] text-[#FFFFFF]">
          {material.name}
        </h3>

        <a
          href={material.href}
          className="group/btn inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#FFFFFF] px-5 py-3 text-[13px] sm:text-[14px] font-bold uppercase tracking-[0.06em] text-[#07509A] transition-colors duration-200 hover:bg-[#F5F8FC] hover:text-[#123B68] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FFFFFF] focus-visible:ring-offset-2 focus-visible:ring-offset-[#07509A]"
        >
          <span>Explore Material</span>
          <ArrowRight
            className="h-4 w-4 transition-transform duration-200 group-hover/btn:translate-x-1"
            strokeWidth={2.5}
            aria-hidden="true"
          />
        </a>
      </div>
    </article>
  )
}

function MaterialsTrack({ ariaHidden = false }) {
  return (
    <div
      className="flex shrink-0 items-stretch gap-6 lg:gap-7 pr-6 lg:pr-7"
      aria-hidden={ariaHidden || undefined}
    >
      {MATERIALS.map((material) => (
        <MaterialCard key={material.id} material={material} />
      ))}
    </div>
  )
}

export default function MaterialsSection() {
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
      id="materials"
      ref={sectionRef}
      aria-labelledby="our-materials-heading"
      className="w-full bg-[#FFFFFF] border-t border-[#123B68]/10 py-16 sm:py-20 lg:py-24 overflow-hidden"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div
          className={`flex flex-col lg:flex-row lg:items-end lg:justify-between gap-5 lg:gap-10 pb-10 sm:pb-12 border-b border-[#123B68]/10 transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
          }`}
        >
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-3">
              <span className="h-[3px] w-8 bg-[#07509A]" aria-hidden="true" />
              <span className="text-[13px] font-bold uppercase tracking-[0.18em] text-[#07509A]">
                OUR MATERIALS
              </span>
            </div>
            <h2
              id="our-materials-heading"
              className="mt-3 text-[32px] sm:text-[40px] lg:text-[46px] font-extrabold leading-[1.1] tracking-[-0.02em] text-[#123B68]"
            >
              Explore Our Material Range
            </h2>
          </div>

          <p className="max-w-md text-[15px] sm:text-[16px] font-medium leading-[1.65] text-[#123B68]/75 lg:text-right">
            Discover our range of ferrous and non-ferrous metals for diverse
            industrial and commercial requirements.
          </p>
        </div>
      </div>

      {/* Full-Width Seamless Marquee Card Track (Edge to Edge) */}
      <div
        className={`group/marquee relative mt-10 lg:mt-12 w-full overflow-hidden py-4 transition-opacity duration-700 ${
          isVisible ? 'opacity-100' : 'opacity-0'
        }`}
      >
        <div className="flex w-max rmi-materials-marquee group-hover/marquee:[animation-play-state:paused] motion-reduce:[animation:none]">
          <MaterialsTrack />
          <MaterialsTrack ariaHidden />
        </div>
      </div>

      <style>{`
        .rmi-materials-marquee {
          animation: rmiMaterialsScroll 28s linear infinite;
          will-change: transform;
        }
        @keyframes rmiMaterialsScroll {
          0% {
            transform: translateX(0%);
          }
          100% {
            transform: translateX(-50%);
          }
        }
      `}</style>
    </section>
  )
}
