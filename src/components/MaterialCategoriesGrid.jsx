import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { getProductSeoSlug } from '../data/products'
import { getProductMaterialImage } from '../data/productMaterialImages'
import imgStainless from '../assets/images/materials/stainless-steel.jpg'
import imgCopper from '../assets/images/materials/copper.jpg'
import imgBrass from '../assets/images/materials/brass.jpg'
import imgAluminium from '../assets/images/materials/aluminium.jpg'
import imgTitanium from '../assets/images/materials/titanium.jpg'
import imgInconel from '../assets/images/materials/inconel.jpg'
import imgMonel from '../assets/images/materials/monel.jpg'
import imgCarbonSteel from '../assets/images/materials/carbon-steel.jpg'
import imgNickel from '../assets/images/materials/nickel.jpg'
import imgAlloySteel from '../assets/images/materials/alloy-steel.jpg'
import imgMildSteel from '../assets/images/materials/mild-steel.jpg'

export const MATERIALS_LIST = [
  {
    id: '01',
    name: 'Stainless Steel',
    slug: 'stainless-steel',
    description:
      'Corrosion-resistant ferrous alloy supplied in grades SS 202, SS 304 and SS 410 for diverse industrial applications.',
    image: imgStainless,
    imageAlt: 'Stainless steel sheets, coils and round bars',
  },
  {
    id: '02',
    name: 'Copper',
    slug: 'copper',
    description:
      'High-conductivity non-ferrous copper sheets, rods and bars suited for electrical, thermal and industrial use.',
    image: imgCopper,
    imageAlt: 'Polished copper sheets and solid copper round rods',
  },
  {
    id: '03',
    name: 'Brass',
    slug: 'brass',
    description:
      'Durable golden copper-zinc alloy stocked in rods, bars and sheets for precision machining and fittings.',
    image: imgBrass,
    imageAlt: 'Brass round bars and industrial metal stock',
  },
  {
    id: '04',
    name: 'Aluminium',
    slug: 'aluminium',
    description:
      'Lightweight silver non-ferrous aluminium sheets, plates and bars for fabrication, structural and commercial use.',
    image: imgAluminium,
    imageAlt: 'Brushed aluminium sheets, thick plates and bars',
  },
  {
    id: '05',
    name: 'Titanium',
    slug: 'titanium',
    description:
      'High-strength, low-weight corrosion-resistant metal for demanding engineering and chemical environments.',
    image: imgTitanium,
    imageAlt: 'High-grade titanium metallic sheets and coils',
  },
  {
    id: '06',
    name: 'Inconel',
    slug: 'inconel',
    description:
      'Nickel-chromium superalloy engineered for extreme temperature and high-pressure industrial applications.',
    image: imgInconel,
    imageAlt: 'Inconel nickel alloy pipes and industrial tubing',
  },
  {
    id: '07',
    name: 'Monel',
    slug: 'monel',
    description:
      'Nickel-copper alloy offering strong resistance to marine, chemical and corrosive operating conditions.',
    image: imgMonel,
    imageAlt: 'Monel nickel-copper alloy pipes and fittings',
  },
  {
    id: '08',
    name: 'Carbon Steel',
    slug: 'carbon-steel',
    description:
      'High-strength structural carbon steel stocked in pipes, plates, sheets and bars for heavy engineering.',
    image: imgCarbonSteel,
    imageAlt: 'Industrial carbon steel square tubes and structural stock',
  },
  {
    id: '09',
    name: 'Nickel',
    slug: 'nickel',
    description:
      'Pure nickel and nickel-based industrial materials suited for specialized chemical and high-temperature processes.',
    image: imgNickel,
    imageAlt: 'Nickel metal sheets, discs and industrial rings',
  },
  {
    id: '10',
    name: 'Alloy Steel',
    slug: 'alloy-steel',
    description:
      'Enhanced mechanical-property alloy steel bars and components for heavy-duty industrial and engineering use.',
    image: imgAlloySteel,
    imageAlt: 'Alloy steel round bars and hexagonal bars',
  },
  {
    id: '11',
    name: 'Mild Steel',
    slug: 'mild-steel',
    description:
      'Versatile, weldable mild steel bars, plates and fasteners for construction, fabrication and general engineering.',
    image: imgMildSteel,
    imageAlt: 'Mild steel bars, fasteners and industrial raw materials',
  },
]

const MATERIAL_LOCATION_SUFFIX_RE = /-manufacturer-in-(haryana|gurugram|manesar)$/

const MATERIAL_LOCATION_SUFFIXES = [
  '-manufacturer-in-haryana',
  '-manufacturer-in-gurugram',
  '-manufacturer-in-manesar',
]

export const getMaterialSeoSlug = (slug) => {
  if (!slug) return ''
  const normalized = slug.replace(MATERIAL_LOCATION_SUFFIX_RE, '')
  const index = MATERIALS_LIST.findIndex((m) => m.slug === normalized)
  if (index === -1) return slug
  return `${normalized}${MATERIAL_LOCATION_SUFFIXES[index % MATERIAL_LOCATION_SUFFIXES.length]}`
}

export const getMaterialBySlug = (slug) => {
  if (!slug) return undefined
  const normalized = slug.replace(MATERIAL_LOCATION_SUFFIX_RE, '')
  return MATERIALS_LIST.find((m) => m.slug === normalized)
}

export default function MaterialCategoriesGrid({
  id = 'material-collection',
  eyebrow = 'MATERIAL CATALOGUE',
  heading = 'EXPLORE OUR MATERIALS',
  subtitle = 'We supply a wide range of ferrous and non-ferrous metal materials for various industrial applications.',
  fromProduct = null,
}) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      className="w-full bg-[#F5F8FC] py-16 sm:py-20 lg:py-24 border-b border-[#123B68]/10"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl pb-10 border-b border-[#123B68]/12">
          <div className="inline-flex items-center gap-3">
            <span className="h-[3px] w-8 bg-[#07509A]" aria-hidden="true" />
            <span className="text-[12.5px] font-bold uppercase tracking-[0.18em] text-[#07509A]">
              {eyebrow}
            </span>
          </div>
          <h2
            id={`${id}-heading`}
            className="mt-3 text-[30px] sm:text-[38px] lg:text-[44px] font-extrabold uppercase leading-[1.1] tracking-[-0.02em] text-[#123B68]"
          >
            {heading}
          </h2>
          <p className="mt-3 text-[15.5px] sm:text-[16.5px] font-medium leading-[1.65] text-[#123B68]/80">
            {subtitle}
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7 items-stretch">
          {MATERIALS_LIST.map((material) => {
            const targetPath = fromProduct
              ? `/products/${getProductSeoSlug(fromProduct.slug)}/${getMaterialSeoSlug(material.slug)}`
              : `/materials/${getMaterialSeoSlug(material.slug)}`
            const cardImage = fromProduct
              ? getProductMaterialImage(fromProduct.slug, material.slug, material.image)
              : material.image
            const cardTitle = fromProduct
              ? `${material.name} ${fromProduct.name}`
              : material.name

            return (
              <Link
                key={material.id}
                to={targetPath}
                className="group flex h-full flex-col overflow-hidden rounded-xl border border-[#123B68] bg-[#123B68] shadow-[0_6px_20px_rgba(18,59,104,0.12)] transition-all duration-300 hover:-translate-y-1 hover:border-[#07509A] hover:bg-[#07509A] hover:shadow-[0_14px_30px_rgba(7,80,154,0.25)]"
                aria-label={`Explore ${cardTitle}`}
              >
                <div className="relative h-56 w-full overflow-hidden bg-[#FFFFFF]">
                  <img
                    src={cardImage}
                    alt={material.imageAlt}
                    loading="lazy"
                    className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <span className="absolute top-3 left-3 rounded bg-[#07509A] px-2.5 py-1 text-[11px] font-extrabold tracking-[0.12em] text-[#FFFFFF]">
                    {material.id}
                  </span>
                </div>

                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <h3 className="text-[21px] font-extrabold leading-[1.25] text-[#FFFFFF]">
                      {cardTitle}
                    </h3>
                    <p className="mt-2.5 text-[14px] font-medium leading-[1.6] text-[#FFFFFF]/85">
                      {material.description}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-[#FFFFFF]/15">
                    <span className="inline-flex items-center gap-2 text-[13px] font-bold uppercase tracking-[0.08em] text-[#FFFFFF] group-hover:underline underline-offset-4">
                      <span>Explore Products</span>
                      <ArrowRight
                        className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                        strokeWidth={2.5}
                        aria-hidden="true"
                      />
                    </span>
                  </div>
                </div>
              </Link>
            )
          })}
        </div>
      </div>
    </section>
  )
}

