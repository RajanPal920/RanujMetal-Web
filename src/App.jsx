import { useEffect } from 'react'
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import { Award } from 'lucide-react'

import Navbar from './components/Navbar'
import HeroSlider from './components/HeroSlider'
import MarqueeSection from './components/MarqueeSection'
import ProductsSection from './components/ProductsSection'
import AboutSection from './components/AboutSection'
import WhyChooseSection from './components/WhyChooseSection'
import MaterialsSection from './components/MaterialsSection'
import IndustriesSection from './components/IndustriesSection'
import ExportCountriesSection from './components/ExportCountriesSection'
import CtaSection from './components/CtaSection'
import Footer from './components/Footer'
import FloatingContactButtons from './components/FloatingContactButtons'
import AboutPage from './pages/AboutPage'

function PageBanner({ label, title, description }) {
  return (
    <section className="w-full bg-[#123B68] border-b-4 border-[#07509A] py-14 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="inline-flex items-center gap-3">
          <span className="h-[3px] w-8 bg-[#07509A]" aria-hidden="true" />
          <span className="text-[13px] font-bold uppercase tracking-[0.18em] text-[#FFFFFF]">
            {label}
          </span>
        </div>
        <h1 className="mt-3 text-[34px] sm:text-[42px] lg:text-[50px] font-extrabold leading-[1.1] tracking-[-0.02em] text-[#FFFFFF]">
          {title}
        </h1>
        {description && (
          <p className="mt-4 max-w-2xl text-[16px] sm:text-[17px] font-medium leading-[1.65] text-[#FFFFFF]/85">
            {description}
          </p>
        )}
      </div>
    </section>
  )
}

function HomePage() {
  return (
    <>
      <HeroSlider />
      <MarqueeSection />
      <ProductsSection />
      <AboutSection />
      <WhyChooseSection />
      <MaterialsSection />
      <IndustriesSection />
      <ExportCountriesSection />
      <CtaSection />
    </>
  )
}

function ProductsPage() {
  return (
    <>
      <PageBanner
        label="OUR PRODUCT RANGE"
        title="Products"
        description="Explore our range of stainless steel, copper, brass, aluminium, pipes, fittings, sheets, plates, bars and fasteners."
      />
      <ProductsSection />
      <CtaSection />
    </>
  )
}

function MaterialsPage() {
  return (
    <>
      <PageBanner
        label="MATERIAL CATALOG"
        title="Materials"
        description="Discover our ferrous and non-ferrous metal materials for diverse industrial requirements."
      />
      <MaterialsSection />
      <IndustriesSection />
      <CtaSection />
    </>
  )
}

function CertificatesPage() {
  return (
    <>
      <PageBanner
        label="CERTIFICATIONS & QUALITY"
        title="Certificates"
        description="Official documentation and quality certificates for Ranuja Metal Industries."
      />
      <section className="w-full bg-[#F5F8FC] py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-center justify-center rounded-xl border-2 border-dashed border-[#123B68]/20 bg-[#FFFFFF] px-6 py-16 text-center shadow-[0_6px_20px_rgba(18,59,104,0.05)]">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#07509A] text-[#FFFFFF]">
              <Award className="h-8 w-8" strokeWidth={2} aria-hidden="true" />
            </div>
            <h2 className="mt-5 text-[24px] font-extrabold text-[#123B68]">
              Certificates Ready to Upload
            </h2>
            <p className="mt-2 max-w-lg text-[15px] font-medium leading-[1.65] text-[#123B68]/75">
              Share your official company certificates (images or PDFs) to
              display them here with full preview support.
            </p>
          </div>
        </div>
      </section>
      <CtaSection />
    </>
  )
}

function ContactPage() {
  return (
    <>
      <PageBanner
        label="LET'S CONNECT"
        title="Contact Us"
        description="Get in touch with Ranuja Metal Industries for your industrial metal requirements."
      />
      <CtaSection />
    </>
  )
}

// Scrolls to top whenever the route changes (replaces your manual scroll logic)
function ScrollToTopOnRouteChange() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [pathname])
  return null
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTopOnRouteChange />
      <div className="min-h-screen bg-[#F5F8FC]">
        <Navbar />
        <main>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/products" element={<ProductsPage />} />
            <Route path="/materials" element={<MaterialsPage />} />
            <Route path="/certificates" element={<CertificatesPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/quote" element={<ContactPage />} />
            {/* Fallback: unknown path → Home */}
            <Route path="*" element={<HomePage />} />
          </Routes>
        </main>
        <Footer />
        <FloatingContactButtons />
      </div>
    </BrowserRouter>
  )
}