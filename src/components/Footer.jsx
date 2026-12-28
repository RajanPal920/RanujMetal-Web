import { Link } from 'react-router-dom'
import { ArrowRight, Mail, MapPin, Phone } from 'lucide-react'
import { WhatsAppIcon } from './FloatingContactButtons'
import rmiLogo from '../assets/rmi-logo.png'

const QUICK_LINKS = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Products', href: '/products' },
  { label: 'Materials', href: '/materials' },
  { label: 'Certificates', href: '/certificates' },
  { label: 'Contact', href: '/contact' },
]

const PRODUCT_LINKS = [
  { label: 'Rod & Bar', href: '/products/rod-bar-manufacturer-in-haryana' },
  { label: 'Sheet & Plate', href: '/products/sheet-plate-manufacturer-in-gurugram' },
  { label: 'Pipe', href: '/products/pipe-manufacturer-in-manesar' },
  { label: 'Circles', href: '/products/circles-manufacturer-in-haryana' },
  { label: 'Rings', href: '/products/rings-manufacturer-in-gurugram' },
  { label: 'Fasteners', href: '/products/fasteners-manufacturer-in-manesar' },
  { label: 'Buttweld Fittings', href: '/products/buttweld-fittings-manufacturer-in-haryana' },
  { label: 'Flanges', href: '/products/flanges-manufacturer-in-gurugram' },
  { label: 'Wire & Filler Wires', href: '/products/wire-filler-wires-manufacturer-in-manesar' },
]

export default function Footer() {
  return (
    <footer className="w-full bg-[#123B68] border-t-4 border-[#07509A] text-[#FFFFFF]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-14 sm:pt-16 lg:pt-20 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 xl:gap-10">
          {/* COLUMN 1: Large Logo & Company Introduction */}
          <div className="md:col-span-2 lg:col-span-4 flex flex-col items-start text-left">
            <a
              href="#home"
              aria-label="Ranuja Metal Industries Home"
              className="inline-block rounded-lg bg-[#FFFFFF] px-5 py-3 shadow-[0_6px_20px_rgba(0,0,0,0.16)]"
            >
              <img
                src={rmiLogo}
                alt="Ranuja Metal Industries"
                className="w-[220px] sm:w-[250px] lg:w-[260px] h-auto object-contain select-none"
              />
            </a>

            <h2 className="mt-5 text-[24px] sm:text-[26px] font-extrabold tracking-[-0.01em] text-[#FFFFFF]">
              Ranuja Metal Industries
            </h2>

            <p className="mt-3 max-w-md text-[14.5px] sm:text-[15px] font-medium leading-[1.7] text-[#FFFFFF]/85">
              Ranuja Metal Industries is a stockist and supplier of ferrous and
              non-ferrous metals, offering a diverse range of industrial metal
              products including stainless steel, copper, brass, aluminium,
              pipes, fittings, sheets, plates, bars and other industrial raw
              materials.
            </p>
          </div>

          {/* COLUMN 2: Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="text-[15px] font-extrabold uppercase tracking-[0.12em] text-[#FFFFFF]">
              Quick Links
            </h3>
            <span
              className="mt-2.5 block h-[3px] w-10 bg-[#07509A]"
              aria-hidden="true"
            />
            <ul className="mt-5 space-y-3">
              {QUICK_LINKS.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="group inline-flex items-center gap-2 text-[14.5px] font-bold text-[#FFFFFF]/85 transition-colors duration-200 hover:text-[#FFFFFF]"
                  >
                    <ArrowRight
                      className="h-3.5 w-3.5 shrink-0 text-[#07509A] transition-transform duration-200 group-hover:translate-x-1 group-hover:text-[#FFFFFF]"
                      strokeWidth={2.75}
                      aria-hidden="true"
                    />
                    <span>{link.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* COLUMN 3: Our Products */}
          <div className="lg:col-span-3">
            <h3 className="text-[15px] font-extrabold uppercase tracking-[0.12em] text-[#FFFFFF]">
              Our Products
            </h3>
            <span
              className="mt-2.5 block h-[3px] w-10 bg-[#07509A]"
              aria-hidden="true"
            />
            <ul className="mt-5 space-y-3">
              {PRODUCT_LINKS.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.href}
                    className="group inline-flex items-center gap-2 text-[14.5px] font-bold text-[#FFFFFF]/85 transition-colors duration-200 hover:text-[#FFFFFF]"
                  >
                    <ArrowRight
                      className="h-3.5 w-3.5 shrink-0 text-[#07509A] transition-transform duration-200 group-hover:translate-x-1 group-hover:text-[#FFFFFF]"
                      strokeWidth={2.75}
                      aria-hidden="true"
                    />
                    <span>{link.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* COLUMN 4: Get In Touch */}
          <div className="lg:col-span-3">
            <h3 className="text-[15px] font-extrabold uppercase tracking-[0.12em] text-[#FFFFFF]">
              Get In Touch
            </h3>
            <span
              className="mt-2.5 block h-[3px] w-10 bg-[#07509A]"
              aria-hidden="true"
            />

            <div className="mt-5 space-y-4">
              {/* Phones */}
              <div className="flex items-start gap-3">
                <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded bg-[#07509A] text-[#FFFFFF]">
                  <Phone className="h-4 w-4" strokeWidth={2.25} aria-hidden="true" />
                </span>
                <div className="flex flex-col gap-1">
                  <a
                    href="tel:+919649253077"
                    className="text-[14.5px] font-bold text-[#FFFFFF] transition-colors duration-200 hover:text-[#F5F8FC] hover:underline underline-offset-4"
                  >
                    +91 9649253077
                  </a>
                  <a
                    href="tel:+919829597388"
                    className="text-[14.5px] font-bold text-[#FFFFFF] transition-colors duration-200 hover:text-[#F5F8FC] hover:underline underline-offset-4"
                  >
                    +91 9829597388
                  </a>
                </div>
              </div>

              {/* Email */}
              <div className="flex items-start gap-3">
                <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded bg-[#07509A] text-[#FFFFFF]">
                  <Mail className="h-4 w-4" strokeWidth={2.25} aria-hidden="true" />
                </span>
                <a
                  href="mailto:ranujametalsindustries@gmail.com"
                  className="break-all text-[14px] font-bold leading-[1.45] text-[#FFFFFF] transition-colors duration-200 hover:text-[#F5F8FC] hover:underline underline-offset-4"
                >
                  ranujametalsindustries@gmail.com
                </a>
              </div>

              {/* Address */}
              <div className="flex items-start gap-3">
                <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded bg-[#07509A] text-[#FFFFFF]">
                  <MapPin className="h-4 w-4" strokeWidth={2.25} aria-hidden="true" />
                </span>
                <p className="text-[13.5px] font-semibold leading-[1.55] text-[#FFFFFF]/85">
                  AS A Shop, Ground Floor, NH 8, IMT Chowk, Manesar, Behind
                  Haryana Hardware, District Gurugram, Haryana – 122052.
                </p>
              </div>
            </div>

            {/* WhatsApp & Quote CTA */}
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href="#quote"
                className="inline-flex items-center justify-center gap-2 rounded-md bg-[#07509A] px-5 py-2.5 text-[13.5px] font-bold uppercase tracking-[0.06em] text-[#FFFFFF] transition-colors duration-200 hover:bg-[#FFFFFF] hover:text-[#123B68]"
              >
                <span>Get A Quote</span>
                <ArrowRight className="h-4 w-4" strokeWidth={2.5} aria-hidden="true" />
              </a>
              <a
                href="https://wa.me/919649253077"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp Ranuja Metal Industries"
                className="inline-flex h-10 w-10 items-center justify-center rounded-md bg-[#25D366] text-[#FFFFFF] transition-transform duration-200 hover:-translate-y-0.5"
              >
                <WhatsAppIcon className="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Footer Bottom Bar */}
      <div className="border-t border-[#FFFFFF]/15 bg-[#123B68]">
        <div className="mx-auto flex max-w-7xl flex-col sm:flex-row items-center justify-between gap-3 px-4 sm:px-6 lg:px-8 py-5 text-center sm:text-left">
          <p className="text-[13.5px] font-semibold text-[#FFFFFF]/85">
            © 2026 Ranuja Metal Industries. All Rights Reserved.
          </p>
          <p className="text-[13.5px] font-semibold text-[#FFFFFF]/85">
            Designed &amp; Developed by Sunmarg India
          </p>
        </div>
      </div>
    </footer>
  )
}
