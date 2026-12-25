// src/pages/ProductDetailPage.jsx
import { Link, useParams, Navigate } from 'react-router-dom'
import { ArrowRight, ChevronRight, Phone } from 'lucide-react'
import { PRODUCTS, getProductBySlug, getRelatedProducts } from '../data/products'

export default function ProductDetailPage() {
    const { slug } = useParams()
    const product = getProductBySlug(slug)

    if (!product) {
        // Unknown slug → fallback to Products catalogue
        return <Navigate to="/products" replace />
    }

    const related = getRelatedProducts(product)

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
                                <Link to="/products" className="hover:text-[#07509A]">
                                    Products
                                </Link>
                            </li>
                            <li aria-hidden="true">
                                <ChevronRight className="h-3.5 w-3.5" strokeWidth={2.5} />
                            </li>
                            <li aria-current="page" className="text-[#07509A]">
                                {product.name}
                            </li>
                        </ol>
                    </nav>
                </div>
            </div>

            {/* Product Hero */}
            <section className="relative w-full bg-[#07509A] border-b-4 border-[#123B68] py-12 sm:py-16 overflow-hidden">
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
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
                        <div className="lg:col-span-6">
                            <span className="inline-flex items-center rounded-full border border-[#FFFFFF]/25 bg-[#123B68]/60 px-3.5 py-1 text-[12px] font-extrabold tracking-[0.18em] text-[#FFFFFF]">
                                {product.id}
                            </span>
                            <h1 className="mt-3 text-[32px] sm:text-[40px] lg:text-[46px] font-extrabold leading-[1.08] tracking-[-0.02em] text-[#FFFFFF]">
                                {product.name}
                            </h1>
                            <p className="mt-4 max-w-xl text-[15.5px] sm:text-[16.5px] font-medium leading-[1.7] text-[#FFFFFF]/90">
                                {product.intro}
                            </p>

                            <div className="mt-6 flex flex-wrap gap-3">
                                <Link
                                    to="/contact"
                                    className="group/btn inline-flex items-center gap-2 rounded-md bg-[#07509A] px-6 py-3 text-[13.5px] font-bold uppercase tracking-[0.05em] text-[#FFFFFF] transition-colors duration-200 hover:bg-[#123B68]"
                                >
                                    <Phone className="h-4 w-4" strokeWidth={2.5} aria-hidden="true" />
                                    <span>Request An Enquiry</span>
                                </Link>
                                <Link
                                    to="/products"
                                    className="inline-flex items-center gap-2 rounded-md border-2 border-[#123B68] bg-transparent px-6 py-3 text-[13.5px] font-bold uppercase tracking-[0.05em] text-[#123B68] transition-colors duration-200 hover:bg-[#123B68] hover:text-[#FFFFFF]"
                                >
                                    Back to Products
                                </Link>
                            </div>
                        </div>

                        <div className="lg:col-span-6">
                            <div className="relative overflow-hidden rounded-lg border border-[#123B68] bg-[#FFFFFF]">
                                <img
                                    src={product.image}
                                    alt={product.imageAlt}
                                    className="aspect-[16/10] w-full object-cover"
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Overview + Confirmed Info */}
            <section className="w-full bg-[#FFFFFF] py-14 sm:py-16">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
                        <div className="lg:col-span-7">
                            <div className="inline-flex items-center gap-3">
                                <span className="h-[3px] w-10 bg-[#07509A]" aria-hidden="true" />
                                <span className="text-[12px] font-bold uppercase tracking-[0.2em] text-[#07509A]">
                                    PRODUCT OVERVIEW
                                </span>
                            </div>
                            <h2 className="mt-3 text-[26px] sm:text-[32px] font-extrabold leading-[1.15] text-[#123B68]">
                                {product.name} — Product Overview
                            </h2>
                            <p className="mt-4 text-[15.5px] font-medium leading-[1.7] text-[#123B68]/80">
                                {product.intro} Ranuja Metal Industries supplies this product
                                category for different industrial material requirements. For
                                specific product enquiries, please get in touch with our team.
                            </p>
                        </div>

                        <div className="lg:col-span-5">
                            <div className="rounded-lg border border-[#123B68]/15 bg-[#F5F8FC] p-6">
                                <h3 className="text-[16px] font-extrabold text-[#123B68]">
                                    Product Information
                                </h3>
                                <ul className="mt-4 space-y-2.5">
                                    {product.confirmedItems.map((item) => (
                                        <li
                                            key={item}
                                            className="flex items-start gap-3 text-[14.5px] font-medium text-[#123B68]/85"
                                        >
                                            <span
                                                className="mt-2 inline-block h-1.5 w-1.5 shrink-0 rounded-full bg-[#07509A]"
                                                aria-hidden="true"
                                            />
                                            {item}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Gallery (single main image + related product images as visual support) */}
            <section className="w-full bg-[#F5F8FC] py-14 sm:py-16 border-t border-b border-[#123B68]/10">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="inline-flex items-center gap-3">
                        <span className="h-[3px] w-10 bg-[#07509A]" aria-hidden="true" />
                        <span className="text-[12px] font-bold uppercase tracking-[0.2em] text-[#07509A]">
                            PRODUCT IMAGES
                        </span>
                    </div>
                    <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                        <div className="overflow-hidden rounded-lg border border-[#123B68]/15 bg-[#FFFFFF]">
                            <img
                                src={product.image}
                                alt={product.imageAlt}
                                className="aspect-[16/10] w-full object-cover"
                            />
                        </div>
                        {related.slice(0, 2).map((rel) => (
                            <Link
                                key={rel.slug}
                                to={`/products/${rel.slug}`}
                                className="group overflow-hidden rounded-lg border border-[#123B68]/15 bg-[#FFFFFF] transition-colors hover:border-[#07509A]"
                            >
                                <img
                                    src={rel.image}
                                    alt={rel.imageAlt}
                                    className="aspect-[16/10] w-full object-cover transition-transform duration-500 group-hover:scale-105"
                                />
                            </Link>
                        ))}
                    </div>
                </div>
            </section>

            {/* Related Products */}
            {related.length > 0 && (
                <section className="w-full bg-[#FFFFFF] py-14 sm:py-16">
                    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                        <div className="inline-flex items-center gap-3">
                            <span className="h-[3px] w-10 bg-[#07509A]" aria-hidden="true" />
                            <span className="text-[12px] font-bold uppercase tracking-[0.2em] text-[#07509A]">
                                RELATED PRODUCTS
                            </span>
                        </div>
                        <h2 className="mt-3 text-[26px] sm:text-[32px] font-extrabold leading-[1.15] text-[#123B68]">
                            Explore Related Categories
                        </h2>

                        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                            {related.map((rel) => (
                                <Link
                                    key={rel.slug}
                                    to={`/products/${rel.slug}`}
                                    className="group flex flex-col overflow-hidden rounded-lg border border-[#123B68]/15 bg-[#F5F8FC] transition-all hover:border-[#07509A] hover:-translate-y-0.5"
                                >
                                    <div className="h-36 overflow-hidden bg-[#FFFFFF]">
                                        <img
                                            src={rel.image}
                                            alt={rel.imageAlt}
                                            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                                            loading="lazy"
                                        />
                                    </div>
                                    <div className="p-4">
                                        <span className="text-[11px] font-extrabold tracking-[0.15em] text-[#07509A]">
                                            {rel.id}
                                        </span>
                                        <h3 className="mt-1 text-[15px] font-extrabold leading-[1.2] text-[#123B68]">
                                            {rel.name}
                                        </h3>
                                        <span className="mt-3 inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.1em] text-[#07509A]">
                                            View Details
                                            <ArrowRight
                                                className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1"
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

            {/* Enquiry CTA */}
            <section className="w-full bg-[#123B68] py-12 sm:py-16">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
                        <div className="lg:col-span-8">
                            <span className="inline-block h-[3px] w-10 bg-[#07509A] mb-3" aria-hidden="true" />
                            <p className="text-[22px] sm:text-[26px] font-extrabold leading-[1.2] text-[#FFFFFF]">
                                Need {product.name} for your industrial requirements?
                            </p>
                            <p className="mt-2 text-[14.5px] font-medium text-[#FFFFFF]/80">
                                Send us an enquiry and our team will get in touch.
                            </p>
                        </div>
                        <div className="lg:col-span-4 flex flex-wrap lg:justify-end gap-3">
                            <Link
                                to="/contact"
                                className="inline-flex items-center gap-2 rounded-md bg-[#07509A] px-6 py-3 text-[13px] font-bold uppercase tracking-[0.05em] text-[#FFFFFF] transition-colors hover:bg-[#FFFFFF] hover:text-[#07509A]"
                            >
                                Request An Enquiry
                                <ArrowRight className="h-4 w-4" strokeWidth={2.5} aria-hidden="true" />
                            </Link>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    )
}