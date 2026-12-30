// src/pages/ProductsPage.jsx
import { useEffect } from 'react'
import { ArrowRight, Phone } from 'lucide-react'
import { Link } from 'react-router-dom'
import { updatePageSeo } from '../utils/seo'
import heroMain from '../assets/products-hero-main.jpg'
import ctaBg from '../assets/about-warehouse.jpg'
import ProductCatalogueSection from '../components/ProductCatalogueSection'

const CATEGORY_HIGHLIGHTS = [
    'Rod & Bar',
    'Sheet & Plate',
    'Pipe',
    'Circles & Rings',
    'Fasteners',
    'Buttweld Fittings & Flanges',
]

function ProductsHero() {
    return (
        <section
            aria-labelledby="products-hero-heading"
            className="relative w-full bg-[#07509A] border-b-4 border-[#123B68] overflow-hidden"
        >
            {/* Subtle Architectural Blueprint Grid */}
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

            {/* Reduced top padding */}
            <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6 sm:py-10 lg:py-9">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">

                    {/* ── LEFT CONTENT ── */}
                    <div className="lg:col-span-6 xl:col-span-5 rmi-products-hero-fade min-w-0">
                        {/* Label */}
                        <div className="inline-flex items-center gap-3 rounded-full border border-[#FFFFFF]/25 bg-[#123B68]/60 px-4 py-1.5">
                            <span className="h-2 w-2 rounded-full bg-[#FFFFFF]" aria-hidden="true" />
                            <span className="text-[11.5px] sm:text-[12px] font-bold uppercase tracking-[0.18em] text-[#FFFFFF]">
                                RANUJA METAL INDUSTRIES / OUR PRODUCTS
                            </span>
                        </div>

                        {/* Heading — compact */}
                        <h1
                            id="products-hero-heading"
                            className="mt-4 text-[28px] sm:text-[34px] lg:text-[38px] xl:text-[44px] font-extrabold leading-[1.08] tracking-[-0.02em] text-[#FFFFFF]"
                        >
                            Explore Our Complete Range of{' '}
                            <span className="text-[#F5F8FC]">Industrial Metal Products</span>
                        </h1>

                        {/* Description */}
                        <p className="mt-3 max-w-xl text-[14.5px] sm:text-[15.5px] font-medium leading-[1.65] text-[#FFFFFF]/90">
                            Discover our diverse selection of ferrous and non-ferrous metal
                            products, including stainless steel, copper, brass, aluminium,
                            pipes, pipe fittings, sheets, plates, circles, rings, bars,
                            fasteners and other industrial raw materials.
                        </p>

                        {/* CTA buttons — high contrast on blue hero */}
                        <div className="mt-6 flex items-center gap-3">
                            <a
                                href="#product-catalogue"
                                className="group/btn inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md bg-[#FFFFFF] px-5 py-3 text-[12.5px] sm:text-[13px] font-bold uppercase tracking-[0.05em] text-[#07509A] shadow-[0_6px_18px_rgba(18,59,104,0.25)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#123B68] hover:text-[#FFFFFF] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FFFFFF] focus-visible:ring-offset-2 focus-visible:ring-offset-[#07509A]"
                            >
                                <span>Explore Our Products</span>
                                <ArrowRight
                                    className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover/btn:translate-x-1"
                                    strokeWidth={2.5}
                                    aria-hidden="true"
                                />
                            </a>

                            <a
                                href="/contact"
                                className="group/btn2 inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md border-2 border-[#FFFFFF] bg-transparent px-5 py-3 text-[12.5px] sm:text-[13px] font-bold uppercase tracking-[0.05em] text-[#FFFFFF] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#FFFFFF] hover:text-[#123B68] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FFFFFF] focus-visible:ring-offset-2 focus-visible:ring-offset-[#07509A]"
                            >
                                <Phone className="h-4 w-4 shrink-0" strokeWidth={2.5} aria-hidden="true" />
                                <span>Request An Enquiry</span>
                            </a>
                        </div>

                        {/* Category chips */}
                        <div className="mt-7">
                            <p className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-[#FFFFFF]/85 mb-2.5">
                                Product Categories
                            </p>
                            <ul className="flex flex-wrap gap-2">
                                {CATEGORY_HIGHLIGHTS.map((category) => (
                                    <li key={category}>
                                        <a
                                            href="#product-catalogue"
                                            className="inline-flex items-center rounded border border-[#123B68]/15 bg-[#FFFFFF] px-3 py-1.5 text-[11.5px] font-bold tracking-[0.01em] text-[#123B68] transition-colors duration-200 hover:border-[#07509A] hover:text-[#07509A]"
                                        >
                                            {category}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>

                    {/* ── RIGHT VISUAL — crisp framed industrial composition ── */}
                    <div className="lg:col-span-6 xl:col-span-7 relative pb-4 sm:pb-6 rmi-products-hero-reveal">
                        {/* White Architectural Corner Bracket */}
                        <div
                            className="hidden sm:block absolute -top-3.5 -right-3.5 h-24 w-24 border-t-4 border-r-4 border-[#FFFFFF] z-20 pointer-events-none"
                            aria-hidden="true"
                        />

                        {/* Main framed image */}
                        <div className="relative group overflow-hidden rounded-xl border-4 border-[#FFFFFF] bg-[#123B68] shadow-[0_18px_44px_rgba(18,59,104,0.38)]">
                            <img
                                src={heroMain}
                                alt="Stainless steel sheets, pipes, fittings and coils organized in an industrial metal warehouse"
                                className="aspect-[16/10] max-h-[480px] w-full object-cover object-center brightness-[1.08] contrast-[1.04] transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                            />
                            {/* Floating label — top-left inside image */}
                            <div className="absolute top-4 left-4 sm:top-5 sm:left-5 bg-[#07509A] border border-[#FFFFFF]/25 px-3.5 py-1.5 rounded-md shadow">
                                <span className="text-[10.5px] sm:text-[11.5px] font-extrabold uppercase tracking-[0.18em] text-[#FFFFFF]">
                                    Ferrous &amp; Non-Ferrous Metals
                                </span>
                            </div>
                        </div>

                        {/* Grounded White Pill Badge */}
                        <div className="hidden sm:inline-flex absolute bottom-0 right-4 z-20 items-center gap-2 rounded-md bg-[#FFFFFF] px-4 py-2 text-[12px] font-extrabold tracking-[0.04em] text-[#123B68] shadow-[0_10px_24px_rgba(0,0,0,0.22)]">
                            <span className="h-2 w-2 rounded-full bg-[#07509A]" aria-hidden="true" />
                            <span>Ranuja Metal Industries • Ready Stock</span>
                        </div>
                    </div>

                </div>
            </div>

            {/* Animations */}
            <style>{`
        .rmi-products-hero-fade {
          animation: rmiProductsHeroUp 0.65s cubic-bezier(0.22, 1, 0.36, 1) both;
        }
        .rmi-products-hero-reveal {
          animation: rmiProductsHeroUp 0.75s cubic-bezier(0.22, 1, 0.36, 1) 0.12s both;
        }
        @keyframes rmiProductsHeroUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @media (prefers-reduced-motion: reduce) {
          .rmi-products-hero-fade,
          .rmi-products-hero-reveal { animation: none; }
        }
      `}</style>
        </section>
    )
}

export default function ProductsPage() {
    useEffect(() => {
        updatePageSeo({
            title: 'Industrial Metal Products Supplier | Stainless Steel, Pipes & Bars | Ranuja Metal Industries',
            description:
                'Explore Ranuja Metal Industries product range including SS 202, SS 304, SS 410, copper, brass, aluminium, industrial pipes, fittings, sheets, plates, round bars, hex bars and fasteners.',
            keywords:
                'Industrial Metal Products Supplier, Stainless Steel Products Supplier, Metal Stockist in India, Industrial Pipe Supplier, Metal Sheets and Plates Stockist',
            path: '/products',
        })
    }, [])

    return (
        <>
            <ProductsHero />
            <ProductCatalogueSection />
            <section
                aria-labelledby="products-cta-heading"
                className="relative w-full border-t-[6px] border-[#FFFFFF] py-12 sm:py-14 lg:py-16 overflow-hidden bg-[#123B68]"
            >
                <img
                    src={ctaBg}
                    alt="Ranuja Metal Industries warehouse"
                    className="absolute inset-0 h-full w-full object-cover object-center"
                    aria-hidden="true"
                />
                <div
                    className="absolute inset-0 bg-[#123B68]/75"
                    aria-hidden="true"
                />
                <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
                        <div className="max-w-2xl">
                            <div className="inline-flex items-center gap-3">
                                <span className="h-[3px] w-8 bg-[#FFFFFF]" aria-hidden="true" />
                                <span className="text-[12.5px] font-bold uppercase tracking-[0.18em] text-[#FFFFFF]">
                                    PRODUCT ENQUIRY
                                </span>
                            </div>
                            <h2
                                id="products-cta-heading"
                                className="mt-3 text-[28px] sm:text-[34px] lg:text-[38px] font-extrabold uppercase leading-[1.12] tracking-[-0.02em] text-[#FFFFFF]"
                            >
                                LOOKING FOR THE RIGHT METAL PRODUCTS?
                            </h2>
                            <p className="mt-3 text-[15px] sm:text-[16px] font-medium leading-[1.6] text-[#FFFFFF]/90">
                                Explore our extensive range of industrial metal products.
                                Contact our team for product availability, specifications and
                                enquiries.
                            </p>
                        </div>

                        <div className="flex flex-col sm:flex-row lg:flex-col xl:flex-row shrink-0 items-stretch sm:items-center gap-3.5">
                            <Link
                                to="/contact"
                                className="inline-flex items-center justify-center gap-2 rounded-md bg-[#07509A] px-6 py-3.5 text-[14px] font-bold uppercase tracking-[0.05em] text-[#FFFFFF] shadow-[0_8px_22px_rgba(7,80,154,0.35)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#FFFFFF] hover:text-[#123B68] whitespace-nowrap"
                            >
                                <span>Contact Us</span>
                                <ArrowRight className="h-4 w-4" strokeWidth={2.5} aria-hidden="true" />
                            </Link>
                            <Link
                                to="/contact"
                                className="inline-flex items-center justify-center gap-2 rounded-md border-2 border-[#FFFFFF] bg-transparent px-6 py-3.5 text-[14px] font-bold uppercase tracking-[0.05em] text-[#FFFFFF] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#FFFFFF] hover:text-[#123B68] whitespace-nowrap"
                            >
                                <Phone className="h-4 w-4" strokeWidth={2.5} aria-hidden="true" />
                                <span>Send An Enquiry</span>
                            </Link>
                        </div>
                    </div>
                </div>
            </section>
        </>
    )
}