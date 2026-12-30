import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowRight,
  Award,
  Building2,
  CheckCircle2,
  ChevronRight,
  ExternalLink,
  FileCheck2,
  FileText,
  MapPin,
  Phone,
  ShieldCheck,
} from 'lucide-react'
import { updatePageSeo } from '../utils/seo'
import heroImage from '../assets/certificates-hero.jpg'
import ctaBg from '../assets/about-warehouse.jpg'
import udyamPdf from '../assets/udyam-certificate.pdf.pdf'

export default function CertificatesPage() {
  useEffect(() => {
    updatePageSeo({
      title: 'Certificates | Ranuja Metal Industries',
      description:
        'View the official Udyam Registration Certificate (UDYAM-HR-05-0100530) and verified company documentation of Ranuja Metal Industries, IMT Manesar, Gurugram.',
      path: '/certificates',
    })
  }, [])

  return (
    <main className="w-full overflow-x-hidden bg-[#FFFFFF]">
      {/* 1. HERO SECTION */}
      <section
        aria-labelledby="certificates-hero-heading"
        className="relative w-full overflow-hidden bg-[#07509A] border-b border-[#123B68]"
      >
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.07]"
          aria-hidden="true"
          style={{
            backgroundImage:
              'linear-gradient(#FFFFFF 1px, transparent 1px), linear-gradient(90deg, #FFFFFF 1px, transparent 1px)',
            backgroundSize: '56px 56px',
          }}
        />
        <div
          className="pointer-events-none hidden lg:block absolute top-0 right-0 h-full w-[34%] bg-[#123B68]"
          aria-hidden="true"
        />

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 sm:py-24 lg:py-32">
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
                    Certificates
                  </li>
                </ol>
              </nav>

              <div className="inline-flex items-center gap-3 rounded-full border border-[#FFFFFF]/25 bg-[#123B68]/60 px-4 py-1.5">
                <span className="h-2 w-2 rounded-full bg-[#FFFFFF]" aria-hidden="true" />
                <span className="text-[11.5px] sm:text-[12px] font-bold uppercase tracking-[0.18em] text-[#FFFFFF]">
                  RANUJA METAL INDUSTRIES / CERTIFICATES
                </span>
              </div>

              <h1
                id="certificates-hero-heading"
                className="mt-4 text-[32px] sm:text-[40px] lg:text-[46px] font-extrabold uppercase leading-[1.08] tracking-[-0.02em] text-[#FFFFFF]"
              >
                OFFICIAL CERTIFICATES
              </h1>

              <p className="mt-4 max-w-xl text-[15px] sm:text-[16px] font-medium leading-[1.65] text-[#FFFFFF]/90">
                Verified government registration and official documentation for
                Ranuja Metal Industries, IMT Manesar, Gurugram, Haryana.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <a
                  href={udyamPdf}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center justify-center gap-2 rounded-md bg-[#FFFFFF] px-6 py-3 text-[13px] font-bold uppercase tracking-[0.05em] text-[#07509A] shadow-[0_6px_18px_rgba(18,59,104,0.25)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#123B68] hover:text-[#FFFFFF]"
                >
                  <span>View Udyam Certificate</span>
                  <ExternalLink
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                    strokeWidth={2.5}
                    aria-hidden="true"
                  />
                </a>
                <Link
                  to="/contact"
                  className="inline-flex items-center justify-center gap-2 rounded-md border-2 border-[#FFFFFF] bg-transparent px-6 py-3 text-[13px] font-bold uppercase tracking-[0.05em] text-[#FFFFFF] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#FFFFFF] hover:text-[#07509A]"
                >
                  <span>Request Copy</span>
                </Link>
              </div>
            </div>

            {/* RIGHT IMAGE */}
            <div className="lg:col-span-6 xl:col-span-7">
              <div className="overflow-hidden rounded-xl border-4 border-[#FFFFFF] bg-[#FFFFFF] shadow-[0_18px_44px_rgba(18,59,104,0.38)]">
                <img
                  src={heroImage}
                  alt="Ranuja Metal Industries official quality certificates and stainless steel samples"
                  className="aspect-[16/10] w-full object-cover object-center"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. UDYAM REGISTRATION CERTIFICATE SECTION */}
      <section
        id="udyam-certificate"
        aria-labelledby="udyam-heading"
        className="w-full bg-[#F5F8FC] py-16 sm:py-20 lg:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl pb-10 border-b border-[#123B68]/12">
            <div className="inline-flex items-center gap-3">
              <span className="h-[3px] w-8 bg-[#07509A]" aria-hidden="true" />
              <span className="text-[12.5px] font-bold uppercase tracking-[0.18em] text-[#07509A]">
                GOVERNMENT OF INDIA · MINISTRY OF MSME
              </span>
            </div>
            <h2
              id="udyam-heading"
              className="mt-3 text-[30px] sm:text-[38px] lg:text-[42px] font-extrabold uppercase leading-[1.1] tracking-[-0.02em] text-[#123B68]"
            >
              Udyam Registration Certificate
            </h2>
            <p className="mt-3 text-[15.5px] sm:text-[16.5px] font-medium leading-[1.65] text-[#123B68]/80">
              Official MSME Udyam Registration issued by the Ministry of Micro,
              Small and Medium Enterprises, Government of India.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* LEFT: Featured Udyam Certificate PDF Card */}
            <a
              href={udyamPdf}
              target="_blank"
              rel="noopener noreferrer"
              className="lg:col-span-7 group flex flex-col justify-between overflow-hidden rounded-xl border-2 border-[#123B68] bg-[#123B68] text-[#FFFFFF] shadow-[0_12px_32px_rgba(18,59,104,0.14)] transition-all duration-300 hover:-translate-y-1 hover:border-[#07509A] hover:bg-[#07509A]"
            >
              <div className="p-6 sm:p-8 lg:p-10 flex flex-col h-full justify-between">
                <div>
                  <div className="flex items-center justify-between gap-4">
                    <span className="inline-flex h-13 w-13 items-center justify-center rounded-lg bg-[#07509A] group-hover:bg-[#123B68] text-[#FFFFFF] transition-colors">
                      <Award className="h-7 w-7" aria-hidden="true" />
                    </span>
                    <span className="inline-flex items-center gap-1.5 rounded-md bg-[#FFFFFF]/15 px-3.5 py-1.5 text-[12px] font-extrabold uppercase tracking-[0.1em] text-[#FFFFFF]">
                      <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                      <span>Official PDF</span>
                    </span>
                  </div>

                  <p className="mt-6 text-[12px] font-bold uppercase tracking-[0.16em] text-[#FFFFFF]/80">
                    Ministry of MSME · Government of India
                  </p>
                  <h3 className="mt-2 text-[24px] sm:text-[28px] font-extrabold leading-[1.2] text-[#FFFFFF]">
                    Udyam Registration Certificate
                  </h3>
                  <p className="mt-3 text-[15px] font-medium leading-[1.65] text-[#FFFFFF]/85">
                    Official MSME Udyam Registration issued to{' '}
                    <strong className="text-[#FFFFFF]">
                      Ranuja Metal Industries
                    </strong>{' '}
                    for ferrous and non-ferrous metal trading &amp; supply.
                  </p>

                  <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3 rounded-lg bg-[#FFFFFF]/10 p-4 border border-[#FFFFFF]/15">
                    <div>
                      <span className="block text-[11px] font-bold uppercase tracking-[0.12em] text-[#FFFFFF]/75">
                        Registration Number
                      </span>
                      <span className="mt-0.5 block text-[15px] font-extrabold text-[#FFFFFF]">
                        UDYAM-HR-05-0100530
                      </span>
                    </div>
                    <div>
                      <span className="block text-[11px] font-bold uppercase tracking-[0.12em] text-[#FFFFFF]/75">
                        Enterprise Type
                      </span>
                      <span className="mt-0.5 block text-[15px] font-extrabold text-[#FFFFFF]">
                        Micro · Trading (2024–25)
                      </span>
                    </div>
                  </div>
                </div>

                <div className="mt-8 pt-5 border-t border-[#FFFFFF]/15 flex items-center justify-between">
                  <span className="inline-flex items-center gap-2.5 rounded-md bg-[#FFFFFF] px-5 py-2.5 text-[13px] font-extrabold uppercase tracking-[0.06em] text-[#07509A] transition-colors group-hover:bg-[#F5F8FC]">
                    <FileText className="h-4 w-4" aria-hidden="true" />
                    <span>Open Certificate PDF</span>
                  </span>
                  <ExternalLink
                    className="h-5 w-5 text-[#FFFFFF] transition-transform duration-200 group-hover:translate-x-1"
                    strokeWidth={2.5}
                    aria-hidden="true"
                  />
                </div>
              </div>
            </a>

            {/* RIGHT: Registration & Compliance Overview */}
            <div className="lg:col-span-5 flex flex-col justify-between rounded-xl border border-[#123B68]/15 border-t-4 border-t-[#07509A] bg-[#FFFFFF] p-6 sm:p-8 shadow-[0_8px_24px_rgba(18,59,104,0.08)]">
              <div>
                <span className="text-[11.5px] font-extrabold uppercase tracking-[0.16em] text-[#07509A]">
                  VERIFIED CREDENTIALS
                </span>
                <h3 className="mt-2 text-[22px] font-extrabold text-[#123B68]">
                  Registration &amp; Compliance
                </h3>

                <ul className="mt-6 space-y-5">
                  <li className="flex items-start gap-3.5">
                    <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#F5F8FC] text-[#07509A]">
                      <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-[14px] font-extrabold text-[#123B68]">
                        MSME Udyam Registered
                      </p>
                      <p className="text-[13.5px] font-medium text-[#123B68]/75">
                        UDYAM-HR-05-0100530 · Incorporated 29/02/2024
                      </p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3.5">
                    <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#F5F8FC] text-[#07509A]">
                      <Building2 className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-[14px] font-extrabold text-[#123B68]">
                        GSTIN Registered Enterprise
                      </p>
                      <p className="text-[13.5px] font-medium text-[#123B68]/75">
                        Compliant proprietary metal stockist &amp; supplier
                      </p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3.5">
                    <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#F5F8FC] text-[#07509A]">
                      <MapPin className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-[14px] font-extrabold text-[#123B68]">
                        IMT Manesar, Gurugram
                      </p>
                      <p className="text-[13.5px] font-medium text-[#123B68]/75">
                        DIC Gurgaon (Haryana) · MSME-DFO Karnal
                      </p>
                    </div>
                  </li>
                </ul>
              </div>

              <div className="mt-7 pt-5 border-t border-[#123B68]/10">
                <Link
                  to="/contact"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-[#07509A] px-5 py-3 text-[13px] font-extrabold uppercase tracking-[0.06em] text-[#FFFFFF] transition-colors hover:bg-[#123B68]"
                >
                  <span>Request Official Copy</span>
                  <ArrowRight className="h-4 w-4" strokeWidth={2.5} aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>

          {/* Embedded Udyam Certificate PDF Viewer */}
          <div className="mt-10 overflow-hidden rounded-xl border-2 border-[#123B68]/15 bg-[#FFFFFF] shadow-[0_12px_32px_rgba(18,59,104,0.10)]">
            <div className="flex flex-wrap items-center justify-between gap-3 bg-[#123B68] px-6 py-4 text-[#FFFFFF]">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#FFFFFF]/75">
                  Document Preview
                </p>
                <h3 className="text-[17px] sm:text-[18px] font-extrabold">
                  Udyam Registration Certificate — UDYAM-HR-05-0100530
                </h3>
              </div>
              <a
                href={udyamPdf}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-md bg-[#FFFFFF] px-4 py-2 text-[12.5px] font-extrabold uppercase tracking-[0.06em] text-[#07509A] transition-colors hover:bg-[#F5F8FC]"
              >
                <span>Open in New Tab</span>
                <ExternalLink className="h-3.5 w-3.5" strokeWidth={2.5} aria-hidden="true" />
              </a>
            </div>
            <div className="w-full h-[540px] sm:h-[680px] bg-[#F5F8FC]">
              <iframe
                title="Udyam Registration Certificate PDF"
                src={`${udyamPdf}#view=FitH`}
                className="h-full w-full border-0"
              />
            </div>
          </div>

          {/* 3-Column Documentation & Quality Commitment */}
          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="rounded-xl border border-[#123B68]/12 bg-[#FFFFFF] p-6 shadow-[0_4px_16px_rgba(18,59,104,0.05)]">
              <div className="flex items-center justify-between">
                <span className="text-[12px] font-extrabold uppercase tracking-[0.14em] text-[#07509A]">
                  01 · VERIFIED
                </span>
                <ShieldCheck className="h-5 w-5 text-[#07509A]" aria-hidden="true" />
              </div>
              <h4 className="mt-3 text-[17px] font-extrabold text-[#123B68]">
                Government Registered
              </h4>
              <p className="mt-1.5 text-[14px] font-medium leading-[1.6] text-[#123B68]/75">
                Officially registered under the Ministry of MSME, Government of
                India for industrial metal trading.
              </p>
            </div>

            <div className="rounded-xl border border-[#123B68]/12 bg-[#FFFFFF] p-6 shadow-[0_4px_16px_rgba(18,59,104,0.05)]">
              <div className="flex items-center justify-between">
                <span className="text-[12px] font-extrabold uppercase tracking-[0.14em] text-[#07509A]">
                  02 · QUALITY
                </span>
                <FileCheck2 className="h-5 w-5 text-[#07509A]" aria-hidden="true" />
              </div>
              <h4 className="mt-3 text-[17px] font-extrabold text-[#123B68]">
                Material Documentation
              </h4>
              <p className="mt-1.5 text-[14px] font-medium leading-[1.6] text-[#123B68]/75">
                Grade-verified ferrous and non-ferrous metal products supplied
                with clear material specifications.
              </p>
            </div>

            <div className="rounded-xl border border-[#123B68]/12 bg-[#FFFFFF] p-6 shadow-[0_4px_16px_rgba(18,59,104,0.05)]">
              <div className="flex items-center justify-between">
                <span className="text-[12px] font-extrabold uppercase tracking-[0.14em] text-[#07509A]">
                  03 · SUPPORT
                </span>
                <FileText className="h-5 w-5 text-[#07509A]" aria-hidden="true" />
              </div>
              <h4 className="mt-3 text-[17px] font-extrabold text-[#123B68]">
                Vendor Onboarding Ready
              </h4>
              <p className="mt-1.5 text-[14px] font-medium leading-[1.6] text-[#123B68]/75">
                Complete registration and compliance documents available for
                industrial vendor registration.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. CTA SECTION */}
      <section
        aria-labelledby="certificates-cta-heading"
        className="relative w-full border-t-[6px] border-[#FFFFFF] py-12 sm:py-14 lg:py-16 overflow-hidden bg-[#123B68]"
      >
        <img
          src={ctaBg}
          alt="Ranuja Metal Industries metal stock"
          className="absolute inset-0 h-full w-full object-cover object-center opacity-20"
        />
        <div
          className="absolute inset-0 bg-[#123B68]/85"
          aria-hidden="true"
        />

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <span className="text-[12px] font-extrabold uppercase tracking-[0.18em] text-[#FFFFFF]/80">
            CONNECT WITH US
          </span>
          <h2
            id="certificates-cta-heading"
            className="mt-3 text-[28px] sm:text-[36px] lg:text-[42px] font-extrabold uppercase leading-[1.12] text-[#FFFFFF]"
          >
            NEED VERIFIED DOCUMENTATION OR A QUOTE?
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-[15.5px] sm:text-[16.5px] font-medium leading-[1.65] text-[#FFFFFF]/85">
            Contact our team for official company documentation, material
            enquiries, and industrial metal requirements.
          </p>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-4">
            <a
              href="tel:+919649253077"
              className="inline-flex items-center gap-2.5 rounded-lg bg-[#FFFFFF] px-7 py-3.5 text-[14px] font-extrabold uppercase tracking-[0.06em] text-[#07509A] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#F5F8FC]"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              <span>Call +91 9649253077</span>
            </a>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-lg border-2 border-[#FFFFFF] bg-transparent px-7 py-3.5 text-[14px] font-extrabold uppercase tracking-[0.06em] text-[#FFFFFF] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#FFFFFF] hover:text-[#07509A]"
            >
              <span>Contact Us</span>
              <ArrowRight className="h-4 w-4" strokeWidth={2.5} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </main>
  )
}
