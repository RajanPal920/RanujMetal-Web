import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, ChevronRight, Phone } from 'lucide-react'
import { updatePageSeo } from '../utils/seo'
import {
  MATERIALS_LIST,
  getMaterialSeoSlug,
} from '../components/MaterialCategoriesGrid'
import heroWarehouse from '../assets/materials-hero.jpg'
import ctaBg from '../assets/about-warehouse.jpg'
export default function MaterialsPage() {
  useEffect(() => {
    updatePageSeo({
      title: 'Metal Materials Supplier | Stainless Steel, Copper, Brass & Aluminium | Ranuja Metal Industries',
      description:
        'Explore ferrous and non-ferrous metal materials supplied by Ranuja Metal Industries, including stainless steel (SS 202, SS 304, SS 410), copper, brass, aluminium and industrial alloys.',
      keywords:
        'Ferrous and Non Ferrous Metal Supplier, Stainless Steel Supplier in India, Copper Supplier in India, Brass Supplier in India, Aluminium Supplier in India',
      path: '/materials',
    })
  }, [])

  return (
    <div className="bg-[#FFFFFF]">
      {/* 1. HERO SECTION (Consistent with ProductsPage Hero) */}
      <section
        aria-labelledby="materials-hero-heading"
        className="relative w-full bg-[#07509A] border-b-4 border-[#123B68] overflow-hidden"
      >
        <div
          className="pointer-events-none absolute inset-0 opacity-50"
          aria-hidden="true"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(255,255,255,0.07) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.07) 1px, transparent 1px)',
            backgroundSize: '56px 56px',
          }}
        />
        <div
          className="pointer-events-none hidden lg:block absolute top-0 right-0 h-full w-[34%] bg-[#123B68]"
          aria-hidden="true"
        />

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 sm:py-14 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            {/* LEFT CONTENT */}
            <div className="lg:col-span-6 xl:col-span-5 min-w-0">
              <nav aria-label="Breadcrumb" className="mb-4">
                <ol className="flex items-center gap-2 text-[13px] font-bold text-[#FFFFFF]/80">
                  <li>
                    <Link to="/" className="hover:text-[#FFFFFF] transition-colors">
                      Home
                    </Link>
                  </li>
                  <li aria-hidden="true">
                    <ChevronRight className="h-3.5 w-3.5" strokeWidth={2.5} />
                  </li>
                  <li aria-current="page" className="text-[#FFFFFF]">
                    Materials
                  </li>
                </ol>
              </nav>

              <div className="inline-flex items-center gap-3 rounded-full border border-[#FFFFFF]/25 bg-[#123B68]/60 px-4 py-1.5">
                <span className="h-2 w-2 rounded-full bg-[#FFFFFF]" aria-hidden="true" />
                <span className="text-[11.5px] sm:text-[12px] font-bold uppercase tracking-[0.18em] text-[#FFFFFF]">
                  RANUJA METAL INDUSTRIES / MATERIALS
                </span>
              </div>

              <h1
                id="materials-hero-heading"
                className="mt-4 text-[32px] sm:text-[40px] lg:text-[46px] font-extrabold uppercase leading-[1.08] tracking-[-0.02em] text-[#FFFFFF]"
              >
                OUR MATERIALS
              </h1>

              <p className="mt-4 max-w-xl text-[15px] sm:text-[16px] font-medium leading-[1.65] text-[#FFFFFF]/90">
                Explore our extensive range of premium ferrous and non-ferrous
                metals, carefully sourced to meet diverse industrial
                requirements.
              </p>

              <div className="mt-7 flex flex items-center gap-3">
                <a
                  href="#material-collection"
                  className="group inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md bg-[#FFFFFF] px-6 py-3 text-[13px] font-bold uppercase tracking-[0.05em] text-[#07509A] shadow-[0_6px_18px_rgba(18,59,104,0.25)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#123B68] hover:text-[#FFFFFF]"
                >
                  <span>Explore Materials</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                    strokeWidth={2.5}
                    aria-hidden="true"
                  />
                </a>
                <Link
                  to="/contact"
                  className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md border-2 border-[#FFFFFF] bg-transparent px-6 py-3 text-[13px] font-bold uppercase tracking-[0.05em] text-[#FFFFFF] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#FFFFFF] hover:text-[#123B68]"
                >
                  <Phone className="h-4 w-4" strokeWidth={2.5} aria-hidden="true" />
                  <span>Request An Enquiry</span>
                </Link>
              </div>

              <p className="mt-5 text-[13.5px] font-semibold text-[#FFFFFF]/80">
                Supplying Stainless Steel (SS 202, SS 304, SS 410), Copper,
                Brass, Aluminium &amp; Industrial Alloys.
              </p>
            </div>

            {/* RIGHT VISUAL */}
            <div className="lg:col-span-6 xl:col-span-7 relative pb-4 sm:pb-6">
              <div
                className="hidden sm:block absolute -top-3.5 -right-3.5 h-24 w-24 border-t-4 border-r-4 border-[#FFFFFF] z-20 pointer-events-none"
                aria-hidden="true"
              />
              <div className="relative group overflow-hidden rounded-xl border-4 border-[#FFFFFF] bg-[#123B68] shadow-[0_18px_44px_rgba(18,59,104,0.38)]">
                <img
                  src={heroWarehouse}
                  alt="Ferrous and non-ferrous metal warehouse inventory"
                  className="aspect-[16/10] max-h-[440px] w-full object-cover object-center brightness-[1.12] contrast-[1.05] transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
              </div>
              <div className="hidden sm:inline-flex absolute bottom-0 right-4 z-20 items-center gap-2 rounded-md bg-[#FFFFFF] px-4 py-2 text-[12px] font-extrabold tracking-[0.04em] text-[#123B68] shadow-[0_10px_24px_rgba(0,0,0,0.22)]">
                <span className="h-2 w-2 rounded-full bg-[#07509A]" aria-hidden="true" />
                <span>Ferrous &amp; Non-Ferrous Stockist</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. MATERIAL COLLECTION SECTION */}
      <section
        id="material-collection"
        aria-labelledby="explore-materials-heading"
        className="w-full bg-[#F5F8FC] py-16 sm:py-20 lg:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl pb-10 border-b border-[#123B68]/12">
            <div className="inline-flex items-center gap-3">
              <span className="h-[3px] w-8 bg-[#07509A]" aria-hidden="true" />
              <span className="text-[12.5px] font-bold uppercase tracking-[0.18em] text-[#07509A]">
                MATERIAL CATALOGUE
              </span>
            </div>
            <h2
              id="explore-materials-heading"
              className="mt-3 text-[30px] sm:text-[38px] lg:text-[44px] font-extrabold uppercase leading-[1.1] tracking-[-0.02em] text-[#123B68]"
            >
              EXPLORE OUR MATERIALS
            </h2>
            <p className="mt-3 text-[15.5px] sm:text-[16.5px] font-medium leading-[1.65] text-[#123B68]/80">
              We supply a wide range of ferrous and non-ferrous metal materials
              for various industrial applications.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7 items-stretch">
            {MATERIALS_LIST.map((material) => (
              <Link
                key={material.id}
                to={`/materials/${getMaterialSeoSlug(material.slug)}`}
                className="group flex h-full flex-col overflow-hidden rounded-xl border border-[#123B68] bg-[#123B68] shadow-[0_6px_20px_rgba(18,59,104,0.12)] transition-all duration-300 hover:-translate-y-1 hover:border-[#07509A] hover:bg-[#07509A] hover:shadow-[0_14px_30px_rgba(7,80,154,0.25)]"
              >
                <div className="relative h-56 w-full overflow-hidden bg-[#FFFFFF]">
                  <img
                    src={material.image}
                    alt={material.imageAlt}
                    loading="lazy"
                    className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <span className="absolute top-3 left-3 rounded bg-[#07509A] px-2.5 py-1 text-[11px] font-extrabold tracking-[0.12em] text-[#FFFFFF]">
                    {material.id}
                  </span>
                </div>

                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <h3 className="text-[21px] font-extrabold leading-[1.25] text-[#FFFFFF]">
                      {material.name}
                    </h3>
                    <p className="mt-2.5 text-[14px] font-medium leading-[1.6] text-[#FFFFFF]/85">
                      {material.description}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-[#FFFFFF]/15">
                    <span className="inline-flex items-center gap-2 text-[13px] font-bold uppercase tracking-[0.08em] text-[#FFFFFF] group-hover:underline underline-offset-4">
                      <span>Explore Material</span>
                      <ArrowRight
                        className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                        strokeWidth={2.5}
                        aria-hidden="true"
                      />
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 3. MATERIAL PAGE CTA SECTION */}
      <section
        aria-labelledby="materials-cta-heading"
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
                  MATERIAL SUPPORT
                </span>
              </div>
              <h2
                id="materials-cta-heading"
                className="mt-3 text-[28px] sm:text-[34px] lg:text-[38px] font-extrabold uppercase leading-[1.12] tracking-[-0.02em] text-[#FFFFFF]"
              >
                NEED THE RIGHT MATERIAL FOR YOUR PROJECT?
              </h2>
              <p className="mt-3 text-[15px] sm:text-[16px] font-medium leading-[1.6] text-[#FFFFFF]/90">
                Looking for high-quality metal materials for your industrial
                requirements? Our team is ready to assist you with the right
                material solutions.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row lg:flex-col xl:flex-row shrink-0 items-stretch sm:items-center gap-3.5">
              <Link
                to="/contact"
                className="inline-flex items-center justify-center gap-2 rounded-md bg-[#07509A] px-6 py-3.5 text-[14px] font-bold uppercase tracking-[0.05em] text-[#FFFFFF] shadow-[0_8px_22px_rgba(7,80,154,0.35)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#FFFFFF] hover:text-[#123B68] whitespace-nowrap"
              >
                <span>Get In Touch</span>
                <ArrowRight className="h-4 w-4" strokeWidth={2.5} aria-hidden="true" />
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center justify-center gap-2 rounded-md border-2 border-[#FFFFFF] bg-transparent px-6 py-3.5 text-[14px] font-bold uppercase tracking-[0.05em] text-[#FFFFFF] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#FFFFFF] hover:text-[#123B68] whitespace-nowrap"
              >
                <Phone className="h-4 w-4" strokeWidth={2.5} aria-hidden="true" />
                <span>Request An Enquiry</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
