import { useEffect } from 'react'
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import { ORGANIZATION_SCHEMA, SITE_URL, updatePageSeo } from './utils/seo'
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
import ProductsPage from './pages/ProductsPage'   // ✅ NEW — imports the hero page
import ProductDetailPage from './pages/ProductDetailPage'
import ContactPage from './pages/ContactPage'
import MaterialsPage from './pages/MaterialsPage'
import MaterialDetailPage from './pages/MaterialDetailPage'
import ProductMaterialDetailsPage from './pages/ProductMaterialDetailsPage'
import GradeDetailsPage from './pages/GradeDetailsPage'
import CertificatesPage from './pages/CertificatesPage'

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
  useEffect(() => {
    updatePageSeo({
      title: 'Ranuja Metal Industries | Metal & Stainless Steel Supplier in India',
      description:
        'Ranuja Metal Industries is a Ferrous and Non-Ferrous Metal Supplier in India, Stainless Steel Supplier in Manesar, SS 304 Supplier in Gurugram, Metal Stockist in Haryana, and Industrial Pipe Fittings Supplier.',
      keywords:
        'Stainless Steel Supplier in Manesar, SS 304 Supplier in Gurugram, Metal Stockist in Haryana, Ferrous and Non-Ferrous Metal Supplier in India, Industrial Pipe Fittings Supplier, Ranuja Metal Industries',
      path: '/',
      jsonLd: [
        ORGANIZATION_SCHEMA,
        {
          '@context': 'https://schema.org',
          '@type': 'WebSite',
          name: 'Ranuja Metal Industries',
          url: SITE_URL,
        },
      ],
    })
  }, [])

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

// ❌ REMOVED the inline ProductsPage() — it now lives in ./pages/ProductsPage.jsx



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
            <Route path="/products/:slug" element={<ProductDetailPage />} />
            <Route
              path="/products/:productSlug/:materialSlug"
              element={<ProductMaterialDetailsPage />}
            />
            <Route
              path="/products/:productSlug/:materialSlug/:gradeSlug"
              element={<GradeDetailsPage />}
            />
            <Route path="/materials" element={<MaterialsPage />} />
            <Route path="/materials/:slug" element={<MaterialDetailPage />} />
            <Route path="/certificates" element={<CertificatesPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/quote" element={<ContactPage />} />
            <Route path="*" element={<HomePage />} />
          </Routes>
        </main>
        <Footer />
        <FloatingContactButtons />
      </div>
    </BrowserRouter>
  )
}