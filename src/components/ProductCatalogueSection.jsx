// src/components/ProductCatalogueSection.jsx
import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { PRODUCTS } from '../data/products'

// Asymmetric 12-col span map for each product index (01 → 14)
// [start col-span, md col-span, lg col-span, lg col-start?]
// Row 1: 01 featured (lg:col-span-7) + 02 Copper (lg:col-span-5)
// Row 2: 03 Brass (lg:col-span-4) + 04 Aluminium (lg:col-span-4) + 05 Pipes (lg:col-span-4)
// Row 3: 06 Sheets (lg:col-span-4) + 07 Plates (lg:col-span-4) + 08 Circles (lg:col-span-4)
// Row 4: 09 Rings (lg:col-span-3) + 10 Round Bars (lg:col-span-3) + 11 Hex Bars (lg:col-span-3) + 12 Nuts (lg:col-span-3)
// Row 5: 13 Filler Wires (lg:col-span-6) + 14 Raw Materials (lg:col-span-6)
const MATERIAL_SLUGS = new Set(['stainless-steel', 'copper', 'brass', 'aluminium'])
const MAIN_PRODUCTS = PRODUCTS.filter((p) => !MATERIAL_SLUGS.has(p.slug))

const GRID_SPANS = {
    '05': 'lg:col-span-7',
    '06': 'lg:col-span-5',
    '07': 'lg:col-span-4',
    '08': 'lg:col-span-4',
    '09': 'lg:col-span-4',
    '10': 'lg:col-span-3',
    '11': 'lg:col-span-3',
    '12': 'lg:col-span-3',
    '13': 'lg:col-span-3',
    '14': 'lg:col-span-12',
}

function ProductCard({ product, displayIndex }) {
    const isFeatured = displayIndex === 0 || displayIndex === MAIN_PRODUCTS.length - 1
    const span = GRID_SPANS[product.id] || 'lg:col-span-4'
    const numLabel = String(displayIndex + 1).padStart(2, '0')

    return (
        <Link
            to={`/products/${product.slug}`}
            className={`group relative flex flex-col overflow-hidden rounded-lg border border-[#123B68] bg-[#123B68] transition-all duration-300 hover:border-[#07509A] hover:bg-[#07509A] hover:-translate-y-0.5 ${span} ${isFeatured ? 'lg:flex-row' : ''
                }`}
            aria-label={`View details for ${product.name}`}
        >
            {/* Featured: image left, content right. Others: image top, content bottom. */}
            <div
                className={`relative overflow-hidden bg-[#FFFFFF] ${isFeatured
                        ? 'lg:w-[52%] h-56 sm:h-64 lg:h-full min-h-[260px]'
                        : 'h-44 sm:h-48'
                    }`}
            >
                <img
                    src={product.image}
                    alt={product.imageAlt}
                    className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                    loading="lazy"
                />

                {/* Number badge */}
                <span
                    className={`absolute top-3 left-3 inline-flex items-center justify-center rounded bg-[#07509A] px-2.5 py-1 text-[11px] font-extrabold tracking-[0.1em] text-[#FFFFFF] ${isFeatured ? 'sm:top-4 sm:left-4' : ''
                        }`}
                >
                    {numLabel}
                </span>
            </div>

            <div
                className={`flex flex-1 flex-col justify-between p-5 ${isFeatured ? 'lg:p-7' : 'p-5'
                    }`}
            >
                <div>
                    <h3
                        className={`font-extrabold leading-[1.2] text-[#FFFFFF] ${isFeatured ? 'text-[22px] sm:text-[26px]' : 'text-[17px] sm:text-[18px]'
                            }`}
                    >
                        {product.name}
                    </h3>
                    <p
                        className={`mt-2 font-medium leading-[1.6] text-[#FFFFFF]/85 ${isFeatured ? 'text-[14.5px] sm:text-[15.5px]' : 'text-[13px]'
                            }`}
                    >
                        {product.shortDescription}
                    </p>

                    {/* Confirmed items as chips */}
                    <ul className="mt-3 flex flex-wrap gap-1.5">
                        {product.confirmedItems.map((item) => (
                            <li
                                key={item}
                                className="inline-flex items-center rounded border border-[#FFFFFF]/25 bg-[#FFFFFF]/12 px-2 py-0.5 text-[11px] font-bold text-[#FFFFFF]"
                            >
                                {item}
                            </li>
                        ))}
                    </ul>
                </div>

                {/* View Details link row */}
                <div className="mt-5 pt-3 border-t border-[#FFFFFF]/15">
                    <span className="inline-flex items-center gap-2 text-[11.5px] sm:text-[12px] font-bold uppercase tracking-[0.1em] text-[#FFFFFF]">
                        View Details
                        <ArrowRight
                            className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                            strokeWidth={2.5}
                            aria-hidden="true"
                        />
                    </span>
                </div>
            </div>
        </Link>
    )
}

export default function ProductCatalogueSection() {
    return (
        <section
            id="product-catalogue"
            aria-labelledby="product-catalogue-heading"
            className="w-full bg-[#FFFFFF] border-b border-[#123B68]/10 py-14 sm:py-18 lg:py-20 overflow-hidden"
        >
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                {/* Section heading */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-end pb-8 sm:pb-10 border-b border-[#123B68]/12">
                    <div className="lg:col-span-7">
                        <div className="inline-flex items-center gap-3">
                            <span className="h-[3px] w-10 bg-[#07509A]" aria-hidden="true" />
                            <span className="text-[12.5px] sm:text-[13px] font-bold uppercase tracking-[0.2em] text-[#07509A]">
                                OUR PRODUCT COLLECTION
                            </span>
                        </div>
                        <h2
                            id="product-catalogue-heading"
                            className="mt-3 text-[30px] sm:text-[38px] lg:text-[44px] font-extrabold leading-[1.08] tracking-[-0.02em] text-[#123B68]"
                        >
                            Explore Our Complete{' '}
                            <span className="text-[#07509A]">Product Range</span>
                        </h2>
                    </div>

                    <div className="lg:col-span-5">
                        <p className="text-[15px] sm:text-[16px] font-medium leading-[1.65] text-[#123B68]/80">
                            Discover our wide selection of ferrous and non-ferrous metal
                            products, including stainless steel, copper, brass, aluminium,
                            pipes, fittings, sheets, plates, bars, fasteners and other
                            industrial raw materials.
                        </p>
                        <p className="mt-3 text-[13px] font-bold text-[07509A]">
                            Quality metal categories for diverse industrial material
                            requirements.
                        </p>
                    </div>
                </div>

                {/* Asymmetric grid */}
                <div className="mt-8 lg:mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-4 lg:gap-5">
                    {MAIN_PRODUCTS.map((product, index) => (
                        <ProductCard
                            key={product.id}
                            product={product}
                            displayIndex={index}
                        />
                    ))}
                </div>
            </div>
        </section>
    )
}