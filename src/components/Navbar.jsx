import { useEffect, useRef, useState } from 'react'
import { ChevronDown, Menu, X } from 'lucide-react'
import { Link, useLocation } from 'react-router-dom'
import rmiLogo from '../assets/rmi-logo.png'
import { PRODUCTS, getProductSeoSlug } from '../data/products'
import { MATERIALS_LIST, getMaterialSeoSlug } from './MaterialCategoriesGrid'

const DROPDOWN_PRODUCTS = PRODUCTS

const DROPDOWN_MATERIALS = [
  'Stainless Steel',
  'Copper',
  'Brass',
  'Aluminium',
  'Titanium',
  'Inconel',
  'Monel',
  'Carbon Steel',
  'Nickel',
  'Alloy Steel',
  'Mild Steel',
]

const NAV_LINKS = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Products', href: '/products', hasDropdown: true },
  { label: 'Materials', href: '/materials', hasMaterialsDropdown: true },
  { label: 'Certificates', href: '/certificates' },
  { label: 'Contact', href: '/contact' },
]

export default function Navbar() {
  const location = useLocation()
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [isProductsOpen, setIsProductsOpen] = useState(false)
  const [isMaterialsOpen, setIsMaterialsOpen] = useState(false)
  const [isMobileProductsOpen, setIsMobileProductsOpen] = useState(false)
  const [isMobileMaterialsOpen, setIsMobileMaterialsOpen] = useState(false)
  const dropdownRef = useRef(null)
  const materialsDropdownRef = useRef(null)

  const getActiveLabel = () => {
    const path = location.pathname
    if (path === '/') return 'Home'
    if (path.startsWith('/about')) return 'About'
    if (path.startsWith('/products')) return 'Products'
    if (path.startsWith('/materials')) return 'Materials'
    if (path.startsWith('/certificates')) return 'Certificates'
    if (path.startsWith('/contact')) return 'Contact'
    return ''
  }

  const activeLink = getActiveLabel()

  useEffect(() => {
    setIsProductsOpen(false)
    setIsMaterialsOpen(false)
    setIsMobileMenuOpen(false)
  }, [location.pathname])

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsProductsOpen(false)
      }
      if (
        materialsDropdownRef.current &&
        !materialsDropdownRef.current.contains(event.target)
      ) {
        setIsMaterialsOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  useEffect(() => {
    if (!isMobileMenuOpen) return
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setIsMobileMenuOpen(false)
        setIsProductsOpen(false)
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [isMobileMenuOpen])

  return (
    <header className="sticky top-0 z-50 w-full bg-[#FFFFFF] border-b-4 border-[#123B68] shadow-[0_2px_12px_rgba(18,59,104,0.08)]">
      <div className="relative flex h-24 md:h-[124px] w-full items-stretch justify-between">
        {/* LEFT: White Logo Zone */}
        <div className="flex shrink-0 items-center bg-[#FFFFFF] pl-4 sm:pl-6 lg:pl-8 pr-4 z-10">
          <Link
            to="/"
            onClick={() => setIsMobileMenuOpen(false)}
            className="flex items-center py-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#07509A] rounded"
            aria-label="Ranuja Metal Industries Home"
          >
            <img
              src={rmiLogo}
              alt="Ranuja Metal Industries"
              className="w-[210px] sm:w-[260px] md:w-[300px] lg:w-[340px] xl:w-[380px] h-auto max-h-[164px] object-contain select-none"
            />
          </Link>
        </div>

        {/* RIGHT: Diagonal-Cut Solid Blue Navigation Bar Starting Right Before Navlinks */}
        <div className="hidden lg:flex relative flex-none items-center justify-end ml-auto pl-20 xl:pl-24 pr-8 xl:pr-12">
          {/* Background Layer with Diagonal Clip (keeps dropdown unclipped) */}
          <div
            className="pointer-events-none absolute inset-0 bg-[#07509A]"
            style={{
              clipPath: 'polygon(36px 0, 100% 0, 100% 100%, 0 100%)',
            }}
            aria-hidden="true"
          />
          <div className="relative z-10 flex items-center gap-6 xl:gap-8">
            <nav aria-label="Primary Navigation">
              <ul className="flex items-center gap-5 xl:gap-7">
                {NAV_LINKS.map((item) => {
                  const isActive = activeLink === item.label

                  if (item.hasDropdown) {
                    return (
                      <li
                        key={item.label}
                        ref={dropdownRef}
                        className="relative"
                        onMouseEnter={() => setIsProductsOpen(true)}
                        onMouseLeave={() => setIsProductsOpen(false)}
                      >
                        <div className="flex items-center gap-1">
                          <Link
                            to={item.href}
                            aria-current={isActive ? 'page' : undefined}
                            className={`relative py-2 text-[16.5px] xl:text-[18px] font-bold tracking-[0.01em] text-[#FFFFFF] transition-opacity duration-200 hover:opacity-85 ${isActive
                              ? 'after:absolute after:bottom-0 after:left-0 after:h-[3px] after:w-full after:bg-[#FFFFFF]'
                              : ''
                              }`}
                          >
                            {item.label}
                          </Link>
                          <button
                            type="button"
                            onClick={() => setIsProductsOpen((prev) => !prev)}
                            aria-expanded={isProductsOpen}
                            aria-label="Toggle Products menu"
                            className="p-1 text-[#FFFFFF] hover:opacity-80 focus:outline-none"
                          >
                            <ChevronDown
                              className={`h-4.5 w-4.5 transition-transform duration-200 ${isProductsOpen ? 'rotate-180' : ''
                                }`}
                              strokeWidth={2.5}
                            />
                          </button>
                        </div>

                        {/* Horizontal Dark-Blue Products Dropdown Menu */}
                        {isProductsOpen && (
                          <div className="absolute left-1/2 -translate-x-1/2 top-full pt-2.5 w-[540px] z-50">
                            <div className="rounded-lg border-2 border-[#FFFFFF]/25 bg-[#123B68] p-3 shadow-[0_16px_38px_rgba(18,59,104,0.45)]">
                              <div className="px-3 pb-2.5 mb-2 border-b border-[#FFFFFF]/20 flex items-center justify-between">
                                <span className="text-[11px] font-extrabold uppercase tracking-[0.16em] text-[#FFFFFF]/80">
                                  Our Product Categories
                                </span>
                                <Link
                                  to="/products"
                                  onClick={() => setIsProductsOpen(false)}
                                  className="text-[12px] font-extrabold uppercase tracking-[0.12em] text-[#FFFFFF] hover:underline underline-offset-4"
                                >
                                  View All Products →
                                </Link>
                              </div>
                              <ul className="grid grid-cols-2 gap-1.5">
                                {DROPDOWN_PRODUCTS.map((product) => (
                                  <li key={product.id}>
                                    <Link
                                      to={`/products/${getProductSeoSlug(product.slug)}`}
                                      onClick={() => setIsProductsOpen(false)}
                                      className="flex items-center gap-2 rounded-md px-3 py-2 text-[14px] font-bold text-[#FFFFFF] transition-colors duration-150 hover:bg-[#07509A]"
                                    >
                                      <span className="h-1.5 w-1.5 rounded-full bg-[#FFFFFF]/70 shrink-0" aria-hidden="true" />
                                      <span>{product.name}</span>
                                    </Link>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          </div>
                        )}
                      </li>
                    )
                  }

                  if (item.hasMaterialsDropdown) {
                    return (
                      <li
                        key={item.label}
                        ref={materialsDropdownRef}
                        className="relative"
                        onMouseEnter={() => setIsMaterialsOpen(true)}
                        onMouseLeave={() => setIsMaterialsOpen(false)}
                      >
                        <div className="flex items-center gap-1">
                          <Link
                            to={item.href}
                            aria-current={isActive ? 'page' : undefined}
                            className={`relative py-2 text-[16.5px] xl:text-[18px] font-bold tracking-[0.01em] text-[#FFFFFF] transition-opacity duration-200 hover:opacity-85 ${
                              isActive
                                ? 'after:absolute after:bottom-0 after:left-0 after:h-[3px] after:w-full after:bg-[#FFFFFF]'
                                : ''
                            }`}
                          >
                            {item.label}
                          </Link>
                          <button
                            type="button"
                            onClick={() => setIsMaterialsOpen((prev) => !prev)}
                            aria-expanded={isMaterialsOpen}
                            aria-label="Toggle Materials menu"
                            className="p-1 text-[#FFFFFF] hover:opacity-80 focus:outline-none"
                          >
                            <ChevronDown
                              className={`h-4.5 w-4.5 transition-transform duration-200 ${
                                isMaterialsOpen ? 'rotate-180' : ''
                              }`}
                              strokeWidth={2.5}
                            />
                          </button>
                        </div>

                        {/* Horizontal Dark-Blue Materials Dropdown Menu */}
                        {isMaterialsOpen && (
                          <div className="absolute left-1/2 -translate-x-1/2 top-full pt-2.5 w-[540px] z-50">
                            <div className="rounded-lg border-2 border-[#FFFFFF]/25 bg-[#123B68] p-3 shadow-[0_16px_38px_rgba(18,59,104,0.45)]">
                              <div className="px-3 pb-2.5 mb-2 border-b border-[#FFFFFF]/20 flex items-center justify-between">
                                <span className="text-[11px] font-extrabold uppercase tracking-[0.16em] text-[#FFFFFF]/80">
                                  Our Material Range
                                </span>
                                <Link
                                  to="/materials"
                                  onClick={() => setIsMaterialsOpen(false)}
                                  className="text-[12px] font-extrabold uppercase tracking-[0.12em] text-[#FFFFFF] hover:underline underline-offset-4"
                                >
                                  View All Materials →
                                </Link>
                              </div>
                              <ul className="grid grid-cols-2 gap-1.5">
                                {MATERIALS_LIST.map((mat) => (
                                  <li key={mat.id}>
                                    <Link
                                      to={`/materials/${getMaterialSeoSlug(mat.slug)}`}
                                      onClick={() => setIsMaterialsOpen(false)}
                                      className="flex items-center gap-2 rounded-md px-3 py-2 text-[14px] font-bold text-[#FFFFFF] transition-colors duration-150 hover:bg-[#07509A]"
                                    >
                                      <span className="h-1.5 w-1.5 rounded-full bg-[#FFFFFF]/70 shrink-0" aria-hidden="true" />
                                      <span>{mat.name}</span>
                                    </Link>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          </div>
                        )}
                      </li>
                    )
                  }

                  return (
                    <li key={item.label}>
                      <Link
                        to={item.href}
                        aria-current={isActive ? 'page' : undefined}
                        className={`relative inline-block py-2 text-[16.5px] xl:text-[18px] font-bold tracking-[0.01em] text-[#FFFFFF] transition-opacity duration-200 hover:opacity-85 ${isActive
                          ? 'after:absolute after:bottom-0 after:left-0 after:h-[3px] after:w-full after:bg-[#FFFFFF]'
                          : ''
                          }`}
                      >
                        {item.label}
                      </Link>
                    </li>
                  )
                })}
              </ul>
            </nav>

            {/* White CTA Button inside Blue Bar */}
            <Link
              to="/contact"
              className="inline-flex items-center justify-center rounded-md bg-[#FFFFFF] px-6 py-2.5 text-[14.5px] font-extrabold uppercase tracking-[0.04em] text-[#07509A] shadow-[0_4px_12px_rgba(18,59,104,0.2)] transition-colors duration-200 hover:bg-[#123B68] hover:text-[#FFFFFF] whitespace-nowrap"
            >
              Get A Quote
            </Link>
          </div>
        </div>

        {/* Tablet & Mobile Right Controls (Diagonal-Cut Solid Blue Bar) */}
        <div className="flex lg:hidden relative flex-none items-center justify-end ml-auto pl-10 sm:pl-14 pr-4 sm:pr-6">
          <div
            className="pointer-events-none absolute inset-0 bg-[#07509A]"
            style={{
              clipPath: 'polygon(26px 0, 100% 0, 100% 100%, 0 100%)',
            }}
            aria-hidden="true"
          />
          <div className="relative z-10 flex items-center gap-3">
            <Link
              to="/contact"
              className="hidden md:inline-flex items-center justify-center rounded-md bg-[#FFFFFF] px-5 py-2 text-sm font-extrabold uppercase tracking-[0.04em] text-[#07509A] hover:bg-[#123B68] hover:text-[#FFFFFF] transition-colors"
            >
              Get A Quote
            </Link>
            <button
              type="button"
              onClick={() => setIsMobileMenuOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={isMobileMenuOpen}
              aria-controls="mobile-nav-drawer"
              className="inline-flex h-11 w-11 items-center justify-center rounded-md text-[#FFFFFF] hover:bg-[#123B68]/60"
            >
              <Menu className="h-6 w-6" strokeWidth={2.25} aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Backdrop */}
      <div
        className={`fixed inset-0 z-50 bg-[#123B68]/40 transition-opacity duration-300 lg:hidden ${isMobileMenuOpen
          ? 'opacity-100 pointer-events-auto'
          : 'opacity-0 pointer-events-none'
          }`}
        onClick={() => setIsMobileMenuOpen(false)}
        aria-hidden="true"
      />

      {/* Mobile / Tablet Slide-In Drawer */}
      <aside
        id="mobile-nav-drawer"
        role="dialog"
        aria-modal="true"
        aria-label="Mobile Navigation"
        className={`fixed top-0 right-0 z-50 flex h-full w-full max-w-[320px] flex-col bg-[#FFFFFF] shadow-[0_0_24px_rgba(18,59,104,0.16)] transition-transform duration-300 ease-out lg:hidden ${isMobileMenuOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
      >
        <div className="flex h-20 items-center justify-between border-b border-[#123B68]/10 px-5">
          <img
            src={rmiLogo}
            alt="Ranuja Metal Industries"
            className="h-12 w-auto object-contain select-none"
          />
          <button
            type="button"
            onClick={() => setIsMobileMenuOpen(false)}
            aria-label="Close navigation menu"
            className="inline-flex h-10 w-10 items-center justify-center rounded-md text-[#123B68] hover:bg-[#F5F8FC] hover:text-[#07509A]"
          >
            <X className="h-6 w-6" strokeWidth={2.25} aria-hidden="true" />
          </button>
        </div>

        <nav
          aria-label="Mobile Primary Navigation"
          className="flex-1 overflow-y-auto px-5 py-6"
        >
          <ul className="flex flex-col gap-1">
            {NAV_LINKS.map((item) => {
              const isActive = activeLink === item.label
              if (item.hasDropdown) {
                return (
                  <li key={item.label}>
                    <div className="flex items-center justify-between rounded-md">
                      <Link
                        to={item.href}
                        onClick={() => setIsMobileMenuOpen(false)}
                        className={`flex-1 rounded-md px-4 py-3 text-base font-bold ${isActive
                          ? 'bg-[#F5F8FC] text-[#07509A]'
                          : 'text-[#123B68] hover:bg-[#F5F8FC]'
                          }`}
                      >
                        {item.label}
                      </Link>
                      <button
                        type="button"
                        onClick={() => setIsMobileProductsOpen((prev) => !prev)}
                        aria-label="Toggle Products submenu"
                        className="p-3 text-[#123B68]"
                      >
                        <ChevronDown
                          className={`h-4 w-4 transition-transform duration-200 ${isMobileProductsOpen ? 'rotate-180' : ''
                            }`}
                          strokeWidth={2.5}
                        />
                      </button>
                    </div>
                    {isMobileProductsOpen && (
                      <ul className="mt-1 ml-4 border-l-2 border-[#07509A]/25 pl-3 space-y-1">
                        {DROPDOWN_PRODUCTS.map((product) => (
                          <li key={product.id}>
                            <Link
                              to={`/products/${getProductSeoSlug(product.slug)}`}
                              onClick={() => setIsMobileMenuOpen(false)}
                              className="block rounded px-3 py-2 text-[14px] font-semibold text-[#123B68]/85 hover:bg-[#F5F8FC] hover:text-[#07509A]"
                            >
                              {product.name}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    )}
                  </li>
                )
              }

              if (item.hasMaterialsDropdown) {
                return (
                  <li key={item.label}>
                    <div className="flex items-center justify-between">
                      <Link
                        to={item.href}
                        onClick={() => setIsMobileMenuOpen(false)}
                        className={`flex-1 rounded-md px-4 py-3 text-base font-bold ${isActive
                          ? 'bg-[#F5F8FC] text-[#07509A] border-l-4 border-[#07509A]'
                          : 'text-[#123B68] hover:bg-[#F5F8FC] hover:text-[#07509A] border-l-4 border-transparent'
                          }`}
                      >
                        <span>{item.label}</span>
                      </Link>
                      <button
                        type="button"
                        onClick={() => setIsMobileMaterialsOpen((prev) => !prev)}
                        aria-label="Toggle Materials Menu"
                        aria-expanded={isMobileMaterialsOpen}
                        className="p-3 text-[#123B68] hover:text-[#07509A]"
                      >
                        <ChevronDown
                          className={`h-5 w-5 transition-transform duration-200 ${isMobileMaterialsOpen ? 'rotate-180' : ''}`}
                        />
                      </button>
                    </div>
                    {isMobileMaterialsOpen && (
                      <ul className="mt-1 ml-4 border-l-2 border-[#07509A]/25 pl-3 space-y-1">
                        {MATERIALS_LIST.map((mat) => (
                          <li key={mat.id}>
                            <Link
                              to={`/materials/${getMaterialSeoSlug(mat.slug)}`}
                              onClick={() => setIsMobileMenuOpen(false)}
                              className="block rounded px-3 py-2 text-[14px] font-semibold text-[#123B68]/85 hover:bg-[#F5F8FC] hover:text-[#07509A]"
                            >
                              {mat.name}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    )}
                  </li>
                )
              }

              return (
                <li key={item.label}>
                  <Link
                    to={item.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className={`flex items-center justify-between rounded-md px-4 py-3 text-base font-bold ${isActive
                      ? 'bg-[#F5F8FC] text-[#07509A] border-l-4 border-[#07509A]'
                      : 'text-[#123B68] hover:bg-[#F5F8FC] hover:text-[#07509A] border-l-4 border-transparent'
                      }`}
                  >
                    <span>{item.label}</span>
                  </Link>
                </li>
              )
            })}
          </ul>
        </nav>

        <div className="border-t border-[#123B68]/10 p-5">
          <Link
            to="/contact"
            onClick={() => setIsMobileMenuOpen(false)}
            className="flex w-full items-center justify-center rounded-md bg-[#07509A] px-6 py-3 text-base font-bold text-[#FFFFFF] hover:bg-[#123B68]"
          >
            Get A Quote
          </Link>
        </div>
      </aside>
    </header>
  )
}
