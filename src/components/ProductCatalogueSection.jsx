import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { PRODUCTS, getProductSeoSlug } from '../data/products'

export default function ProductCatalogueSection() {
  return (
    <section
      id="product-catalogue"
      aria-labelledby="product-catalogue-heading"
      className="w-full bg-[#F5F8FC] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl pb-10 border-b border-[#123B68]/12">
          <div className="inline-flex items-center gap-3">
            <span className="h-[3px] w-8 bg-[#07509A]" aria-hidden="true" />
            <span className="text-[12.5px] font-bold uppercase tracking-[0.18em] text-[#07509A]">
              OUR PRODUCT RANGE
            </span>
          </div>
          <h2
            id="product-catalogue-heading"
            className="mt-3 text-[30px] sm:text-[38px] lg:text-[44px] font-extrabold uppercase leading-[1.1] tracking-[-0.02em] text-[#123B68]"
          >
            Explore Our Complete{' '}
            <span className="text-[#07509A]">Product Range</span>
          </h2>
          <p className="mt-3 text-[15.5px] sm:text-[16.5px] font-medium leading-[1.65] text-[#123B68]/80">
            Discover our 9 core industrial metal product categories supplied
            across ferrous and non-ferrous grades.
          </p>
        </div>

        {/* 3-Column Desktop Grid (9 products = 3 full balanced rows) */}
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7 items-stretch">
          {PRODUCTS.map((product) => (
            <Link
              key={product.id}
              to={`/products/${getProductSeoSlug(product.slug)}`}
              className="group flex h-full flex-col overflow-hidden rounded-xl border border-[#123B68] bg-[#123B68] shadow-[0_6px_20px_rgba(18,59,104,0.12)] transition-all duration-300 hover:-translate-y-1 hover:border-[#07509A] hover:bg-[#07509A] hover:shadow-[0_14px_30px_rgba(7,80,154,0.25)]"
              aria-label={`Explore ${product.name}`}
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
                  <p className="mt-2.5 text-[14px] font-medium leading-[1.6] text-[#FFFFFF]/85">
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
      </div>
    </section>
  )
}
