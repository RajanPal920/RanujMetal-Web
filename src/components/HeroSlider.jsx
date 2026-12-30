import { useCallback, useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react'
import heroWarehouse from '../assets/hero-warehouse.jpg'
import heroStainless from '../assets/hero-stainless.jpg'
import heroPipes from '../assets/hero-pipes.jpg'
import heroBars from '../assets/hero-bars.jpg'

const SLIDES = [
  {
    id: '01',
    label: 'RANUJA METAL INDUSTRIES',
    heading: 'PREMIUM FERROUS & NON-FERROUS METALS',
    description:
      'Your trusted stockist and supplier of stainless steel, copper, brass, aluminium and industrial metal products.',
    products: ['Stainless Steel', 'Copper', 'Brass', 'Aluminium'],
    badgeTitle: 'Complete Stock Range',
    badgeValue: 'Sheets • Coils • Plates • Rods',
    primaryCta: { label: 'Explore Our Products', href: '/products' },
    secondaryCta: { label: 'Get A Quote', href: '/contact' },
    image: heroWarehouse,
    imageAlt:
      'Modern metal stockist warehouse showcasing stainless steel sheets, coils, copper, brass, and aluminium stock',
  },
  {
    id: '02',
    label: 'QUALITY METAL PRODUCTS',
    heading: 'STAINLESS STEEL PRODUCTS & SOLUTIONS',
    description:
      'Supplying precision-grade stainless steel sheets, coils and plates engineered for demanding industrial requirements.',
    products: ['SS 202', 'SS 304', 'SS 410', 'Sheets & Coils'],
    badgeTitle: 'Available SS Grades',
    badgeValue: '202 • 304 • 410 Series',
    primaryCta: { label: 'Explore Products', href: '/materials/stainless-steel-manufacturer-in-haryana' },
    secondaryCta: { label: 'Contact Us', href: '/contact' },
    image: heroStainless,
    imageAlt:
      'Polished stainless steel sheets, reflective coils, and precision-cut metal plates in an industrial warehouse',
  },
  {
    id: '03',
    label: 'INDUSTRIAL PRODUCT RANGE',
    heading: 'PIPES, FITTINGS & INDUSTRIAL MATERIALS',
    description:
      'Comprehensive stock of industrial pipes, pipe fittings, tubes, circles, rings and raw metal materials.',
    products: ['Pipes & Tubes', 'Pipe Fittings', 'Circles', 'Rings'],
    badgeTitle: 'Industrial Supply',
    badgeValue: 'Seamless & Welded Pipes',
    primaryCta: { label: 'View Our Range', href: '/products/pipe-manufacturer-in-manesar' },
    secondaryCta: { label: 'Get In Touch', href: '/contact' },
    image: heroPipes,
    imageAlt:
      'Stainless steel pipes, metal pipe fittings, and industrial tubing neatly arranged in a warehouse',
  },
  {
    id: '04',
    label: 'YOUR RELIABLE METAL PARTNER',
    heading: 'QUALITY MATERIALS. TRUSTED SUPPLY.',
    description:
      'Delivering solid round bars, hex bars, rods and non-ferrous metal stock for commercial and engineering applications.',
    products: ['Round Bars', 'Hex Bars', 'Brass Rods', 'Copper Bars'],
    badgeTitle: 'Precision Bars',
    badgeValue: 'Round • Hex • Square • Flat',
    primaryCta: { label: 'Discover More', href: '/about' },
    secondaryCta: { label: 'Request An Inquiry', href: '/contact' },
    image: heroBars,
    imageAlt:
      'Round bars, hex bars, brass, copper, and aluminium metal stock organized in an industrial warehouse',
  },
]

const AUTOPLAY_INTERVAL = 5500

export default function HeroSlider() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isPaused, setIsPaused] = useState(false)
  const touchStartX = useRef(null)

  const goToSlide = useCallback((index) => {
    setCurrentIndex((index + SLIDES.length) % SLIDES.length)
  }, [])

  const nextSlide = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % SLIDES.length)
  }, [])

  const prevSlide = useCallback(() => {
    setCurrentIndex((prev) => (prev - 1 + SLIDES.length) % SLIDES.length)
  }, [])

  useEffect(() => {
    if (isPaused) return
    const timer = setInterval(nextSlide, AUTOPLAY_INTERVAL)
    return () => clearInterval(timer)
  }, [isPaused, nextSlide])

  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX
  }

  const handleTouchEnd = (e) => {
    if (touchStartX.current === null) return
    const deltaX = e.changedTouches[0].clientX - touchStartX.current
    if (Math.abs(deltaX) > 48) {
      if (deltaX < 0) nextSlide()
      else prevSlide()
    }
    touchStartX.current = null
  }

  const activeSlide = SLIDES[currentIndex]

  return (
    <section
      aria-label="Ranuja Metal Industries Featured Highlights"
      aria-roledescription="carousel"
      className="relative w-full bg-[#F3F6FA] border-b border-[#B8C4D0]/60 overflow-hidden"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      <div className="relative grid grid-cols-1 lg:grid-cols-12 min-h-[640px] lg:h-[710px] xl:h-[740px]">
        {/* LEFT PANEL: Clean Steel White Editorial Content Area (~42-45% width) */}
        <div className="relative z-10 order-2 lg:order-1 lg:col-span-5 flex flex-col justify-between bg-[#FFFFFF] px-5 sm:px-8 lg:pl-12 xl:pl-16 lg:pr-12 py-9 sm:py-11 lg:py-14 lg:border-r lg:border-[#B8C4D0]/50">
          {/* Animated Slide Content */}
          <div key={activeSlide.id} className="my-auto">
            {/* Label */}
            <div
              className="mb-3.5 inline-flex items-center gap-3 transition-all duration-500 ease-out"
              style={{ animation: 'rmiSlideUp 0.45s cubic-bezier(0.22,1,0.36,1) both' }}
            >
              <span className="h-[3px] w-8 bg-[#07509A]" aria-hidden="true" />
              <span className="text-[12px] sm:text-[13px] font-bold uppercase tracking-[0.18em] text-[#07509A]">
                {activeSlide.label}
              </span>
            </div>

            {/* Big Bold Heading */}
            <h1
              className="text-[30px] sm:text-[38px] md:text-[42px] lg:text-[44px] xl:text-[52px] font-extrabold uppercase leading-[1.08] tracking-[-0.015em] text-[#123B68]"
              style={{ animation: 'rmiSlideUp 0.55s cubic-bezier(0.22,1,0.36,1) 0.06s both' }}
            >
              {activeSlide.heading}
            </h1>

            {/* Description */}
            <p
              className="mt-4 max-w-lg text-[15px] sm:text-[16px] xl:text-[17px] font-bold leading-[1.6] text-[#123B68]/85"
              style={{ animation: 'rmiSlideUp 0.6s cubic-bezier(0.22,1,0.36,1) 0.12s both' }}
            >
              {activeSlide.description}
            </p>

            {/* Product Tags */}
            <div
              className="mt-5 flex flex-wrap gap-2"
              style={{ animation: 'rmiSlideUp 0.65s cubic-bezier(0.22,1,0.36,1) 0.18s both' }}
            >
              {activeSlide.products.map((product) => (
                <span
                  key={product}
                  className="inline-flex items-center rounded border border-[#07509A]/25 bg-[#F5F8FC] px-3 py-1.5 text-[12px] sm:text-[13px] font-bold tracking-[0.02em] text-[#123B68]"
                >
                  <span
                    className="mr-1.5 h-1.5 w-1.5 rounded-full bg-[#07509A]"
                    aria-hidden="true"
                  />
                  {product}
                </span>
              ))}
            </div>

            {/* CTA Buttons */}
            <div
              className="mt-7 flex flex-col sm:flex-row items-stretch sm:items-center gap-3"
              style={{ animation: 'rmiSlideUp 0.7s cubic-bezier(0.22,1,0.36,1) 0.24s both' }}
            >
              <Link
                to={activeSlide.primaryCta.href}
                className="group inline-flex items-center justify-center gap-2 rounded-md bg-[#07509A] px-6 py-3.5 text-[15px] font-bold tracking-[0.01em] text-[#FFFFFF] transition-colors duration-200 hover:bg-[#123B68] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#07509A] focus-visible:ring-offset-2 whitespace-nowrap"
              >
                <span>{activeSlide.primaryCta.label}</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                  strokeWidth={2.5}
                  aria-hidden="true"
                />
              </Link>
              <Link
                to={activeSlide.secondaryCta.href}
                className="inline-flex items-center justify-center rounded-md border-2 border-[#123B68] bg-[#FFFFFF] px-6 py-3.5 text-[15px] font-bold tracking-[0.01em] text-[#123B68] transition-colors duration-200 hover:bg-[#123B68] hover:text-[#FFFFFF] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#07509A] focus-visible:ring-offset-2 whitespace-nowrap"
              >
                {activeSlide.secondaryCta.label}
              </Link>
            </div>
          </div>

          {/* Bottom Controls: Pagination + Arrows */}
          <div className="mt-8 pt-5 border-t border-[#123B68]/10 flex items-center justify-between gap-4">
            <div
              className="flex items-center gap-2 sm:gap-3"
              role="tablist"
              aria-label="Choose a slide"
            >
              {SLIDES.map((slide, index) => {
                const isActive = index === currentIndex
                return (
                  <button
                    key={slide.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-label={`Go to slide ${index + 1}`}
                    onClick={() => goToSlide(index)}
                    className={`group flex flex-col items-start gap-1.5 py-1 transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#07509A] rounded ${isActive ? 'w-14 sm:w-20' : 'w-8 sm:w-10'
                      }`}
                  >
                    <span
                      className={`text-[12px] sm:text-[13px] font-bold tracking-[0.08em] transition-colors duration-200 ${isActive
                        ? 'text-[#07509A]'
                        : 'text-[#123B68]/45 group-hover:text-[#123B68]'
                        }`}
                    >
                      {slide.id}
                    </span>
                    <span className="relative block h-[3px] w-full bg-[#B8C4D0]/50 overflow-hidden">
                      {isActive && (
                        <span
                          className="absolute inset-y-0 left-0 bg-[#07509A]"
                          style={{
                            width: '100%',
                            animation: isPaused
                              ? 'none'
                              : `rmiProgress ${AUTOPLAY_INTERVAL}ms linear both`,
                          }}
                        />
                      )}
                    </span>
                  </button>
                )
              })}
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={prevSlide}
                aria-label="Previous slide"
                className="inline-flex h-10 w-10 sm:h-11 sm:w-11 items-center justify-center rounded-md border-2 border-[#123B68]/20 bg-[#FFFFFF] text-[#123B68] transition-colors duration-200 hover:border-[#07509A] hover:bg-[#07509A] hover:text-[#FFFFFF] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#07509A]"
              >
                <ChevronLeft className="h-5 w-5" strokeWidth={2.5} aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={nextSlide}
                aria-label="Next slide"
                className="inline-flex h-10 w-10 sm:h-11 sm:w-11 items-center justify-center rounded-md border-2 border-[#123B68]/20 bg-[#FFFFFF] text-[#123B68] transition-colors duration-200 hover:border-[#07509A] hover:bg-[#07509A] hover:text-[#FFFFFF] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#07509A]"
              >
                <ChevronRight className="h-5 w-5" strokeWidth={2.5} aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        {/* RIGHT PANEL: 100% Clear, Unobstructed Industrial Photography (NO Overlay) */}
        <div className="order-1 lg:order-2 lg:col-span-7 relative h-[300px] sm:h-[380px] md:h-[440px] lg:h-full overflow-hidden bg-[#F5F8FC]">
          {SLIDES.map((slide, index) => {
            const isActive = index === currentIndex
            return (
              <div
                key={slide.id}
                role="group"
                aria-roledescription="slide"
                aria-label={`Slide ${index + 1} of ${SLIDES.length}: ${slide.heading}`}
                aria-hidden={!isActive}
                className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${isActive ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
                  }`}
              >
                <img
                  src={slide.image}
                  alt={slide.imageAlt}
                  className={`h-full w-full object-cover object-center brightness-[1.18] contrast-[1.06] saturate-[1.08] transition-transform duration-[6000ms] ease-out ${isActive ? 'scale-105' : 'scale-100'
                    }`}
                />
              </div>
            )
          })}

          {/* Crisp Floating Product Spec Badge (Bottom-Left of Image) */}
          <div
            key={`badge-${activeSlide.id}`}
            className="absolute bottom-4 left-4 sm:bottom-6 sm:left-6 z-20 rounded-md bg-[#FFFFFF] border-l-4 border-[#07509A] px-4 py-3 sm:px-5 sm:py-3.5 shadow-[0_8px_24px_rgba(18,59,104,0.18)]"
            style={{ animation: 'rmiSlideUp 0.6s cubic-bezier(0.22,1,0.36,1) 0.15s both' }}
          >
            <p className="text-[11px] sm:text-[12px] font-bold uppercase tracking-[0.14em] text-[#07509A]">
              {activeSlide.badgeTitle}
            </p>
            <p className="mt-0.5 text-[13px] sm:text-[15px] font-extrabold text-[#123B68]">
              {activeSlide.badgeValue}
            </p>
          </div>

          {/* Slide Counter Tag (Top-Right of Image) */}
          <div className="absolute top-4 right-4 sm:top-6 sm:right-6 z-20 rounded bg-[#123B68] px-3 py-1.5 text-[12px] font-bold tracking-[0.12em] text-[#FFFFFF]">
            {activeSlide.id} / 0{SLIDES.length}
          </div>
        </div>
      </div>

      {/* Inline Keyframes for Slide Entrance & Progress Bar */}
      <style>{`
        @keyframes rmiSlideUp {
          from {
            opacity: 0;
            transform: translateY(18px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        @keyframes rmiProgress {
          from {
            transform: scaleX(0);
            transform-origin: left;
          }
          to {
            transform: scaleX(1);
            transform-origin: left;
          }
        }
      `}</style>
    </section>
  )
}
