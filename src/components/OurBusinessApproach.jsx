// OurBusinessApproach.jsx
import { useEffect, useRef, useState } from 'react'
import { ArrowRight } from 'lucide-react'
import imgSelection from '../assets/approach-selection.jpg'   // organized metal stock
import imgMaterials from '../assets/approach-materials.jpg'   // SS + copper + brass + aluminium
import imgSupply from '../assets/approach-supply.jpg'         // pipes, fittings, bars, fasteners

const PILLARS = [
    {
        number: '01',
        title: 'Wide Product Selection',
        description:
            'We offer a diverse selection of industrial metal products, covering different material categories and product forms.',
        image: imgSelection,
        imageAlt: 'Organized industrial metal stock with sheets, plates, pipes and bars',
        featured: false,
    },
    {
        number: '02',
        title: 'Multiple Material Categories',
        description:
            'Our product portfolio includes stainless steel grades SS 202, SS 304 and SS 410, along with copper, brass and aluminium.',
        image: imgMaterials,
        imageAlt: 'Stainless steel, copper, brass and aluminium metal materials',
        featured: true,
    },
    {
        number: '03',
        title: 'Industrial Product Supply',
        description:
            'Our product range includes pipes, pipe fittings, sheets, plates, circles, rings, round bars, hex bars, nuts, bolts and filler wires.',
        image: imgSupply,
        imageAlt: 'Industrial pipes, fittings, metal bars and fasteners',
        featured: false,
    },
]
function OurBusinessApproach() {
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
            aria-labelledby="about-business-approach-heading"
            className="w-full bg-[#FFFFFF] border-b border-[#123B68]/10 py-16 sm:py-20 lg:py-24 overflow-hidden"
        >
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                {/* ── Editorial Section Heading (same pattern as previous sections) ── */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-end pb-10 sm:pb-12 border-b border-[#123B68]/12">
                    <div className="lg:col-span-7">
                        <div className="inline-flex items-center gap-3">
                            <span className="h-[3px] w-10 bg-[#07509A]" aria-hidden="true" />
                            <span className="text-[12.5px] sm:text-[13px] font-bold uppercase tracking-[0.2em] text-[#07509A]">
                                HOW WE WORK
                            </span>
                        </div>
                        <h2
                            id="about-business-approach-heading"
                            className="mt-3 text-[32px] sm:text-[42px] lg:text-[48px] font-extrabold leading-[1.08] tracking-[-0.02em] text-[#123B68]"
                        >
                            Our Business Approach
                        </h2>
                        <p className="mt-3 text-[18px] sm:text-[20px] font-extrabold leading-[1.3] text-[#123B68]">
                            Focused on Metal Products. Built Around Industrial Requirements.
                        </p>
                    </div>

                    <div className="lg:col-span-5">
                        <p className="text-[15px] sm:text-[16px] font-medium leading-[1.65] text-[#123B68]/80">
                            Ranuja Metal Industries focuses on supplying a diverse selection of
                            ferrous and non-ferrous metal products, bringing multiple material
                            categories and product forms together for different industrial
                            requirements.
                        </p>
                    </div>
                </div>

                {/* ── Horizontal 3-Stage Industrial Workflow ── */}
                <div className="relative mt-10 lg:mt-14">
                    {/* Connecting horizontal blue line — desktop only, animates progressively */}
                    <div
                        className="hidden lg:block absolute top-[88px] left-[8%] right-[8%] h-[2px] bg-[#07509A]/20 origin-left transition-transform duration-1000 ease-out"
                        style={{ transform: visible ? 'scaleX(1)' : 'scaleX(0)' }}
                        aria-hidden="true"
                    />
                    {/* Connecting vertical line — mobile only */}
                    <div
                        className="lg:hidden absolute left-[19px] top-[100px] bottom-[100px] w-[2px] bg-[#07509A]/20 origin-top transition-transform duration-1000 ease-out"
                        style={{ transform: visible ? 'scaleY(1)' : 'scaleY(0)' }}
                        aria-hidden="true"
                    />

                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 items-start">
                        {PILLARS.map((pillar, index) => {
                            const isFeatured = pillar.featured
                            // Varied column widths: 4 / 4 / 4 but featured gets extra height + dark treatment
                            const colSpan = 'lg:col-span-4'
                            // Varied image heights per stage
                            const imageHeight = isFeatured
                                ? 'h-64 sm:h-80 lg:h-[300px]'
                                : index === 0
                                    ? 'h-56 sm:h-64 lg:h-[240px]'
                                    : 'h-56 sm:h-64 lg:h-[240px]'

                            return (
                                <article
                                    key={pillar.number}
                                    className={`${colSpan} group relative transition-all duration-500 ease-out ${visible
                                        ? 'opacity-100 translate-y-0'
                                        : 'opacity-0 translate-y-6'
                                        }`}
                                    style={{
                                        transitionDelay: visible ? `${index * 140 + 150}ms` : '0ms',
                                    }}
                                >
                                    {/* Number indicator sitting on the connecting line */}
                                    <div className="relative z-10 mb-4 sm:mb-5 flex items-center gap-3">
                                        <span
                                            className={`inline-flex items-center justify-center w-12 h-12 sm:w-14 sm:h-14 rounded-lg border-2 ${isFeatured
                                                ? 'bg-[#07509A] border-[#07509A] text-[#FFFFFF]'
                                                : 'bg-[#FFFFFF] border-[#123B68]/15 text-[#07509A]'
                                                } text-[18px] sm:text-[20px] font-extrabold tracking-[-0.02em] transition-colors duration-200 group-hover:border-[#07509A]`}
                                            aria-hidden="true"
                                        >
                                            {pillar.number}
                                        </span>
                                        {/* Small directional arrow after the number */}
                                        <ArrowRight
                                            className={`h-4 w-4 transition-transform duration-300 ${isFeatured
                                                ? 'text-[#07509A]'
                                                : 'text-[#123B68]/40'
                                                } group-hover:translate-x-1`}
                                            strokeWidth={2.5}
                                            aria-hidden="true"
                                        />
                                    </div>

                                    {/* Image block with varied height + reveal */}
                                    <div
                                        className={`relative ${imageHeight} overflow-hidden rounded-lg border ${isFeatured
                                            ? 'border-[#07509A]'
                                            : 'border-[#123B68]/15'
                                            } bg-[#F5F8FC] transition-all duration-700 ease-out`}
                                        style={{
                                            transitionDelay: visible
                                                ? `${index * 140 + 250}ms`
                                                : '0ms',
                                        }}
                                    >
                                        <img
                                            src={pillar.image}
                                            alt={pillar.imageAlt}
                                            className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                                            loading="lazy"
                                        />
                                    </div>

                                    {/* Text block */}
                                    <div
                                        className={`mt-5 sm:mt-6 ${isFeatured
                                            ? 'p-5 sm:p-6 rounded-lg bg-[#123B68]'
                                            : ''
                                            }`}
                                    >
                                        <h3
                                            className={`text-[19px] sm:text-[21px] font-extrabold leading-[1.25] ${isFeatured ? 'text-[#FFFFFF]' : 'text-[#123B68]'
                                                }`}
                                        >
                                            {pillar.title}
                                        </h3>
                                        <p
                                            className={`mt-2 text-[14px] sm:text-[15px] font-medium leading-[1.65] ${isFeatured
                                                ? 'text-[#FFFFFF]/80'
                                                : 'text-[#123B68]/80'
                                                }`}
                                        >
                                            {pillar.description}
                                        </p>
                                    </div>
                                </article>
                            )
                        })}
                    </div>
                </div>

                {/* ── Closing Statement Panel (dark blue, full width) ── */}
                <div
                    className={`mt-14 lg:mt-20 rounded-lg bg-[#123B68] overflow-hidden transition-all duration-700 ease-out ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
                        }`}
                    style={{ transitionDelay: visible ? '650ms' : '0ms' }}
                >
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center p-7 sm:p-9 lg:p-12">
                        <div className="lg:col-span-8">
                            <span
                                className="inline-block h-[3px] w-10 bg-[#07509A] mb-4"
                                aria-hidden="true"
                            />
                            <p className="text-[22px] sm:text-[26px] lg:text-[30px] font-extrabold leading-[1.2] tracking-[-0.01em] text-[#FFFFFF]">
                                A Diverse Range of Metals for Different Industrial Material
                                Requirements.
                            </p>
                            <p className="mt-3 text-[15px] sm:text-[16px] font-medium leading-[1.65] text-[#FFFFFF]/75">
                                Explore the product categories and materials offered by Ranuja
                                Metal Industries.
                            </p>
                        </div>

                        <div className="lg:col-span-4 flex lg:justify-end">
                            <a
                                href="/products"
                                className="group/btn inline-flex items-center gap-2 rounded bg-[#07509A] px-5 py-3 text-[13px] font-bold uppercase tracking-[0.08em] text-[#FFFFFF] transition-colors duration-200 hover:bg-[#FFFFFF] hover:text-[#07509A]"
                            >
                                <span>Explore Our Products</span>
                                <ArrowRight
                                    className="h-4 w-4 transition-transform duration-200 group-hover/btn:translate-x-1"
                                    strokeWidth={2.5}
                                    aria-hidden="true"
                                />
                            </a>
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

export default OurBusinessApproach