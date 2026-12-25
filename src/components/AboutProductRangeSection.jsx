import { ArrowRight } from 'lucide-react'
import imgStainless from '../assets/product-stainless.jpg'
import imgCopperBrass from '../assets/product-copper-brass.jpg'
import imgAluminium from '../assets/product-aluminium.jpg'
import imgPipes from '../assets/product-pipes.jpg'
import imgSheetsCircles from '../assets/product-sheets-circles.jpg'
import imgBarsFasteners from '../assets/product-bars-fasteners.jpg'

const CATEGORIES = [
  {
    number: '01',
    title: 'Stainless Steel Products',
    items: ['SS 202', 'SS 304', 'SS 410', 'Stainless Steel Materials'],
    image: imgStainless,
    imageAlt: 'Stainless steel sheets, coil, and round bars',
  },
  {
    number: '02',
    title: 'Copper & Brass Products',
    items: ['Copper', 'Brass', 'Metal Sheets and Rods'],
    image: imgCopperBrass,
    imageAlt: 'Copper sheets, copper rods, and golden brass rods',
  },
  {
    number: '03',
    title: 'Aluminium Products',
    items: ['Aluminium Sheets', 'Aluminium Sections', 'Aluminium Materials'],
    image: imgAluminium,
    imageAlt: 'Brushed aluminium sheets, plates, and bars',
  },
  {
    number: '04',
    title: 'Pipes & Pipe Fittings',
    items: ['Industrial Pipes', 'Pipe Fittings', 'Metal Pipe Components'],
    image: imgPipes,
    imageAlt: 'Stainless steel pipes, elbow, tee, and flange fittings',
  },
  {
    number: '05',
    title: 'Sheets, Plates, Circles & Rings',
    items: ['Metal Sheets', 'Metal Plates', 'Circles', 'Rings'],
    image: imgSheetsCircles,
    imageAlt: 'Metal sheets, circular discs, and hollow metal rings',
  },
  {
    number: '06',
    title: 'Bars, Fasteners & Filler Wires',
    items: [
      'Round Bars',
      'Hex Bars',
      'Nuts & Bolts',
      'Filler Wires',
      'Industrial Raw Materials',
    ],
    image: imgBarsFasteners,
    imageAlt: 'Round bars, hex bars, nuts, bolts, and coiled filler wires',
  },
]

function ProductList({ items, light = false }) {
  return (
    <ul className="mt-4 flex flex-wrap gap-2">
      {items.map((item) => (
        <li
          key={item}
          className={`inline-flex items-center rounded border px-2.5 py-1 text-[12px] font-bold tracking-[0.01em] ${
            light
              ? 'border-[#FFFFFF]/25 bg-[#FFFFFF]/10 text-[#FFFFFF]'
              : 'border-[#123B68]/15 bg-[#FFFFFF] text-[#123B68]'
          }`}
        >
          {item}
        </li>
      ))}
    </ul>
  )
}

function ExploreLink({ light = false }) {
  return (
    <a
      href="/products"
      className={`group/link inline-flex items-center gap-2 text-[13px] font-bold uppercase tracking-[0.08em] transition-colors duration-200 ${
        light
          ? 'text-[#FFFFFF] hover:text-[#F5F8FC]'
          : 'text-[#07509A] hover:text-[#123B68]'
      }`}
    >
      <span>Explore Range</span>
      <ArrowRight
        className="h-4 w-4 transition-transform duration-200 group-hover/link:translate-x-1"
        strokeWidth={2.5}
        aria-hidden="true"
      />
    </a>
  )
}

export default function AboutProductRangeSection() {
  const [c1, c2, c3, c4, c5, c6] = CATEGORIES

  return (
    <section
      aria-labelledby="about-product-range-heading"
      className="w-full bg-[#07509A] border-b border-[#123B68]/20 py-16 sm:py-20 lg:py-24 overflow-hidden"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Editorial Section Heading */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-end pb-10 sm:pb-12 border-b border-[#FFFFFF]/20">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-3">
              <span className="h-[3px] w-10 bg-[#FFFFFF]" aria-hidden="true" />
              <span className="text-[12.5px] sm:text-[13px] font-bold uppercase tracking-[0.2em] text-[#FFFFFF]">
                OUR PRODUCT RANGE
              </span>
            </div>
            <h2
              id="about-product-range-heading"
              className="mt-3 text-[32px] sm:text-[42px] lg:text-[48px] font-extrabold leading-[1.08] tracking-[-0.02em] text-[#FFFFFF]"
            >
              A Complete Range of Industrial Metal Products
            </h2>
          </div>

          <div className="lg:col-span-5">
            <p className="text-[15px] sm:text-[16px] font-medium leading-[1.65] text-[#FFFFFF]/90">
              Explore our extensive range of ferrous and non-ferrous metal
              products, including stainless steel, copper, brass, aluminium,
              pipes, fittings, sheets, plates, bars and industrial raw
              materials.
            </p>
            <p className="mt-3 text-[13.5px] font-bold text-[#F5F8FC]">
              Different materials. Diverse industrial requirements. One product
              range.
            </p>
          </div>
        </div>

        {/* Asymmetric 12-Column Industrial Catalogue Grid */}
        <div className="mt-10 lg:mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-5 lg:gap-6">
          {/* ROW 1: Panel 01 (~60% Dark Blue Split) */}
          <article className="md:col-span-2 lg:col-span-7 group grid grid-cols-1 sm:grid-cols-12 overflow-hidden rounded-lg border border-[#123B68] bg-[#123B68]">
            <div className="order-2 sm:order-1 sm:col-span-6 flex flex-col justify-between p-6 sm:p-7">
              <div>
                <span className="text-[12px] font-extrabold tracking-[0.18em] text-[#FFFFFF]/65">
                  {c1.number}
                </span>
                <h3 className="mt-2 text-[22px] sm:text-[24px] font-extrabold leading-[1.2] text-[#FFFFFF]">
                  {c1.title}
                </h3>
                <ProductList items={c1.items} light />
              </div>
              <div className="mt-6 pt-4 border-t border-[#FFFFFF]/15">
                <ExploreLink light />
              </div>
            </div>
            <div className="order-1 sm:order-2 sm:col-span-6 flex items-center justify-center bg-[#FFFFFF] h-56 sm:h-auto overflow-hidden">
              <img
                src={c1.image}
                alt={c1.imageAlt}
                className="h-full w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-105"
              />
            </div>
          </article>

          {/* ROW 1: Panel 02 (~40% Light Blue Vertical) */}
          <article className="md:col-span-2 lg:col-span-5 group flex flex-col overflow-hidden rounded-lg border border-[#123B68]/15 bg-[#F5F8FC]">
            <div className="flex h-52 sm:h-56 w-full items-center justify-center bg-[#FFFFFF] border-b border-[#123B68]/10 overflow-hidden">
              <img
                src={c2.image}
                alt={c2.imageAlt}
                className="h-full w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-105"
              />
            </div>
            <div className="flex flex-1 flex-col justify-between p-6">
              <div>
                <span className="text-[12px] font-extrabold tracking-[0.18em] text-[#07509A]">
                  {c2.number}
                </span>
                <h3 className="mt-1.5 text-[21px] font-extrabold leading-[1.2] text-[#123B68]">
                  {c2.title}
                </h3>
                <ProductList items={c2.items} />
              </div>
              <div className="mt-5 pt-4 border-t border-[#123B68]/10">
                <ExploreLink />
              </div>
            </div>
          </article>

          {/* ROW 2: Panel 03 (Crisp White Bordered) */}
          <article className="md:col-span-1 lg:col-span-4 group flex flex-col overflow-hidden rounded-lg border-2 border-[#123B68]/15 bg-[#FFFFFF]">
            <div className="flex h-48 w-full items-center justify-center bg-[#FFFFFF] border-b border-[#123B68]/8 overflow-hidden">
              <img
                src={c3.image}
                alt={c3.imageAlt}
                className="h-full w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-105"
              />
            </div>
            <div className="flex flex-1 flex-col justify-between p-6">
              <div>
                <span className="text-[12px] font-extrabold tracking-[0.18em] text-[#07509A]">
                  {c3.number}
                </span>
                <h3 className="mt-1.5 text-[20px] font-extrabold leading-[1.25] text-[#123B68]">
                  {c3.title}
                </h3>
                <ProductList items={c3.items} />
              </div>
              <div className="mt-5 pt-4 border-t border-[#123B68]/10">
                <ExploreLink />
              </div>
            </div>
          </article>

          {/* ROW 2: Panel 04 (Primary Blue Accent Panel) */}
          <article className="md:col-span-1 lg:col-span-4 group flex flex-col overflow-hidden rounded-lg border border-[#07509A] bg-[#07509A]">
            <div className="flex flex-1 flex-col justify-between p-6">
              <div>
                <span className="text-[12px] font-extrabold tracking-[0.18em] text-[#FFFFFF]/75">
                  {c4.number}
                </span>
                <h3 className="mt-1.5 text-[20px] font-extrabold leading-[1.25] text-[#FFFFFF]">
                  {c4.title}
                </h3>
                <ProductList items={c4.items} light />
              </div>
              <div className="mt-5 pt-4 border-t border-[#FFFFFF]/20">
                <ExploreLink light />
              </div>
            </div>
            <div className="flex h-48 w-full items-center justify-center bg-[#FFFFFF] border-t border-[#07509A] overflow-hidden">
              <img
                src={c4.image}
                alt={c4.imageAlt}
                className="h-full w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-105"
              />
            </div>
          </article>

          {/* ROW 2: Panel 05 (Light Surface Card) */}
          <article className="md:col-span-2 lg:col-span-4 group flex flex-col overflow-hidden rounded-lg border border-[#123B68]/15 bg-[#F5F8FC]">
            <div className="flex h-48 w-full items-center justify-center bg-[#FFFFFF] border-b border-[#123B68]/10 overflow-hidden">
              <img
                src={c5.image}
                alt={c5.imageAlt}
                className="h-full w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-105"
              />
            </div>
            <div className="flex flex-1 flex-col justify-between p-6">
              <div>
                <span className="text-[12px] font-extrabold tracking-[0.18em] text-[#07509A]">
                  {c5.number}
                </span>
                <h3 className="mt-1.5 text-[20px] font-extrabold leading-[1.25] text-[#123B68]">
                  {c5.title}
                </h3>
                <ProductList items={c5.items} />
              </div>
              <div className="mt-5 pt-4 border-t border-[#123B68]/10">
                <ExploreLink />
              </div>
            </div>
          </article>

          {/* ROW 3: Panel 06 (Full-Width Horizontal Showcase) */}
          <article className="md:col-span-2 lg:col-span-12 group grid grid-cols-1 lg:grid-cols-12 overflow-hidden rounded-lg border border-[#123B68] bg-[#123B68]">
            <div className="lg:col-span-7 flex items-center justify-center bg-[#FFFFFF] h-60 sm:h-72 lg:h-[300px] overflow-hidden">
              <img
                src={c6.image}
                alt={c6.imageAlt}
                className="h-full w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-105"
              />
            </div>
            <div className="lg:col-span-5 flex flex-col justify-between p-6 sm:p-8 lg:p-10">
              <div>
                <span className="text-[12px] font-extrabold tracking-[0.18em] text-[#FFFFFF]/65">
                  {c6.number}
                </span>
                <h3 className="mt-2 text-[24px] sm:text-[28px] font-extrabold leading-[1.2] text-[#FFFFFF]">
                  {c6.title}
                </h3>
                <ProductList items={c6.items} light />
              </div>
              <div className="mt-7 pt-5 border-t border-[#FFFFFF]/15">
                <ExploreLink light />
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  )
}
