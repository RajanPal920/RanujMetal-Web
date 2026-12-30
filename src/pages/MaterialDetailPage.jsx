import { useEffect } from 'react'
import { Link, useLocation, useParams } from 'react-router-dom'
import { ArrowLeft, ArrowRight, ChevronRight, Phone } from 'lucide-react'
import { getProductsForMaterial } from '../data/productMaterialData'
import { getProductMaterialImage } from '../data/productMaterialImages'
import { getProductSeoSlug } from '../data/products'
import { getMaterialSeoSlug } from '../components/MaterialCategoriesGrid'
import { SITE_URL, updatePageSeo } from '../utils/seo'
import ctaBg from '../assets/about-warehouse.jpg'

export default function MaterialDetailPage() {
  const { slug } = useParams()
  const location = useLocation()
  const data = getProductsForMaterial(slug)
  const fromProduct = location.state?.fromProduct

  useEffect(() => {
    if (data) {
      const matSeoSlug = getMaterialSeoSlug(data.material.slug)
      updatePageSeo({
        title: `${data.material.name} Products Supplier in India | Ranuja Metal Industries`,
        description: data.material.description,
        keywords: `${data.material.name} Supplier in India, ${data.material.name} Stockist, Ranuja Metal Industries`,
        path: `/materials/${matSeoSlug}`,
        jsonLd: {
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
            { '@type': 'ListItem', position: 2, name: 'Materials', item: `${SITE_URL}/materials` },
            { '@type': 'ListItem', position: 3, name: data.material.name, item: `${SITE_URL}/materials/${matSeoSlug}` },
          ],
        },
      })
    }
  }, [data])

  if (!data) {
    return (
      <section className="w-full bg-[#F5F8FC] py-20 text-center">
        <div className="mx-auto max-w-xl px-4">
          <h1 className="text-[32px] font-extrabold text-[#123B68]">
            Material Not Found
          </h1>
          <p className="mt-3 text-[15px] font-medium text-[#123B68]/75">
            The requested material category could not be found.
          </p>
          <Link
            to="/materials"
            className="mt-6 inline-flex items-center gap-2 rounded-md bg-[#07509A] px-6 py-3 text-[14px] font-bold uppercase text-[#FFFFFF] hover:bg-[#123B68]"
          >
            Back to Materials
          </Link>
        </div>
      </section>
    )
  }

  const { material, products } = data

  return (
    <div className="bg-[#FFFFFF]">
      {/* Breadcrumb */}
      <div className="w-full bg-[#F5F8FC] border-b border-[#123B68]/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-4">
          <nav aria-label="Breadcrumb">
            <ol className="flex flex-wrap items-center gap-2 text-[13px] font-bold text-[#123B68]/70">
              <li>
                <Link to="/" className="hover:text-[#07509A]">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">
                <ChevronRight className="h-3.5 w-3.5" strokeWidth={2.5} />
              </li>
              <li>
                <Link to="/materials" className="hover:text-[#07509A]">
                  Materials
                </Link>
              </li>
              <li aria-hidden="true">
                <ChevronRight className="h-3.5 w-3.5" strokeWidth={2.5} />
              </li>
              <li aria-current="page" className="text-[#07509A]">
                {material.name}
              </li>
            </ol>
          </nav>
        </div>
      </div>

      {/* A. Material Hero */}
      <section className="relative w-full bg-[#07509A] border-b-4 border-[#123B68] py-14 sm:py-18 lg:py-20 overflow-hidden">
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

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-6">
              <span className="inline-flex items-center rounded-full border border-[#FFFFFF]/25 bg-[#123B68]/60 px-3.5 py-1 text-[12px] font-extrabold tracking-[0.18em] text-[#FFFFFF]">
                {material.id} / MATERIAL
              </span>
              <h1 className="mt-4 text-[34px] sm:text-[42px] lg:text-[48px] font-extrabold uppercase leading-[1.08] tracking-[-0.02em] text-[#FFFFFF]">
                {material.name} Products
              </h1>
              <p className="mt-4 max-w-xl text-[15.5px] sm:text-[17px] font-medium leading-[1.7] text-[#FFFFFF]/90">
                {material.description}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <a
                  href="#available-products"
                  className="inline-flex items-center justify-center gap-2 rounded-md bg-[#FFFFFF] px-6 py-3.5 text-[14px] font-bold uppercase tracking-[0.05em] text-[#07509A] shadow-[0_6px_18px_rgba(18,59,104,0.25)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#123B68] hover:text-[#FFFFFF]"
                >
                  <span>Explore {material.name} Products</span>
                  <ArrowRight className="h-4 w-4" strokeWidth={2.5} aria-hidden="true" />
                </a>

                {fromProduct ? (
                  <Link
                    to={`/products/${getProductSeoSlug(fromProduct.slug)}`}
                    className="inline-flex items-center justify-center gap-2 rounded-md border-2 border-[#FFFFFF] bg-transparent px-6 py-3.5 text-[14px] font-bold uppercase tracking-[0.05em] text-[#FFFFFF] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#FFFFFF] hover:text-[#123B68]"
                  >
                    <ArrowLeft className="h-4 w-4" strokeWidth={2.5} aria-hidden="true" />
                    <span>Back to {fromProduct.name}</span>
                  </Link>
                ) : (
                  <Link
                    to={`/contact?material=${encodeURIComponent(material.name)}`}
                    className="inline-flex items-center justify-center gap-2 rounded-md border-2 border-[#FFFFFF] bg-transparent px-6 py-3.5 text-[14px] font-bold uppercase tracking-[0.05em] text-[#FFFFFF] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#FFFFFF] hover:text-[#123B68]"
                  >
                    <Phone className="h-4 w-4" strokeWidth={2.5} aria-hidden="true" />
                    <span>Enquire Now</span>
                  </Link>
                )}
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-xl border-4 border-[#FFFFFF] bg-[#FFFFFF] shadow-[0_18px_44px_rgba(18,59,104,0.38)]">
                <img
                  src={material.image}
                  alt={material.imageAlt}
                  className="aspect-[16/10] w-full object-cover object-center"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* B. Available Products Under This Material */}
      <section
        id="available-products"
        aria-labelledby="available-products-heading"
        className="w-full bg-[#F5F8FC] py-16 sm:py-20 lg:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl pb-10 border-b border-[#123B68]/12">
            <div className="inline-flex items-center gap-3">
              <span className="h-[3px] w-8 bg-[#07509A]" aria-hidden="true" />
              <span className="text-[12.5px] font-bold uppercase tracking-[0.18em] text-[#07509A]">
                PRODUCT RANGE
              </span>
            </div>
            <h2
              id="available-products-heading"
              className="mt-3 text-[30px] sm:text-[38px] lg:text-[44px] font-extrabold uppercase leading-[1.1] tracking-[-0.02em] text-[#123B68]"
            >
              Available {material.name} Products
            </h2>
            <p className="mt-3 text-[15.5px] sm:text-[16.5px] font-medium leading-[1.65] text-[#123B68]/80">
              Select any product category below to view specifications,
              available grades and enquiry options for {material.name}.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7 items-stretch">
            {products.map((product) => (
              <Link
                key={product.slug}
                to={product.route}
                className="group flex h-full flex-col overflow-hidden rounded-xl border border-[#123B68] bg-[#123B68] shadow-[0_6px_20px_rgba(18,59,104,0.12)] transition-all duration-300 hover:-translate-y-1 hover:border-[#07509A] hover:bg-[#07509A] hover:shadow-[0_14px_30px_rgba(7,80,154,0.25)]"
                aria-label={`View ${product.combinedName}`}
              >
                <div className="relative h-56 w-full overflow-hidden bg-[#FFFFFF]">
                  <img
                    src={getProductMaterialImage(product.slug, material.slug, product.image)}
                    alt={product.combinedName}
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
                      {product.combinedName}
                    </h3>
                    <p className="mt-2.5 text-[14px] font-medium leading-[1.6] text-[#FFFFFF]/85">
                      {product.shortDescription}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-[#FFFFFF]/15">
                    <span className="inline-flex items-center gap-2 text-[13px] font-bold uppercase tracking-[0.08em] text-[#FFFFFF] group-hover:underline underline-offset-4">
                      <span>View Details</span>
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

      {/* CTA */}
      <section className="relative w-full border-t-[6px] border-[#FFFFFF] py-12 sm:py-14 lg:py-16 overflow-hidden bg-[#123B68]">
        <img
          src={ctaBg}
          alt="Ranuja Metal Industries warehouse"
          className="absolute inset-0 h-full w-full object-cover object-center"
          aria-hidden="true"
        />
        <div className="absolute inset-0 bg-[#123B68]/75" aria-hidden="true" />
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
          <div>
            <h2 className="text-[26px] sm:text-[32px] font-extrabold text-[#FFFFFF]">
              Looking for {material.name} for Your Project?
            </h2>
            <p className="mt-2 text-[15px] font-medium text-[#FFFFFF]/85">
              Connect with Ranuja Metal Industries for availability and enquiries.
            </p>
          </div>
          <Link
            to={`/contact?material=${encodeURIComponent(material.name)}`}
            className="inline-flex items-center justify-center gap-2 rounded-md bg-[#07509A] px-7 py-3.5 text-[14px] font-bold uppercase tracking-[0.05em] text-[#FFFFFF] hover:bg-[#FFFFFF] hover:text-[#123B68] transition-colors whitespace-nowrap"
          >
            <span>Get In Touch</span>
            <ArrowRight className="h-4 w-4" strokeWidth={2.5} aria-hidden="true" />
          </Link>
        </div>
      </section>
    </div>
  )
}
