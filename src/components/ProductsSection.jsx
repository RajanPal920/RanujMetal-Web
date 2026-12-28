import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { PRODUCTS, getProductSeoSlug } from '../data/products'

const HOMEPAGE_PRODUCTS = PRODUCTS.slice(0, 6)

export default function ProductsSection() {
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

        {/* 6 Product Cards Grid (3 cols desktop, 2 cols tablet, 1 col mobile) */}
        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7 items-stretch">
          {HOMEPAGE_PRODUCTS.map((product) => (
            <Link
              key={product.id}
              to={`/products/${getProductSeoSlug(product.slug)}`}
              className="group flex h-full flex-col overflow-hidden rounded-xl border border-[#FFFFFF]/20 bg-[#123B68] shadow-[0_8px_26px_rgba(18,59,104,0.22)] transition-all duration-300 hover:-translate-y-1 hover:border-[#FFFFFF]/60 hover:shadow-[0_14px_34px_rgba(18,59,104,0.34)]"
            >
              <div className="relative h-56 w-full overflow-hidden bg-[#FFFFFF]">
                <img
                  src={product.image}
                  alt={product.imageAlt}
                  loading="lazy"
                  className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <span className="absolute top-3 left-3 rounded bg-[#07509A] px-2.5 py-1 text-[11px] font-extrabold tracking-[0.12em] text-[#FFFFFF]">
                  {product.id}
                </span>
              </div>

              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <h3 className="text-[21px] font-extrabold leading-[1.25] text-[#FFFFFF]">
                    {product.name}
                  </h3>
                  <p className="mt-2.5 text-[14.5px] font-medium leading-[1.6] text-[#FFFFFF]/85">
                    {product.shortDescription}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-[#FFFFFF]/15">
                  <span className="inline-flex items-center gap-2 text-[13px] font-bold uppercase tracking-[0.08em] text-[#FFFFFF] group-hover:underline underline-offset-4">
                    <span>Explore Product</span>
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

        {/* Centered View All Products Button */}
        <div className="mt-12 flex justify-center">
          <Link
            to="/products"
            className="group inline-flex items-center justify-center gap-2.5 rounded-md bg-[#FFFFFF] px-8 py-4 text-[14.5px] font-extrabold uppercase tracking-[0.06em] text-[#07509A] shadow-[0_8px_24px_rgba(18,59,104,0.28)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#123B68] hover:text-[#FFFFFF] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FFFFFF] focus-visible:ring-offset-2 focus-visible:ring-offset-[#07509A]"
          >
            <span>View All Products</span>
            <ArrowRight
              className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
              strokeWidth={2.5}
              aria-hidden="true"
            />
          </Link>
        </div>
      </div>
    </section>
  )
}
