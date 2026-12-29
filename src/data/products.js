import imgRodBar from '../assets/products/prod-rod-bar.jpg'
import imgSheetPlate from '../assets/products/prod-sheet-plate.jpg'
import imgPipe from '../assets/products/prod-pipe.jpg'
import imgCircles from '../assets/products/prod-circles.jpg'
import imgRings from '../assets/products/prod-rings.jpg'
import imgFasteners from '../assets/products/prod-fasteners.jpg'
import imgButtweldFittings from '../assets/products/prod-buttweld-fittings.jpg'
import imgFlanges from '../assets/products/prod-flanges.jpg'
import imgWireFiller from '../assets/products/prod-wire-filler.jpg'

export const PRODUCTS = [
  {
    id: '01',
    name: 'Rod & Bar',
    slug: 'rod-bar',
    shortDescription:
      'Precision stainless steel round bars, hex bars and metal rods for machining, fabrication and structural applications.',
    intro:
      'Ranuja Metal Industries supplies solid round bars, hexagonal bars and metal rods in stainless steel (SS 202, SS 304, SS 410), copper, brass and aluminium for diverse industrial requirements.',
    confirmedItems: ['Round Bars', 'Hex Bars', 'Metal Rods'],
    image: imgRodBar,
    imageAlt: 'Stainless steel round bars and metal rods',
    related: ['sheet-plate', 'fasteners', 'wire-filler-wires'],
  },
  {
    id: '02',
    name: 'Sheet & Plate',
    slug: 'sheet-plate',
    shortDescription:
      'Flat-rolled stainless steel sheets and heavy-duty metal plates for industrial fabrication, cladding and engineering.',
    intro:
      'High-grade metal sheets and plates available across ferrous and non-ferrous grades including stainless steel, copper, brass and aluminium.',
    confirmedItems: ['Metal Sheets', 'Metal Plates', 'SS 202 / 304 / 410'],
    image: imgSheetPlate,
    imageAlt: 'Stainless steel sheets and metal plates',
    related: ['rod-bar', 'circles', 'rings'],
  },
  {
    id: '03',
    name: 'Pipe',
    slug: 'pipe',
    shortDescription:
      'Industrial seamless and welded stainless steel pipes engineered for fluid handling, structural and process piping.',
    intro:
      'Durable industrial pipes supplied in stainless steel and non-ferrous grades for oil & gas, chemical, construction and engineering applications.',
    confirmedItems: ['Seamless Pipes', 'Welded Pipes', 'Industrial Tubing'],
    image: imgPipe,
    imageAlt: 'Industrial stainless steel seamless and welded pipes',
    related: ['buttweld-fittings', 'flanges', 'rod-bar'],
  },
  {
    id: '04',
    name: 'Circles',
    slug: 'circles',
    shortDescription:
      'Precision-cut stainless steel metal circles and round discs for industrial manufacturing and fabrication.',
    intro:
      'Uniformly cut metal circles and circular discs in stainless steel, aluminium, copper and brass.',
    confirmedItems: ['SS Circles', 'Round Metal Discs'],
    image: imgCircles,
    imageAlt: 'Stainless steel metal circles and round discs',
    related: ['rings', 'sheet-plate', 'rod-bar'],
  },
  {
    id: '05',
    name: 'Rings',
    slug: 'rings',
    shortDescription:
      'Industrial forged metal rings for mechanical assemblies, flanges and heavy engineering requirements.',
    intro:
      'Precision-forged industrial metal rings supplied in ferrous and non-ferrous grades for diverse engineering applications.',
    confirmedItems: ['Forged Rings', 'Industrial Metal Rings'],
    image: imgRings,
    imageAlt: 'Industrial forged metal rings',
    related: ['circles', 'flanges', 'sheet-plate'],
  },
  {
    id: '06',
    name: 'Fasteners',
    slug: 'fasteners',
    shortDescription:
      'High-strength industrial nuts, bolts, screws, studs and washers for secure mechanical assembly.',
    intro:
      'Complete range of stainless steel and non-ferrous nuts, bolts, washers and industrial fasteners.',
    confirmedItems: ['Nuts & Bolts', 'Studs & Washers', 'Industrial Fasteners'],
    image: imgFasteners,
    imageAlt: 'Nuts, bolts, screws and industrial fasteners',
    related: ['rod-bar', 'flanges', 'buttweld-fittings'],
  },
  {
    id: '07',
    name: 'Buttweld Fittings',
    slug: 'buttweld-fittings',
    shortDescription:
      'SS 304 & SS 316 reducers, TC clamps, elbows, tees, stub ends and caps for industrial piping networks.',
    intro:
      'Industrial SS 304 and SS 316 butt-weld pipe fittings including reducers, TC clamps, elbows, tees and end caps for seamless pipeline connections.',
    confirmedItems: ['SS 304 / SS 316 Reducers', 'TC Clamps', 'Elbows & Tees'],
    image: imgButtweldFittings,
    imageAlt: 'Elbows, tees, reducers and butt-weld fittings',
    related: ['pipe', 'flanges', 'fasteners'],
  },
  {
    id: '08',
    name: 'Flanges',
    slug: 'flanges',
    shortDescription:
      'Industrial stainless steel weld-neck, slip-on and blind pipe flanges for high-pressure piping.',
    intro:
      'Precision-machined industrial pipe flanges in stainless steel and alloy grades for secure pipe connections.',
    confirmedItems: ['Weld-Neck Flanges', 'Industrial Pipe Flanges'],
    image: imgFlanges,
    imageAlt: 'Industrial stainless steel pipe flanges',
    related: ['pipe', 'buttweld-fittings', 'fasteners'],
  },
  {
    id: '09',
    name: 'Wire & Filler Wires',
    slug: 'wire-filler-wires',
    shortDescription:
      'Clean, consistent stainless steel welding wires and filler wires for industrial fabrication and joining.',
    intro:
      'High-purity welding wires and filler wires stocked in stainless steel and non-ferrous grades.',
    confirmedItems: ['Welding Wires', 'Filler Wires'],
    image: imgWireFiller,
    imageAlt: 'Stainless steel welding wires and filler wires',
    related: ['rod-bar', 'sheet-plate', 'pipe'],
  },
]

const LOCATION_SUFFIX_RE = /-manufacturer-in-(haryana|gurugram|manesar)$/

const LOCATION_SUFFIXES = [
  '-manufacturer-in-haryana',
  '-manufacturer-in-gurugram',
  '-manufacturer-in-manesar',
]

export const getProductSeoSlug = (slug) => {
  if (!slug) return ''
  const normalized = slug.replace(LOCATION_SUFFIX_RE, '')
  const index = PRODUCTS.findIndex((p) => p.slug === normalized)
  if (index === -1) return slug
  return `${normalized}${LOCATION_SUFFIXES[index % LOCATION_SUFFIXES.length]}`
}

export const getProductBySlug = (slug) => {
  if (!slug) return undefined
  const normalized = slug.replace(LOCATION_SUFFIX_RE, '')
  return PRODUCTS.find((p) => p.slug === normalized)
}

export const getRelatedProducts = (product) =>
  (product.related || [])
    .map((slug) => PRODUCTS.find((p) => p.slug === slug))
    .filter(Boolean)
