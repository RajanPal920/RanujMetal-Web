import { useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { ChevronDown, Menu, X } from 'lucide-react'
import rmiLogo from '../assets/rmi-logo.png'

const NAV_LINKS = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Products', href: '/products', hasDropdown: true },
  { label: 'Materials', href: '/materials' },
  { label: 'Certificates', href: '/certificates' },
  { label: 'Contact', href: '/contact' },
]

export default function Navbar() {
  const location = useLocation()
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  // Derive the active link from the current URL path.
  // Match the exact path first; otherwise fall back to prefix match so
  // nested routes like /products/stainless still highlight "Products".
  const pathname = location.pathname
  const activeLink =
    NAV_LINKS.find((item) => item.href === pathname)?.label ||
    NAV_LINKS.find(
      (item) => item.href !== '/' && pathname.startsWith(item.href)
    )?.label ||
    'Home'

  useEffect(() => {
    if (!isMobileMenuOpen) return

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setIsMobileMenuOpen(false)
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [isMobileMenuOpen])

  // Close the mobile drawer whenever the route changes
  useEffect(() => {
    setIsMobileMenuOpen(false)
  }, [location.pathname])

  return (
    <header className="sticky top-0 z-50 w-full bg-[#FFFFFF] border-b border-[#123B68]/10 shadow-[0_2px_10px_rgba(18,59,104,0.06)]">
      <div className="mx-auto flex h-20 md:h-[100px] max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Left: Official RMI Logo */}
        <a
          href="#home"
          onClick={() => setIsMobileMenuOpen(false)}
          className="flex shrink-0 items-center py-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#07509A] focus-visible:ring-offset-2 rounded"
          aria-label="Ranuja Metal Industries Home"
        >
          <img
            src={rmiLogo}
            alt="Ranuja Metal Industries"
            className="h-[76px] sm:h-[88px] md:h-24 lg:h-[125px] w-auto object-contain select-none"
          />
        </a>

        {/* Right: Desktop & Tablet Navigation */}
        <div className="hidden lg:flex items-center gap-7 xl:gap-9">
          <nav aria-label="Primary Navigation">
            <ul className="flex items-center gap-6 xl:gap-8">
              {NAV_LINKS.map((item) => {
                const isActive = activeLink === item.label
                return (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      onClick={() => setIsMobileMenuOpen(false)}
                      aria-current={isActive ? 'page' : undefined}
                      className={`group relative inline-flex items-center gap-1 py-2 text-[17px] xl:text-[18px] font-bold tracking-[0.01em] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#07509A] focus-visible:ring-offset-2 rounded ${isActive ? 'text-[#07509A]' : 'text-[#123B68]'
                        }`}
                    >
                      {/* Dual-layer vertical text roll animation */}
                      <span className="relative inline-block overflow-hidden leading-[1.2]">
                        <span
                          className={`block transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${isActive
                              ? 'text-[#07509A]'
                              : 'group-hover:-translate-y-full'
                            }`}
                        >
                          {item.label}
                        </span>
                        {!isActive && (
                          <span
                            aria-hidden="true"
                            className="absolute left-0 top-full block w-full text-[#07509A] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-full"
                          >
                            {item.label}
                          </span>
                        )}
                      </span>
                      {item.hasDropdown && (
                        <ChevronDown
                          className={`h-4.5 w-4.5 shrink-0 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-y-[2px] group-hover:text-[#07509A] ${isActive ? 'text-[#07509A]' : 'text-[#123B68]'
                            }`}
                          strokeWidth={2.5}
                          aria-hidden="true"
                        />
                      )}
                      {/* Top precision tick */}
                      <span
                        className={`absolute top-0 left-1/2 h-[2px] w-4 -translate-x-1/2 bg-[#07509A] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${isActive
                            ? 'opacity-100 scale-x-100'
                            : 'opacity-0 scale-x-0 group-hover:opacity-100 group-hover:scale-x-100'
                          }`}
                        aria-hidden="true"
                      />
                      {/* Center-out bottom indicator bar */}
                      <span
                        className={`absolute bottom-0 left-1/2 h-[3px] w-full -translate-x-1/2 bg-[#07509A] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] origin-center ${isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                          }`}
                        aria-hidden="true"
                      />
                    </a>
                  </li>
                )
              })}
            </ul>
          </nav>

          <a
            href="#quote"
            className="inline-flex items-center justify-center rounded-md bg-[#07509A] px-6 py-3 text-[16px] xl:text-[17px] font-bold tracking-[0.01em] text-[#FFFFFF] transition-colors duration-200 hover:bg-[#123B68] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#07509A] focus-visible:ring-offset-2 whitespace-nowrap"
          >
            Get A Quote
          </a>
        </div>

        {/* Tablet Compact Navigation (md to lg) */}
        <div className="hidden md:flex lg:hidden items-center gap-4">
          <a
            href="#quote"
            className="inline-flex items-center justify-center rounded-md bg-[#07509A] px-5 py-2 text-sm font-bold text-[#FFFFFF] transition-colors duration-200 hover:bg-[#123B68] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#07509A] focus-visible:ring-offset-2 whitespace-nowrap"
          >
            Get A Quote
          </a>
          <button
            type="button"
            onClick={() => setIsMobileMenuOpen(true)}
            aria-label="Open navigation menu"
            aria-expanded={isMobileMenuOpen}
            aria-controls="mobile-nav-drawer"
            className="inline-flex h-11 w-11 items-center justify-center rounded-md text-[#123B68] transition-colors duration-200 hover:bg-[#F5F8FC] hover:text-[#07509A] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#07509A]"
          >
            <Menu className="h-6 w-6" strokeWidth={2.25} aria-hidden="true" />
          </button>
        </div>

        {/* Mobile Hamburger Button */}
        <button
          type="button"
          onClick={() => setIsMobileMenuOpen(true)}
          aria-label="Open navigation menu"
          aria-expanded={isMobileMenuOpen}
          aria-controls="mobile-nav-drawer"
          className="inline-flex md:hidden h-11 w-11 items-center justify-center rounded-md text-[#123B68] transition-colors duration-200 hover:bg-[#F5F8FC] hover:text-[#07509A] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#07509A]"
        >
          <Menu className="h-6 w-6" strokeWidth={2.25} aria-hidden="true" />
        </button>
      </div>

      {/* Mobile / Tablet Slide-In Drawer Backdrop */}
      <div
        className={`fixed inset-0 z-50 bg-[#123B68]/40 transition-opacity duration-300 lg:hidden ${isMobileMenuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
          }`}
        onClick={() => setIsMobileMenuOpen(false)}
        aria-hidden="true"
      />

      {/* Mobile / Tablet Slide-In Navigation Drawer (from RIGHT) */}
      <aside
        id="mobile-nav-drawer"
        role="dialog"
        aria-modal="true"
        aria-label="Mobile Navigation"
        className={`fixed top-0 right-0 z-50 flex h-full w-full max-w-[320px] flex-col bg-[#FFFFFF] shadow-[0_0_24px_rgba(18,59,104,0.16)] transition-transform duration-300 ease-out lg:hidden ${isMobileMenuOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
      >
        <div className="flex h-28 items-center justify-between border-b border-[#123B68]/10 px-5">
          <img
            src={rmiLogo}
            alt="Ranuja Metal Industries"
            className="h-16 w-auto object-contain select-none"
          />
          <button
            type="button"
            onClick={() => setIsMobileMenuOpen(false)}
            aria-label="Close navigation menu"
            className="inline-flex h-10 w-10 items-center justify-center rounded-md text-[#123B68] transition-colors duration-200 hover:bg-[#F5F8FC] hover:text-[#07509A] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#07509A]"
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
              return (
                <li key={item.label}>
                  <a
                    href={item.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    aria-current={isActive ? 'page' : undefined}
                    className={`flex items-center justify-between rounded-md px-4 py-3 text-lg font-bold transition-colors duration-200 ${isActive
                        ? 'bg-[#F5F8FC] text-[#07509A] border-l-4 border-[#07509A]'
                        : 'text-[#123B68] hover:bg-[#F5F8FC] hover:text-[#07509A] border-l-4 border-transparent'
                      }`}
                  >
                    <span>{item.label}</span>
                    {item.hasDropdown && (
                      <ChevronDown
                        className="h-4 w-4 shrink-0"
                        strokeWidth={2.25}
                        aria-hidden="true"
                      />
                    )}
                  </a>
                </li>
              )
            })}
          </ul>
        </nav>

        <div className="border-t border-[#123B68]/10 p-5">
          <a
            href="#quote"
            onClick={() => setIsMobileMenuOpen(false)}
            className="flex w-full items-center justify-center rounded-md bg-[#07509A] px-6 py-3 text-base font-bold text-[#FFFFFF] transition-colors duration-200 hover:bg-[#123B68] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#07509A] focus-visible:ring-offset-2"
          >
            Get A Quote
          </a>
        </div>
      </aside>
    </header>
  )
}