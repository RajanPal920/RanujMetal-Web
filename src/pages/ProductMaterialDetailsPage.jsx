import { useEffect } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ArrowRight, CheckCircle2, ChevronRight, Layers, Phone } from 'lucide-react'
import { getProductMaterialDetails } from '../data/productMaterialData'
import { getProductMaterialImage } from '../data/productMaterialImages'
import { getProductSeoSlug, getRelatedProducts, PRODUCTS } from '../data/products'
import { getMaterialSeoSlug } from '../components/MaterialCategoriesGrid'
import { SITE_URL, updatePageSeo } from '../utils/seo'
import ctaBg from '../assets/about-warehouse.jpg'

export default function ProductMaterialDetailsPage() {
  const { productSlug, materialSlug } = useParams()
  const details = getProductMaterialDetails(productSlug, materialSlug)

  useEffect(() => {
    if (details) {
      const prodSeoSlug = getProductSeoSlug(details.product.slug)
      const matSeoSlug = getMaterialSeoSlug(details.material.slug)
      const pagePath = `/products/${prodSeoSlug}/${matSeoSlug}`
      updatePageSeo({
        title: `${details.title} Supplier in India | Ranuja Metal Industries`,
        description: details.overview,
        keywords: `${details.title}, ${details.material.name} ${details.product.name} Supplier, Ranuja Metal Industries`,
        path: pagePath,
        jsonLd: {
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
            { '@type': 'ListItem', position: 2, name: 'Products', item: `${SITE_URL}/products` },
            { '@type': 'ListItem', position: 3, name: details.product.name, item: `${SITE_URL}/products/${prodSeoSlug}` },
            { '@type': 'ListItem', position: 4, name: details.material.name, item: `${SITE_URL}${pagePath}` },
          ],
        },
      })
    }
  }, [details])

  if (!details) {
    return (
      <section className="w-full bg-[#F5F8FC] py-20 text-center">
        <div className="mx-auto max-w-xl px-4">
          <h1 className="text-[32px] font-extrabold text-[#123B68]">
            Product &amp; Material Not Found
          </h1>
          <p className="mt-3 text-[15px] font-medium text-[#123B68]/75">
            The requested product and material combination could not be found.
          </p>
          <Link
            to="/products"
            className="mt-6 inline-flex items-center gap-2 rounded-md bg-[#07509A] px-6 py-3 text-[14px] font-bold uppercase text-[#FFFFFF] hover:bg-[#123B68]"
          >
            Back to Products
          </Link>
        </div>
      </section>
    )
  }

  const { product, material, title, overview, forms, applications, specs, grades } =
    details
  const relatedProducts = getRelatedProducts(product)

  const enquiryUrl = `/contact?product=${encodeURIComponent(
    product.name
  )}&material=${encodeURIComponent(material.name)}`

  return (
    <div className="bg-[#FFFFFF]">
      {/* A. HERO SECTION */}
      <section
        aria-labelledby="pm-hero-heading"
        className="relative w-full bg-[#07509A] border-b-4 border-[#123B68] overflow-hidden"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 min-h-[500px] lg:h-[560px]">
          <div className="order-2 lg:order-1 lg:col-span-6 flex flex-col justify-center bg-[#07509A] px-5 sm:px-8 lg:pl-10 xl:pl-16 lg:pr-8 py-10">
            {/* Breadcrumb */}
            <nav aria-label="Breadcrumb" className="mb-5">
              <ol className="flex flex-wrap items-center gap-2 text-[13px] font-bold text-[#FFFFFF]/80">
                <li>
                  <Link to="/" className="hover:text-[#FFFFFF]">
                    Home
                  </Link>
                </li>
                <li aria-hidden="true">
                  <ChevronRight className="h-3.5 w-3.5" strokeWidth={2.5} />
                </li>
                <li>
                  <Link to="/products" className="hover:text-[#FFFFFF]">
                    Products
                  </Link>
                </li>
                <li aria-hidden="true">
                  <ChevronRight className="h-3.5 w-3.5" strokeWidth={2.5} />
                </li>
                <li>
                  <Link
                    to={`/products/${getProductSeoSlug(product.slug)}`}
                    className="hover:text-[#FFFFFF]"
                  >
                    {product.name}
                  </Link>
                </li>
                <li aria-hidden="true">
                  <ChevronRight className="h-3.5 w-3.5" strokeWidth={2.5} />
                </li>
                <li aria-current="page" className="text-[#FFFFFF]">
                  {material.name}
                </li>
              </ol>
            </nav>

            <div className="mb-3 inline-flex items-center gap-3">
              <span className="h-[3px] w-8 bg-[#FFFFFF]" aria-hidden="true" />
              <span className="text-[12px] font-bold uppercase tracking-[0.18em] text-[#FFFFFF]">
                {product.name} • {material.name}
              </span>
            </div>

            <h1
              id="pm-hero-heading"
              className="text-[32px] sm:text-[42px] lg:text-[48px] font-extrabold uppercase leading-[1.08] tracking-[-0.015em] text-[#FFFFFF]"
            >
              {title}
            </h1>

            <p className="mt-4 max-w-xl text-[15px] sm:text-[16.5px] font-medium leading-[1.65] text-[#FFFFFF]/90">
              {product.shortDescription}
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href="#available-grades"
                className="inline-flex items-center justify-center gap-2 rounded-md bg-[#FFFFFF] px-6 py-3.5 text-[14px] font-bold uppercase tracking-[0.04em] text-[#07509A] hover:bg-[#123B68] hover:text-[#FFFFFF] transition-colors"
              >
                <span>View Grades</span>
                <ArrowRight className="h-4 w-4" strokeWidth={2.5} aria-hidden="true" />
              </a>
              <Link
                to={enquiryUrl}
                className="inline-flex items-center justify-center rounded-md border-2 border-[#FFFFFF] bg-transparent px-6 py-3.5 text-[14px] font-bold uppercase tracking-[0.04em] text-[#FFFFFF] hover:bg-[#FFFFFF] hover:text-[#123B68] transition-colors"
              >
                Send Enquiry
              </Link>
            </div>
          </div>

          <div className="order-1 lg:order-2 lg:col-span-6 relative h-[280px] sm:h-[360px] lg:h-full overflow-hidden bg-[#FFFFFF]">
            <img
              src={getProductMaterialImage(product.slug, material.slug, material.image)}
              alt={`${title} industrial product`}
              className="h-full w-full object-cover object-center"
            />
          </div>
        </div>
      </section>

      {/* B. PRODUCT OVERVIEW */}
      <section className="w-full bg-[#FFFFFF] py-14 sm:py-16 border-b border-[#123B68]/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7">
              <span className="text-[12px] font-bold uppercase tracking-[0.18em] text-[#07509A]">
                PRODUCT OVERVIEW
              </span>
              <h2 className="mt-2 text-[28px] sm:text-[34px] font-extrabold text-[#123B68]">
                About {title}
              </h2>
              <p className="mt-4 text-[15.5px] sm:text-[16.5px] font-medium leading-[1.75] text-[#123B68]/80">
                {overview}
              </p>
            </div>
            <div className="lg:col-span-5 rounded-xl border border-[#123B68]/12 bg-[#F5F8FC] p-6">
              <p className="text-[12px] font-extrabold uppercase tracking-[0.16em] text-[#07509A]">
                SUPPLY FORMS
              </p>
              <p className="mt-2 text-[17px] font-bold text-[#123B68]">{forms}</p>
              <p className="mt-4 text-[12px] font-extrabold uppercase tracking-[0.16em] text-[#07509A]">
                MATERIAL CATEGORY
              </p>
              <p className="mt-1 text-[16px] font-bold text-[#123B68]">
                {material.name}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* C. AVAILABLE GRADES SECTION */}
      <section
        id="available-grades"
        className="w-full bg-[#07509A] py-14 sm:py-18 border-b border-[#FFFFFF]/15"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl pb-8 border-b border-[#FFFFFF]/20">
            <div className="inline-flex items-center gap-3">
              <span className="h-[3px] w-8 bg-[#FFFFFF]" aria-hidden="true" />
              <span className="text-[12.5px] font-bold uppercase tracking-[0.18em] text-[#FFFFFF]/90">
                AVAILABLE GRADES
              </span>
            </div>
            <h2 className="mt-3 text-[28px] sm:text-[36px] font-extrabold uppercase text-[#FFFFFF]">
              {material.name} Grades for {product.name}
            </h2>
          </div>

          <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Grade Cards */}
            <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-3.5">
              {grades.map((grade) => (
                <Link
                  key={grade.slug}
                  to={`/products/${getProductSeoSlug(product.slug)}/${getMaterialSeoSlug(material.slug)}/${grade.slug}`}
                  className="group flex flex-col justify-between rounded-xl border border-[#123B68] bg-[#123B68] p-3.5 sm:p-4 text-[#FFFFFF] shadow-[0_4px_14px_rgba(18,59,104,0.10)] transition-all duration-300 hover:-translate-y-1 hover:border-[#07509A] hover:bg-[#07509A]"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="inline-flex h-7 w-7 items-center justify-center rounded-md bg-[#07509A] group-hover:bg-[#123B68] text-[#FFFFFF]">
                        <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                      </span>
                      <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#FFFFFF]/70">
                        GRADE
                      </span>
                    </div>
                    <h3 className="mt-2.5 text-[16px] font-extrabold text-[#FFFFFF]">
                      {grade.name}
                    </h3>
                    <p className="mt-1 text-[12px] font-medium leading-[1.45] text-[#FFFFFF]/85 line-clamp-2">
                      {grade.shortDesc}
                    </p>
                    <ul className="mt-2.5 space-y-1">
                      {grade.characteristics.slice(0, 2).map((char) => (
                        <li
                          key={char}
                          className="flex items-start gap-1.5 text-[11.5px] font-semibold text-[#FFFFFF]/90"
                        >
                          <CheckCircle2
                            className="mt-0.5 h-3 w-3 shrink-0 text-[#FFFFFF]"
                            aria-hidden="true"
                          />
                          <span>{char}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-3 pt-2.5 border-t border-[#FFFFFF]/15">
                    <span className="inline-flex items-center gap-1.5 text-[11.5px] font-bold uppercase tracking-[0.08em] text-[#FFFFFF] group-hover:underline underline-offset-4">
                      <span>View Details</span>
                      <ArrowRight
                        className="h-3 w-3 transition-transform group-hover:translate-x-1"
                        strokeWidth={2.5}
                        aria-hidden="true"
                      />
                    </span>
                  </div>
                </Link>
              ))}
            </div>

            {/* Right Sidebar: Other Main Product Categories */}
            <div className="lg:col-span-4 lg:border-l-2 lg:border-[#FFFFFF]/20 lg:pl-8">
              <aside
                aria-label="Other Product Categories"
                className="rounded-xl border border-[#123B68]/15 border-t-4 border-t-[#07509A] bg-[#FFFFFF] p-6 shadow-[0_6px_20px_rgba(18,59,104,0.06)]"
              >
              <div className="pb-4 border-b border-[#123B68]/10">
                <span className="text-[11px] font-extrabold uppercase tracking-[0.16em] text-[#07509A]">
                  PRODUCT CATEGORIES
                </span>
                <h3 className="mt-1 text-[20px] font-extrabold text-[#123B68]">
                  Explore Main Products
                </h3>
              </div>

              <ul className="mt-4 space-y-1.5">
                {PRODUCTS.map((item) => {
                  const isCurrent = item.slug === product.slug
                  return (
                    <li key={item.slug}>
                      <Link
                        to={`/products/${getProductSeoSlug(item.slug)}`}
                        className={`flex items-center justify-between rounded-md px-3.5 py-2.5 text-[14px] font-bold transition-colors duration-150 ${
                          isCurrent
                            ? 'bg-[#07509A] text-[#FFFFFF]'
                            : 'text-[#123B68] hover:bg-[#F5F8FC] hover:text-[#07509A]'
                        }`}
                      >
                        <span>{item.name}</span>
                        <ArrowRight
                          className="h-4 w-4 shrink-0"
                          strokeWidth={2.25}
                          aria-hidden="true"
                        />
                      </Link>
                    </li>
                  )
                })}
              </ul>
              </aside>
            </div>
          </div>
        </div>
      </section>

      {/* D. TECHNICAL SPECIFICATIONS & E. APPLICATIONS */}
      <section className="w-full bg-[#FFFFFF] py-14 sm:py-16 border-b border-[#123B68]/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Technical Specifications */}
          <div className="lg:col-span-7">
            <span className="text-[12px] font-bold uppercase tracking-[0.18em] text-[#07509A]">
              SPECIFICATIONS
            </span>
            <h2 className="mt-2 text-[26px] sm:text-[32px] font-extrabold text-[#123B68]">
              Technical Specifications
            </h2>
            <div className="mt-6 overflow-hidden rounded-xl border border-[#123B68]/15">
              <table className="w-full text-left border-collapse">
                <tbody>
                  {specs.map((row, idx) => (
                    <tr
                      key={row.label}
                      className={idx % 2 === 0 ? 'bg-[#F5F8FC]' : 'bg-[#FFFFFF]'}
                    >
                      <th className="w-[42%] px-5 py-3.5 text-[13.5px] font-bold text-[#123B68] border-b border-[#123B68]/10">
                        {row.label}
                      </th>
                      <td className="px-5 py-3.5 text-[14px] font-medium text-[#123B68]/85 border-b border-[#123B68]/10">
                        {row.value}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Applications */}
          <div className="lg:col-span-5">
            <span className="text-[12px] font-bold uppercase tracking-[0.18em] text-[#07509A]">
              INDUSTRY USE
            </span>
            <h2 className="mt-2 text-[26px] sm:text-[32px] font-extrabold text-[#123B68]">
              Applications
            </h2>
            <ul className="mt-6 space-y-3">
              {applications.map((app) => (
                <li
                  key={app}
                  className="flex items-center gap-3 rounded-lg border border-[#123B68]/12 bg-[#F5F8FC] px-4 py-3.5 text-[14.5px] font-bold text-[#123B68]"
                >
                  <CheckCircle2
                    className="h-5 w-5 shrink-0 text-[#07509A]"
                    aria-hidden="true"
                  />
                  <span>{app}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* OTHER RELATED PRODUCTS FOR THIS MATERIAL */}
      {relatedProducts.length > 0 && (
        <section className="w-full bg-[#07509A] py-14 sm:py-16 border-t border-[#FFFFFF]/15">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="inline-flex items-center gap-3">
              <span className="h-[3px] w-8 bg-[#FFFFFF]" aria-hidden="true" />
              <span className="text-[12.5px] font-bold uppercase tracking-[0.18em] text-[#FFFFFF]/90">
                RELATED CATEGORIES
              </span>
            </div>
            <h2 className="mt-3 text-[26px] sm:text-[32px] font-extrabold text-[#FFFFFF]">
              Other Related {material.name} Products
            </h2>

            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {relatedProducts.map((rel) => (
                <Link
                  key={rel.slug}
                  to={`/products/${getProductSeoSlug(rel.slug)}/${getMaterialSeoSlug(material.slug)}`}
                  className="group flex flex-col overflow-hidden rounded-xl border border-[#123B68] bg-[#123B68] shadow-[0_6px_20px_rgba(18,59,104,0.12)] transition-all duration-300 hover:-translate-y-1 hover:border-[#07509A] hover:bg-[#07509A]"
                >
                  <div className="h-44 w-full overflow-hidden bg-[#FFFFFF]">
                    <img
                      src={rel.image}
                      alt={`${material.name} ${rel.name}`}
                      loading="lazy"
                      className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="flex flex-1 flex-col justify-between p-5">
                    <div>
                      <h3 className="text-[19px] font-extrabold text-[#FFFFFF]">
                        {material.name} {rel.name}
                      </h3>
                      <p className="mt-2 text-[13.5px] font-medium leading-[1.55] text-[#FFFFFF]/85">
                        {rel.shortDescription}
                      </p>
                    </div>
                    <span className="mt-4 inline-flex items-center gap-2 text-[12.5px] font-bold uppercase tracking-[0.08em] text-[#FFFFFF] group-hover:underline underline-offset-4">
                      <span>View Product</span>
                      <ArrowRight
                        className="h-4 w-4 transition-transform group-hover:translate-x-1"
                        strokeWidth={2.5}
                        aria-hidden="true"
                      />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* F. ENQUIRY CTA */}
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
            <h2 className="text-[28px] sm:text-[34px] font-extrabold uppercase text-[#FFFFFF]">
              Enquire About {title}
            </h2>
            <p className="mt-2 text-[15px] font-medium text-[#FFFFFF]/90">
              Connect with our team for sizes, availability and specifications.
            </p>
          </div>
          <div className="flex flex-wrap gap-3.5">
            <Link
              to={enquiryUrl}
              className="inline-flex items-center gap-2 rounded-md bg-[#07509A] px-6 py-3.5 text-[14px] font-bold uppercase text-[#FFFFFF] hover:bg-[#FFFFFF] hover:text-[#123B68] transition-colors"
            >
              <span>Contact Us</span>
              <ArrowRight className="h-4 w-4" strokeWidth={2.5} aria-hidden="true" />
            </Link>
            <Link
              to={enquiryUrl}
              className="inline-flex items-center gap-2 rounded-md border-2 border-[#FFFFFF] px-6 py-3.5 text-[14px] font-bold uppercase text-[#FFFFFF] hover:bg-[#FFFFFF] hover:text-[#123B68] transition-colors"
            >
              <Phone className="h-4 w-4" strokeWidth={2.5} aria-hidden="true" />
              <span>Send An Enquiry</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
