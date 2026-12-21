import { ArrowUpRight } from 'lucide-react'
import productStainless from '../assets/product-stainless.jpg'
import productCopperBrass from '../assets/product-copper-brass.jpg'
import productAluminium from '../assets/product-aluminium.jpg'
import productPipes from '../assets/product-pipes.jpg'
import productSheetsCircles from '../assets/product-sheets-circles.jpg'
import productBarsFasteners from '../assets/product-bars-fasteners.jpg'

const PRODUCTS = [
  {
    id: '01',
    title: 'STAINLESS STEEL PRODUCTS',
    description:
      'Explore our range of stainless steel materials including SS 202, SS 304 and SS 410.',
    image: productStainless,
    imageAlt: 'Stainless steel sheets, polished coil, and round bars on white background',
    href: '#products',
  },
  {
    id: '02',
    title: 'COPPER & BRASS PRODUCTS',
    description:
      'Quality copper and brass materials for diverse industrial and commercial applications.',
    image: productCopperBrass,
    imageAlt: 'Polished copper sheets, copper round rods, and brass rods on white background',
    href: '#products',
  },
  {
    id: '03',
    title: 'ALUMINIUM PRODUCTS',
    description:
      'A range of aluminium materials for various industrial requirements.',
    image: productAluminium,
    imageAlt: 'Brushed aluminium sheets, thick plates, and solid bars on white background',
    href: '#products',
  },
  {
    id: '04',
    title: 'PIPES & PIPE FITTINGS',
    description:
      'Industrial pipes and pipe fittings supplied for a wide range of applications.',
    image: productPipes,
    imageAlt: 'Stainless steel pipes, 90-degree elbow, tee, and flange fittings on white background',
    href: '#products',
  },
  {
    id: '05',
    title: 'SHEETS, PLATES, CIRCLES & RINGS',
    description:
      'Different metal sheets, plates, circles and rings for industrial applications.',
    image: productSheetsCircles,
    imageAlt: 'Flat metal sheets, circular discs, and brushed hollow metal rings on white background',
    href: '#products',
  },
  {
    id: '06',
    title: 'BARS, FASTENERS & FILLER WIRES',
    description:
      'Round bars, hex bars, nuts, bolts, filler wires and industrial raw materials.',
    image: productBarsFasteners,
    imageAlt: 'Metal round bars, hex bars, nuts, bolts, and coiled filler wires on white background',
    href: '#products',
  },
]

function ProductCard({ product, className = '', imageHeightClass = 'h-60 sm:h-64' }) {
  return (
    <article
      className={`group flex h-full flex-col overflow-hidden rounded-xl border border-[#123B68]/12 bg-[#FFFFFF] shadow-[0_4px_18px_rgba(18,59,104,0.05)] transition-all duration-300 hover:border-[#07509A] hover:shadow-[0_12px_28px_rgba(18,59,104,0.12)] ${className}`}
    >
      {/* Dedicated Pure White Product Image Area (No Text Over Image) */}
      <div
        className={`relative flex w-full items-center justify-center bg-[#FFFFFF] p-5 sm:p-6 overflow-hidden border-b border-[#123B68]/8 ${imageHeightClass}`}
      >
        <img
          src={product.image}
          alt={product.imageAlt}
          className="h-full w-full object-contain transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
        />
      </div>

      {/* Text Content */}
      <div className="flex flex-1 flex-col justify-between p-6 sm:p-7 bg-[#FFFFFF]">
        <div>
          <span className="inline-block text-[12px] font-bold tracking-[0.16em] text-[#07509A]">
            {product.id}
          </span>
          <h3 className="mt-2 text-[20px] sm:text-[22px] font-extrabold leading-[1.25] tracking-[-0.01em] text-[#123B68]">
            {product.title}
          </h3>
          <p className="mt-3 text-[15px] font-medium leading-[1.6] text-[#123B68]/75">
            {product.description}
          </p>
        </div>

        <div className="mt-6 pt-4 border-t border-[#123B68]/10">
          <a
            href={product.href}
            className="inline-flex items-center gap-2 text-[14px] font-bold uppercase tracking-[0.06em] text-[#07509A] transition-colors duration-200 hover:text-[#123B68] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#07509A] rounded"
          >
            <span>View Products</span>
            <ArrowUpRight
              className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              strokeWidth={2.5}
              aria-hidden="true"
            />
          </a>
        </div>
      </div>
    </article>
  )
}

export default function ProductsSection() {
  const [card01, card02, card03, card04, card05, card06] = PRODUCTS

  return (
    <section
      id="products"
      aria-labelledby="our-products-heading"
      className="w-full bg-[#07509A] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-3">
            <span className="h-[3px] w-8 bg-[#FFFFFF]" aria-hidden="true" />
            <span className="text-[13px] font-bold uppercase tracking-[0.18em] text-[#FFFFFF]">
              OUR PRODUCT RANGE
            </span>
          </div>
          <h2
            id="our-products-heading"
            className="mt-3 text-[32px] sm:text-[38px] lg:text-[44px] font-extrabold leading-[1.12] tracking-[-0.02em] text-[#FFFFFF]"
          >
            Explore Our Products
          </h2>
          <p className="mt-4 text-[16px] sm:text-[17px] font-medium leading-[1.65] text-[#FFFFFF]/90">
            Discover our extensive range of ferrous and non-ferrous metals,
            supplied to meet diverse industrial requirements.
          </p>
        </div>

        {/* Asymmetric 12-Column Bento Grid */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6 lg:gap-7">
          {/* ROW 1: Card 01 (~60%) + Card 02 (~40%) */}
          <div className="md:col-span-2 lg:col-span-7">
            <ProductCard
              product={card01}
              imageHeightClass="h-64 sm:h-72 lg:h-80"
            />
          </div>
          <div className="md:col-span-2 lg:col-span-5">
            <ProductCard
              product={card02}
              imageHeightClass="h-64 sm:h-72 lg:h-80"
            />
          </div>

          {/* ROW 2: Card 03 + Card 04 + Card 05 (Equal Medium Cards) */}
          <div className="md:col-span-1 lg:col-span-4">
            <ProductCard
              product={card03}
              imageHeightClass="h-56 sm:h-60"
            />
          </div>
          <div className="md:col-span-1 lg:col-span-4">
            <ProductCard
              product={card04}
              imageHeightClass="h-56 sm:h-60"
            />
          </div>
          <div className="md:col-span-2 lg:col-span-4">
            <ProductCard
              product={card05}
              imageHeightClass="h-56 sm:h-60"
            />
          </div>

          {/* ROW 3: Card 06 (Full-Width Horizontal Featured Card) */}
          <div className="md:col-span-2 lg:col-span-12">
            <article className="group grid grid-cols-1 lg:grid-cols-12 overflow-hidden rounded-xl border border-[#123B68]/12 bg-[#FFFFFF] shadow-[0_4px_18px_rgba(18,59,104,0.05)] transition-all duration-300 hover:border-[#07509A] hover:shadow-[0_12px_28px_rgba(18,59,104,0.12)]">
              {/* Left Text Column */}
              <div className="order-2 lg:order-1 lg:col-span-5 flex flex-col justify-center p-6 sm:p-8 lg:p-10 bg-[#FFFFFF]">
                <span className="inline-block text-[12px] font-bold tracking-[0.16em] text-[#07509A]">
                  {card06.id}
                </span>
                <h3 className="mt-2 text-[22px] sm:text-[26px] lg:text-[28px] font-extrabold leading-[1.2] tracking-[-0.01em] text-[#123B68]">
                  {card06.title}
                </h3>
                <p className="mt-3.5 text-[15px] sm:text-[16px] font-medium leading-[1.65] text-[#123B68]/75">
                  {card06.description}
                </p>
                <div className="mt-7 pt-5 border-t border-[#123B68]/10">
                  <a
                    href={card06.href}
                    className="inline-flex items-center gap-2 text-[14px] font-bold uppercase tracking-[0.06em] text-[#07509A] transition-colors duration-200 hover:text-[#123B68] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#07509A] rounded"
                  >
                    <span>View Products</span>
                    <ArrowUpRight
                      className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      strokeWidth={2.5}
                      aria-hidden="true"
                    />
                  </a>
                </div>
              </div>

              {/* Right Dedicated Pure White Image Column */}
              <div className="order-1 lg:order-2 lg:col-span-7 flex items-center justify-center bg-[#FFFFFF] p-6 sm:p-8 h-64 sm:h-72 lg:h-[320px] border-b lg:border-b-0 lg:border-l border-[#123B68]/8 overflow-hidden">
                <img
                  src={card06.image}
                  alt={card06.imageAlt}
                  className="h-full w-full object-contain transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
                />
              </div>
            </article>
          </div>
        </div>
      </div>
    </section>
  )
}
