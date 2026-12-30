import { useEffect } from 'react'
import { Link, Navigate, useParams } from 'react-router-dom'
import { ArrowRight, ChevronRight, Phone } from 'lucide-react'
import { getProductBySlug, getProductSeoSlug, PRODUCTS } from '../data/products'
import { SITE_URL, updatePageSeo } from '../utils/seo'
import MaterialCategoriesGrid from '../components/MaterialCategoriesGrid'
import ctaBg from '../assets/about-warehouse.jpg'

export default function ProductDetailPage() {
  const { slug } = useParams()
  const product = getProductBySlug(slug)

  useEffect(() => {
    if (product) {
      const seoSlug = getProductSeoSlug(product.slug)
      updatePageSeo({
        title: `${product.name} Supplier in India | Ranuja Metal Industries`,
        description: product.shortDescription,
        keywords: `${product.name} Supplier in India, ${product.name} Stockist, Ranuja Metal Industries`,
        path: `/products/${seoSlug}`,
        jsonLd: {
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
            { '@type': 'ListItem', position: 2, name: 'Products', item: `${SITE_URL}/products` },
            { '@type': 'ListItem', position: 3, name: product.name, item: `${SITE_URL}/products/${seoSlug}` },
          ],
        },
      })
    }
  }, [product])

  if (!product) {
    return <Navigate to="/products" replace />
  }

  return (
    <div className="bg-[#FFFFFF]">
      {/* 1. HERO SECTION (Blue Split-Panel Design) */}
      <section
        aria-labelledby="product-hero-heading"
        className="relative w-full bg-[#07509A] border-b-4 border-[#123B68] overflow-hidden"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 min-h-[540px] lg:h-[600px] xl:h-[620px]">
          {/* LEFT PANEL: Logo Blue Content Area */}
          <div className="order-2 lg:order-1 lg:col-span-5 flex flex-col justify-center bg-[#07509A] px-5 sm:px-8 lg:pl-10 xl:pl-16 lg:pr-8 py-8 sm:py-10 lg:py-12">
            {/* Working Breadcrumb */}
            <nav aria-label="Breadcrumb" className="mb-5">
              <ol className="flex flex-wrap items-center gap-2 text-[13px] font-bold text-[#FFFFFF]/80">
                <li>
                  <Link to="/" className="hover:text-[#FFFFFF] transition-colors">
                    Home
                  </Link>
                </li>
                <li aria-hidden="true">
                  <ChevronRight className="h-3.5 w-3.5" strokeWidth={2.5} />
                </li>
                <li>
                  <Link
                    to="/products"
                    className="hover:text-[#FFFFFF] transition-colors"
                  >
                    Products
                  </Link>
                </li>
                <li aria-hidden="true">
                  <ChevronRight className="h-3.5 w-3.5" strokeWidth={2.5} />
                </li>
                <li aria-current="page" className="text-[#FFFFFF]">
                  {product.name}
                </li>
              </ol>
            </nav>

            {/* Brand Label */}
            <div className="mb-3.5 inline-flex items-center gap-3">
              <span className="h-[3px] w-8 bg-[#FFFFFF]" aria-hidden="true" />
              <span className="text-[12px] sm:text-[13px] font-bold uppercase tracking-[0.18em] text-[#FFFFFF]">
                RANUJA METAL INDUSTRIES
              </span>
            </div>

            {/* Dynamic Product Heading */}
            <h1
              id="product-hero-heading"
              className="text-[32px] sm:text-[40px] md:text-[44px] lg:text-[46px] xl:text-[54px] font-extrabold uppercase leading-[1.08] tracking-[-0.015em] text-[#FFFFFF]"
            >
              {product.name}
            </h1>

            {/* Description */}
            <p className="mt-4 max-w-lg text-[15px] sm:text-[16px] xl:text-[17px] font-medium leading-[1.6] text-[#FFFFFF]/90">
              {product.shortDescription}
            </p>

            {/* CTA Buttons */}
            <div className="mt-7 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <a
                href="#available-materials"
                className="group inline-flex items-center justify-center gap-2 rounded-md bg-[#FFFFFF] px-6 py-3.5 text-[14.5px] font-bold uppercase tracking-[0.04em] text-[#07509A] transition-colors duration-200 hover:bg-[#123B68] hover:text-[#FFFFFF] whitespace-nowrap"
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
                className="inline-flex items-center justify-center rounded-md border-2 border-[#FFFFFF] bg-transparent px-6 py-3.5 text-[14.5px] font-bold uppercase tracking-[0.04em] text-[#FFFFFF] transition-colors duration-200 hover:bg-[#FFFFFF] hover:text-[#123B68] whitespace-nowrap"
              >
                Contact Us
              </Link>
            </div>
          </div>

          {/* RIGHT PANEL: Unobstructed Product Photography */}
          <div className="order-1 lg:order-2 lg:col-span-7 relative h-[280px] sm:h-[360px] md:h-[420px] lg:h-full overflow-hidden bg-[#F5F8FC]">
            <img
              src={product.image}
              alt={product.imageAlt}
              className="h-full w-full object-cover object-center brightness-[1.08] contrast-[1.04]"
            />

            {/* Floating Spec Badge */}
            <div className="absolute bottom-4 left-4 sm:bottom-6 sm:left-6 z-20 rounded-md bg-[#FFFFFF] border-l-4 border-[#07509A] px-4 py-3 sm:px-5 sm:py-3.5 shadow-[0_8px_24px_rgba(18,59,104,0.18)]">
              <p className="text-[11px] sm:text-[12px] font-bold uppercase tracking-[0.14em] text-[#07509A]">
                Product Category
              </p>
              <p className="mt-0.5 text-[13px] sm:text-[15px] font-extrabold text-[#123B68]">
                {product.name}
              </p>
            </div>

            {/* Counter Tag */}
            <div className="absolute top-4 right-4 sm:top-6 sm:right-6 z-20 rounded bg-[#123B68] px-3 py-1.5 text-[12px] font-bold tracking-[0.12em] text-[#FFFFFF]">
              {product.id} / 0{PRODUCTS.length}
            </div>
          </div>
        </div>
      </section>

      {/* 2. ALL 11 MATERIAL CATEGORY CARDS */}
      <MaterialCategoriesGrid
        id="available-materials"
        eyebrow="MATERIAL OPTIONS"
        heading="EXPLORE AVAILABLE MATERIALS"
        subtitle="Discover our extensive range of premium metal materials for industrial applications."
        fromProduct={{ name: product.name, slug: product.slug }}
      />

      {/* 3. CTA SECTION */}
      <section
        aria-labelledby="product-detail-cta-heading"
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
                id="product-detail-cta-heading"
                className="mt-3 text-[28px] sm:text-[34px] lg:text-[38px] font-extrabold uppercase leading-[1.12] tracking-[-0.02em] text-[#FFFFFF]"
              >
                NEED THE RIGHT MATERIAL FOR YOUR REQUIREMENTS?
              </h2>
              <p className="mt-3 text-[15px] sm:text-[16px] font-medium leading-[1.6] text-[#FFFFFF]/90">
                Connect with our team to explore the right metal materials and
                industrial solutions for your business.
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
    </div>
  )
}
