import { useEffect } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, ArrowRight, CheckCircle2, ChevronRight, Phone } from 'lucide-react'
import { getGradeDetails } from '../data/productMaterialData'
import { getProductSeoSlug } from '../data/products'
import { getMaterialSeoSlug } from '../components/MaterialCategoriesGrid'
import { SITE_URL, updatePageSeo } from '../utils/seo'
import ctaBg from '../assets/about-warehouse.jpg'

export default function GradeDetailsPage() {
  const { productSlug, materialSlug, gradeSlug } = useParams()
  const details = getGradeDetails(productSlug, materialSlug, gradeSlug)

  useEffect(() => {
    if (details) {
      const prodSeoSlug = getProductSeoSlug(details.product.slug)
      const matSeoSlug = getMaterialSeoSlug(details.material.slug)
      const pagePath = `/products/${prodSeoSlug}/${matSeoSlug}/${details.grade.slug}`
      updatePageSeo({
        title: `${details.fullTitle} Supplier in India | Ranuja Metal Industries`,
        description: details.grade.shortDesc,
        keywords: `${details.fullTitle}, ${details.grade.name} Supplier, Ranuja Metal Industries`,
        path: pagePath,
        jsonLd: {
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
            { '@type': 'ListItem', position: 2, name: 'Products', item: `${SITE_URL}/products` },
            { '@type': 'ListItem', position: 3, name: details.product.name, item: `${SITE_URL}/products/${prodSeoSlug}` },
            { '@type': 'ListItem', position: 4, name: details.material.name, item: `${SITE_URL}/products/${prodSeoSlug}/${matSeoSlug}` },
            { '@type': 'ListItem', position: 5, name: details.grade.name, item: `${SITE_URL}${pagePath}` },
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
            Grade Not Found
          </h1>
          <p className="mt-3 text-[15px] font-medium text-[#123B68]/75">
            The requested product grade page could not be found.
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

  const {
    product,
    material,
    grade,
    fullTitle,
    overview,
    specs,
    applications,
    relatedGrades,
  } = details

  const enquiryUrl = `/contact?product=${encodeURIComponent(
    product.name
  )}&material=${encodeURIComponent(material.name)}&grade=${encodeURIComponent(
    grade.name
  )}`

  return (
    <div className="bg-[#FFFFFF]">
      {/* HERO & BREADCRUMB */}
      <section className="w-full bg-[#07509A] border-b-4 border-[#123B68] py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="mb-6">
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
              <li>
                <Link
                  to={`/products/${getProductSeoSlug(product.slug)}/${getMaterialSeoSlug(material.slug)}`}
                  className="hover:text-[#FFFFFF]"
                >
                  {material.name}
                </Link>
              </li>
              <li aria-hidden="true">
                <ChevronRight className="h-3.5 w-3.5" strokeWidth={2.5} />
              </li>
              <li aria-current="page" className="text-[#FFFFFF]">
                {grade.name}
              </li>
            </ol>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7">
              <span className="inline-flex items-center rounded-full border border-[#FFFFFF]/25 bg-[#123B68]/60 px-3.5 py-1 text-[12px] font-extrabold uppercase tracking-[0.16em] text-[#FFFFFF]">
                {grade.name} • {material.name}
              </span>
              <h1 className="mt-4 text-[32px] sm:text-[42px] lg:text-[48px] font-extrabold uppercase leading-[1.08] text-[#FFFFFF]">
                {fullTitle}
              </h1>
              <p className="mt-4 max-w-2xl text-[15.5px] sm:text-[17px] font-medium leading-[1.65] text-[#FFFFFF]/90">
                {grade.shortDesc} {overview}
              </p>

              <div className="mt-7 flex flex-wrap gap-3">
                <Link
                  to={enquiryUrl}
                  className="inline-flex items-center gap-2 rounded-md bg-[#FFFFFF] px-6 py-3.5 text-[14px] font-bold uppercase text-[#07509A] hover:bg-[#123B68] hover:text-[#FFFFFF] transition-colors"
                >
                  <Phone className="h-4 w-4" strokeWidth={2.5} aria-hidden="true" />
                  <span>Enquire For {grade.name}</span>
                </Link>
                <Link
                  to={`/products/${getProductSeoSlug(product.slug)}/${getMaterialSeoSlug(material.slug)}`}
                  className="inline-flex items-center gap-2 rounded-md border-2 border-[#FFFFFF] px-6 py-3.5 text-[14px] font-bold uppercase text-[#FFFFFF] hover:bg-[#FFFFFF] hover:text-[#123B68] transition-colors"
                >
                  <ArrowLeft className="h-4 w-4" strokeWidth={2.5} aria-hidden="true" />
                  <span>Back to {material.name} {product.name}</span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-xl border-4 border-[#FFFFFF] bg-[#FFFFFF] shadow-[0_18px_44px_rgba(18,59,104,0.38)]">
                <img
                  src={product.image}
                  alt={fullTitle}
                  className="aspect-[16/10] w-full object-cover object-center"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* KEY CHARACTERISTICS & SPECIFICATIONS */}
      <section className="w-full bg-[#F5F8FC] py-14 sm:py-16 border-b border-[#123B68]/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-5">
            <h2 className="text-[26px] font-extrabold text-[#123B68]">
              Key Characteristics
            </h2>
            <ul className="mt-5 space-y-3">
              {grade.characteristics.map((char) => (
                <li
                  key={char}
                  className="flex items-start gap-3 rounded-lg border border-[#123B68]/12 bg-[#FFFFFF] p-4 text-[14.5px] font-bold text-[#123B68]"
                >
                  <CheckCircle2
                    className="mt-0.5 h-5 w-5 shrink-0 text-[#07509A]"
                    aria-hidden="true"
                  />
                  <span>{char}</span>
                </li>
              ))}
            </ul>

            <h3 className="mt-8 text-[20px] font-extrabold text-[#123B68]">
              Typical Applications
            </h3>
            <ul className="mt-3 space-y-2">
              {applications.map((app) => (
                <li
                  key={app}
                  className="text-[14.5px] font-semibold text-[#123B68]/80 flex items-center gap-2"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-[#07509A]" />
                  <span>{app}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-7">
            <h2 className="text-[26px] font-extrabold text-[#123B68]">
              Technical Specifications
            </h2>
            <div className="mt-5 overflow-hidden rounded-xl border border-[#123B68]/15 bg-[#FFFFFF]">
              <table className="w-full text-left border-collapse">
                <tbody>
                  <tr className="bg-[#FFFFFF]">
                    <th className="w-[42%] px-5 py-3.5 text-[13.5px] font-bold text-[#123B68] border-b border-[#123B68]/10">
                      Grade
                    </th>
                    <td className="px-5 py-3.5 text-[14px] font-bold text-[#07509A] border-b border-[#123B68]/10">
                      {grade.name}
                    </td>
                  </tr>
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

            {/* Related Grades Section (Full Cards) */}
          </div>
        </div>
      </section>

      {relatedGrades.length > 0 && (
        <section className="w-full bg-[#FFFFFF] py-14 sm:py-16 border-b border-[#123B68]/10">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="inline-flex items-center gap-3">
              <span className="h-[3px] w-8 bg-[#07509A]" aria-hidden="true" />
              <span className="text-[12.5px] font-bold uppercase tracking-[0.18em] text-[#07509A]">
                OTHER GRADES
              </span>
            </div>
            <h2 className="mt-3 text-[26px] sm:text-[32px] font-extrabold text-[#123B68]">
              Other {material.name} Grades for {product.name}
            </h2>

            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {relatedGrades.map((rg) => (
                <Link
                  key={rg.slug}
                  to={`/products/${getProductSeoSlug(product.slug)}/${getMaterialSeoSlug(material.slug)}/${rg.slug}`}
                  className="group flex flex-col justify-between rounded-xl border border-[#123B68] bg-[#123B68] p-6 text-[#FFFFFF] shadow-[0_6px_20px_rgba(18,59,104,0.12)] transition-all duration-300 hover:-translate-y-1 hover:border-[#07509A] hover:bg-[#07509A]"
                >
                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#FFFFFF]/70">
                      GRADE
                    </span>
                    <h3 className="mt-2 text-[21px] font-extrabold text-[#FFFFFF]">
                      {rg.name}
                    </h3>
                    <p className="mt-2 text-[14px] font-medium leading-[1.6] text-[#FFFFFF]/85">
                      {rg.shortDesc}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-[#FFFFFF]/15">
                    <span className="inline-flex items-center gap-2 text-[13px] font-bold uppercase tracking-[0.08em] text-[#FFFFFF] group-hover:underline underline-offset-4">
                      <span>View Grade</span>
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

      {/* CTA */}
      <section className="relative w-full border-t-[6px] border-[#FFFFFF] py-12 sm:py-14 overflow-hidden bg-[#123B68]">
        <img
          src={ctaBg}
          alt="Ranuja Metal Industries warehouse"
          className="absolute inset-0 h-full w-full object-cover object-center"
          aria-hidden="true"
        />
        <div className="absolute inset-0 bg-[#123B68]/75" aria-hidden="true" />
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
          <div>
            <h2 className="text-[26px] sm:text-[32px] font-extrabold uppercase text-[#FFFFFF]">
              Request A Quote for {fullTitle}
            </h2>
            <p className="mt-2 text-[15px] font-medium text-[#FFFFFF]/90">
              Connect with our team for availability, dimensions and enquiries.
            </p>
          </div>
          <Link
            to={enquiryUrl}
            className="inline-flex items-center justify-center gap-2 rounded-md bg-[#07509A] px-7 py-3.5 text-[14px] font-bold uppercase text-[#FFFFFF] hover:bg-[#FFFFFF] hover:text-[#123B68] transition-colors whitespace-nowrap"
          >
            <span>Send An Enquiry</span>
            <ArrowRight className="h-4 w-4" strokeWidth={2.5} aria-hidden="true" />
          </Link>
        </div>
      </section>
    </div>
  )
}
