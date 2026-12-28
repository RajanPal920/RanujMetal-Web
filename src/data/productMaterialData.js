import { getProductBySlug, getProductSeoSlug, PRODUCTS } from './products'
import { getMaterialBySlug, getMaterialSeoSlug } from '../components/MaterialCategoriesGrid'

// ─────────────────────────────────────────────────────────────
// PRODUCT META
// ─────────────────────────────────────────────────────────────

const PRODUCT_META = {
  'rod-bar': {
    forms: 'Round Bars, Hex Bars, Square Bars & Metal Rods',
    applications: [
      'Machined Shafts & Pins',
      'Fastener & Valve Manufacturing',
      'Automotive & Engineering Components',
      'Structural & Fabrication Assemblies',
    ],
    specs: [
      { label: 'Product Form', value: 'Round Bar, Hex Bar, Rod' },
      { label: 'Dimensions / Size Range', value: 'Available upon enquiry' },
      { label: 'Surface Finish', value: 'Bright, Black / Hot Rolled (upon enquiry)' },
      { label: 'Standards / Certifications', value: 'Confirmed upon enquiry' },
    ],
  },
  'sheet-plate': {
    forms: 'Cold-Rolled Sheets, Hot-Rolled Plates & Cut-to-Size Panels',
    applications: [
      'Industrial Equipment & Enclosures',
      'Chemical & Process Vessels',
      'Architectural & Structural Cladding',
      'General Metal Fabrication',
    ],
    specs: [
      { label: 'Product Form', value: 'Sheet & Plate' },
      { label: 'Thickness & Width', value: 'Available upon enquiry' },
      { label: 'Surface Finish', value: '2B, Matte, Brushed (upon enquiry)' },
      { label: 'Standards / Certifications', value: 'Confirmed upon enquiry' },
    ],
  },
  pipe: {
    forms: 'Seamless Pipes, Welded Pipes & Industrial Tubing',
    applications: [
      'Oil & Gas Pipelines',
      'Chemical & Petrochemical Processing',
      'Power & Heat Exchanger Systems',
      'Industrial Fluid & Structural Piping',
    ],
    specs: [
      { label: 'Product Form', value: 'Seamless & Welded Pipe' },
      { label: 'Outer Diameter & Schedule', value: 'Available upon enquiry' },
      { label: 'End Finish', value: 'Plain End, Beveled End (upon enquiry)' },
      { label: 'Standards / Certifications', value: 'Confirmed upon enquiry' },
    ],
  },
  circles: {
    forms: 'Precision-Cut Metal Circles & Round Discs',
    applications: [
      'Cookware & Utensil Manufacturing',
      'Industrial Flanges & Covers',
      'Automotive & Electrical Stampings',
      'Custom Fabrication Blanks',
    ],
    specs: [
      { label: 'Product Form', value: 'Circular Metal Discs / Circles' },
      { label: 'Diameter & Thickness', value: 'Available upon enquiry' },
      { label: 'Edge Condition', value: 'Sheared / Blanking (upon enquiry)' },
      { label: 'Standards / Certifications', value: 'Confirmed upon enquiry' },
    ],
  },
  rings: {
    forms: 'Forged Metal Rings, Machined Rings & Hollow Rings',
    applications: [
      'Flange & Gasket Assemblies',
      'Heavy Machinery & Bearing Housings',
      'Power & Process Equipment',
      'Custom Industrial Rings',
    ],
    specs: [
      { label: 'Product Form', value: 'Forged & Machined Rings' },
      { label: 'ID / OD & Thickness', value: 'Available upon enquiry' },
      { label: 'Supply Condition', value: 'As-Forged / Machined (upon enquiry)' },
      { label: 'Standards / Certifications', value: 'Confirmed upon enquiry' },
    ],
  },
  fasteners: {
    forms: 'Hex Bolts, Nuts, Studs, Screws & Washers',
    applications: [
      'Structural Steel Connections',
      'Industrial Machinery Assembly',
      'Piping & Flange Bolting',
      'Marine & Chemical Installations',
    ],
    specs: [
      { label: 'Product Form', value: 'Nuts, Bolts, Studs & Washers' },
      { label: 'Thread & Size Range', value: 'Available upon enquiry' },
      { label: 'Head / Drive Type', value: 'Hex, Socket, Stud (upon enquiry)' },
      { label: 'Standards / Certifications', value: 'Confirmed upon enquiry' },
    ],
  },
  'buttweld-fittings': {
    forms: 'Elbows, Tees, Reducers, Stub Ends & Pipe Caps',
    applications: [
      'Process & Pipeline Directional Changes',
      'Oil, Gas & Petrochemical Piping',
      'Chemical & Pharmaceutical Plants',
      'High-Integrity Industrial Piping',
    ],
    specs: [
      { label: 'Product Form', value: 'Elbows, Tees, Reducers, Caps' },
      { label: 'Nominal Pipe Size & Wall', value: 'Available upon enquiry' },
      { label: 'Connection Type', value: 'Butt-Weld' },
      { label: 'Standards / Certifications', value: 'Confirmed upon enquiry' },
    ],
  },
  flanges: {
    forms: 'Weld-Neck, Slip-On, Blind, Socket-Weld & Threaded Flanges',
    applications: [
      'Industrial Pipeline Connections',
      'Valve & Pump Installations',
      'Pressure Vessels & Boilers',
      'Oil, Gas & Chemical Piping',
    ],
    specs: [
      { label: 'Product Form', value: 'Industrial Pipe Flanges' },
      { label: 'Size & Pressure Class', value: 'Available upon enquiry' },
      { label: 'Facing Type', value: 'RF, FF, RTJ (upon enquiry)' },
      { label: 'Standards / Certifications', value: 'Confirmed upon enquiry' },
    ],
  },
  'wire-filler-wires': {
    forms: 'Spools, Coils & Cut-Length Welding Filler Wires',
    applications: [
      'TIG / MIG Industrial Welding',
      'Metal Fabrication & Repair',
      'Process Equipment Joining',
      'General Engineering & Manufacturing',
    ],
    specs: [
      { label: 'Product Form', value: 'Welding Wire & Filler Wire' },
      { label: 'Wire Diameter & Packaging', value: 'Available upon enquiry' },
      { label: 'Supply Form', value: 'Spools, Coils, Cut Lengths' },
      { label: 'Standards / Certifications', value: 'Confirmed upon enquiry' },
    ],
  },
}

// ─────────────────────────────────────────────────────────────
// MATERIAL GRADES
// ─────────────────────────────────────────────────────────────

const MATERIAL_GRADES = {
  'stainless-steel': [
    {
      slug: '202',
      name: 'SS 202',
      shortDesc: 'Chromium-nickel-manganese austenitic stainless steel grade.',
      characteristics: ['Good formability and toughness', 'Cost-effective austenitic grade', 'Suitable for general fabrication'],
    },
    {
      slug: '304',
      name: 'SS 304',
      shortDesc: 'Versatile 18-8 austenitic stainless steel for industrial use.',
      characteristics: ['Strong corrosion and oxidation resistance', 'Excellent weldability and formability', 'Widely used across industrial sectors'],
    },
    {
      slug: '304l',
      name: 'SS 304L',
      shortDesc: 'Low-carbon 304 stainless steel for heavy-gauge welding.',
      characteristics: ['Reduced carbide precipitation during welding', 'High intergranular corrosion resistance', 'Ideal for piping and vessels'],
    },
    {
      slug: '316',
      name: 'SS 316',
      shortDesc: 'Molybdenum-bearing stainless steel for marine and chemical use.',
      characteristics: ['Superior pitting and crevice corrosion resistance', 'Resistant to chlorides and acids', 'High-strength austenitic grade'],
    },
    {
      slug: '316l',
      name: 'SS 316L',
      shortDesc: 'Extra-low-carbon 316 grade for critical welded assemblies.',
      characteristics: ['Maximum weldability in corrosive media', 'Chemical and pharmaceutical grade', 'Clean surface finish'],
    },
    {
      slug: '410',
      name: 'SS 410',
      shortDesc: 'Martensitic stainless steel offering strength and wear resistance.',
      characteristics: ['Good mechanical strength and hardness', 'Moderate corrosion resistance', 'Ideal for fasteners, shafts and valves'],
    },
  ],
  copper: [
    {
      slug: 'c11000',
      name: 'ETP Copper (C11000)',
      shortDesc: 'Electrolytic Tough Pitch copper for electrical and busbar use.',
      characteristics: ['High electrical conductivity', 'Excellent thermal transfer', 'Good hot and cold workability'],
    },
    {
      slug: 'c12200',
      name: 'DHP Copper (C12200)',
      shortDesc: 'Phosphorus-deoxidized copper for piping, tubes and fittings.',
      characteristics: ['Ideal for brazing and welding', 'Resistant to hydrogen embrittlement', 'Used in heat exchangers and plumbing'],
    },
    {
      slug: 'c10100',
      name: 'OFE Copper (C10100)',
      shortDesc: 'Oxygen-free electronic copper for high-purity applications.',
      characteristics: ['99.99% minimum copper purity', 'Superior vacuum and electrical performance', 'High ductility'],
    },
  ],
  brass: [
    {
      slug: 'c36000',
      name: 'Free-Cutting Brass (C36000)',
      shortDesc: 'High-machinability brass for precision turned parts and fittings.',
      characteristics: ['Benchmark 100% machinability rating', 'Clean thread and surface finish', 'Ideal for fasteners and valves'],
    },
    {
      slug: 'c26000',
      name: 'Cartridge Brass (C26000)',
      shortDesc: '70/30 brass offering maximum ductility for cold forming.',
      characteristics: ['Excellent deep-drawing and stamping', 'Attractive golden finish', 'Good corrosion resistance'],
    },
    {
      slug: 'c28000',
      name: 'Muntz Metal (C28000)',
      shortDesc: '60/40 alpha-beta brass for marine and architectural hardware.',
      characteristics: ['High strength and hot-working capability', 'Resistant to marine environments', 'Used in plates and rings'],
    },
  ],
  aluminium: [
    {
      slug: '6061',
      name: 'Aluminium 6061',
      shortDesc: 'Structural heat-treatable aluminium alloy for engineering.',
      characteristics: ['High strength-to-weight ratio', 'Good weldability and machinability', 'Used in bars, plates and flanges'],
    },
    {
      slug: '6063',
      name: 'Aluminium 6063',
      shortDesc: 'Architectural aluminium alloy with smooth extrusion finish.',
      characteristics: ['Excellent surface finish for anodizing', 'Good corrosion resistance', 'Used in pipes, tubes and sections'],
    },
    {
      slug: '5052',
      name: 'Aluminium 5052',
      shortDesc: 'Marine-grade non-heat-treatable sheet and plate alloy.',
      characteristics: ['Strong saltwater corrosion resistance', 'High fatigue strength', 'Ideal for sheets, plates and circles'],
    },
  ],
  titanium: [
    {
      slug: 'grade-2',
      name: 'Titanium Grade 2',
      shortDesc: 'Commercially pure titanium balancing strength and formability.',
      characteristics: ['Outstanding corrosion resistance', 'Lightweight and weldable', 'Used in chemical and marine piping'],
    },
    {
      slug: 'grade-5',
      name: 'Titanium Grade 5 (Ti-6Al-4V)',
      shortDesc: 'High-strength alpha-beta titanium alloy for aerospace and engineering.',
      characteristics: ['High tensile strength at low weight', 'Heat-treatable alloy', 'Ideal for fasteners, rings and bars'],
    },
  ],
  inconel: [
    {
      slug: '600',
      name: 'Inconel 600',
      shortDesc: 'Nickel-chromium alloy for high-temperature oxidation resistance.',
      characteristics: ['Resistant to chloride-ion stress corrosion', 'Stable up to elevated temperatures', 'Used in furnace and chemical parts'],
    },
    {
      slug: '625',
      name: 'Inconel 625',
      shortDesc: 'High-strength nickel-chromium-molybdenum superalloy.',
      characteristics: ['Exceptional fatigue and thermal-fatigue strength', 'Severe corrosive media resistance', 'Used in pipes, flanges and fasteners'],
    },
    {
      slug: '718',
      name: 'Inconel 718',
      shortDesc: 'Precipitation-hardened nickel superalloy for extreme loads.',
      characteristics: ['High yield and creep-rupture strength', 'Good weldability', 'Used in aerospace and oil & gas'],
    },
  ],
  monel: [
    {
      slug: '400',
      name: 'Monel 400',
      shortDesc: 'Nickel-copper alloy built for marine and acid environments.',
      characteristics: ['Resistant to seawater and hydrofluoric acid', 'High toughness across temperatures', 'Used in valves, pipes and fittings'],
    },
    {
      slug: 'k500',
      name: 'Monel K500',
      shortDesc: 'Age-hardened Monel alloy with increased strength and hardness.',
      characteristics: ['Double the yield strength of Monel 400', 'Non-magnetic and corrosion resistant', 'Ideal for pump shafts and fasteners'],
    },
  ],
  'carbon-steel': [
    {
      slug: 'a105',
      name: 'ASTM A105',
      shortDesc: 'Forged carbon steel for flanges, fittings and valves.',
      characteristics: ['Standard forging grade for piping', 'Good weldability and toughness', 'Used in ambient and high-temp service'],
    },
    {
      slug: 'a106-b',
      name: 'ASTM A106 Grade B',
      shortDesc: 'Seamless carbon steel pipe for high-temperature service.',
      characteristics: ['Suitable for bending and flanging', 'High pressure-handling capability', 'Widely used in oil & gas and power'],
    },
    {
      slug: 'is-2062',
      name: 'IS 2062',
      shortDesc: 'Hot-rolled structural carbon steel plates and bars.',
      characteristics: ['Reliable structural strength', 'Easy fabrication and welding', 'Used in construction and engineering'],
    },
  ],
  nickel: [
    {
      slug: '200',
      name: 'Nickel 200',
      shortDesc: 'Commercially pure wrought nickel (99.6%).',
      characteristics: ['High resistance to caustic alkalis', 'Good electrical and thermal conductivity', 'Used in chemical processing'],
    },
    {
      slug: '201',
      name: 'Nickel 201',
      shortDesc: 'Low-carbon pure nickel for elevated temperature service.',
      characteristics: ['Prevents graphitization above 315°C', 'Excellent alkali resistance', 'Used in plates, bars and wire'],
    },
  ],
  'alloy-steel': [
    {
      slug: '4140',
      name: 'AISI 4140',
      shortDesc: 'Chromium-molybdenum alloy steel for high-strength shafts and bars.',
      characteristics: ['High fatigue and impact resistance', 'Good hardenability', 'Ideal for round bars and fasteners'],
    },
    {
      slug: '4340',
      name: 'AISI 4340',
      shortDesc: 'Nickel-chromium-molybdenum ultra-high-strength alloy steel.',
      characteristics: ['Superior toughness in heavy sections', 'High shock and wear resistance', 'Used in heavy engineering'],
    },
    {
      slug: 'f11-f22',
      name: 'ASTM A182 F11 / F22',
      shortDesc: 'Chrome-moly alloy steel for high-temperature flanges and fittings.',
      characteristics: ['Creep and oxidation resistance', 'Power and refinery piping grade', 'Used in flanges and fittings'],
    },
  ],
  'mild-steel': [
    {
      slug: 'e250',
      name: 'IS 2062 E250',
      shortDesc: 'Standard structural mild steel for fabrication and construction.',
      characteristics: ['Easy to weld, cut and bend', 'Economical structural grade', 'Used in plates, bars and rings'],
    },
    {
      slug: 'ms-bright',
      name: 'MS Bright / EN1A',
      shortDesc: 'Cold-drawn mild steel bars for precision machining.',
      characteristics: ['Smooth bright surface finish', 'Tight dimensional accuracy', 'Ideal for fasteners and shafts'],
    },
  ],
}

// ─────────────────────────────────────────────────────────────
// PRODUCT → GRADE MAPPING
// Each product only exposes grades that are technically suitable
// for that product form. Grade objects are referenced from
// MATERIAL_GRADES so there is no duplication.
// ─────────────────────────────────────────────────────────────

const PRODUCT_GRADES = {
  'rod-bar': {
    'stainless-steel': ['202', '304', '304l', '316', '316l', '410'],
    copper: ['c11000', 'c12200'],
    brass: ['c36000', 'c26000'],
    aluminium: ['6061', '6063'],
    titanium: ['grade-2', 'grade-5'],
    inconel: ['600', '625', '718'],
    monel: ['400', 'k500'],
    'carbon-steel': ['a105', 'a106-b', 'is-2062'],
    nickel: ['200', '201'],
    'alloy-steel': ['4140', '4340', 'f11-f22'],
    'mild-steel': ['e250', 'ms-bright'],
  },
  'sheet-plate': {
    'stainless-steel': ['202', '304', '304l', '316', '316l', '410'],
    copper: ['c11000', 'c12200'],
    brass: ['c26000', 'c28000'],
    aluminium: ['6061', '5052'],
    titanium: ['grade-2', 'grade-5'],
    inconel: ['600', '625', '718'],
    monel: ['400', 'k500'],
    'carbon-steel': ['is-2062', 'a105'],
    nickel: ['200', '201'],
    'alloy-steel': ['4140', '4340'],
    'mild-steel': ['e250'],
  },
  pipe: {
    'stainless-steel': ['304', '304l', '316', '316l'],
    copper: ['c12200'],
    brass: ['c28000'],
    aluminium: ['6063', '6061'],
    titanium: ['grade-2', 'grade-5'],
    inconel: ['600', '625', '718'],
    monel: ['400', 'k500'],
    'carbon-steel': ['a106-b', 'a105'],
    nickel: ['200', '201'],
    'alloy-steel': ['f11-f22'],
    'mild-steel': ['e250'],
  },
  circles: {
    'stainless-steel': ['202', '304', '304l', '316', '410'],
    copper: ['c11000', 'c12200'],
    brass: ['c26000', 'c28000'],
    aluminium: ['5052', '6061'],
    titanium: ['grade-2', 'grade-5'],
    inconel: ['600', '625'],
    monel: ['400'],
    'carbon-steel': ['is-2062'],
    nickel: ['200', '201'],
    'alloy-steel': ['4140'],
    'mild-steel': ['e250', 'ms-bright'],
  },
  rings: {
    'stainless-steel': ['304', '304l', '316', '316l', '410'],
    copper: ['c11000', 'c12200'],
    brass: ['c36000', 'c28000'],
    aluminium: ['6061', '6063'],
    titanium: ['grade-5', 'grade-2'],
    inconel: ['600', '625', '718'],
    monel: ['400', 'k500'],
    'carbon-steel': ['a105', 'is-2062'],
    nickel: ['200', '201'],
    'alloy-steel': ['4140', '4340', 'f11-f22'],
    'mild-steel': ['e250', 'ms-bright'],
  },
  fasteners: {
    'stainless-steel': ['202', '304', '304l', '316', '316l', '410'],
    copper: ['c11000', 'c12200'],
    brass: ['c36000', 'c26000'],
    aluminium: ['6061', '6063'],
    titanium: ['grade-5', 'grade-2'],
    inconel: ['600', '625', '718'],
    monel: ['400', 'k500'],
    'carbon-steel': ['a105', 'a106-b'],
    nickel: ['200', '201'],
    'alloy-steel': ['4140', '4340', 'f11-f22'],
    'mild-steel': ['e250', 'ms-bright'],
  },
  'buttweld-fittings': {
    'stainless-steel': ['304', '304l', '316', '316l'],
    copper: ['c12200'],
    brass: ['c28000'],
    aluminium: ['6063', '6061'],
    titanium: ['grade-2', 'grade-5'],
    inconel: ['600', '625', '718'],
    monel: ['400'],
    'carbon-steel': ['a105', 'a106-b'],
    nickel: ['200', '201'],
    'alloy-steel': ['f11-f22'],
    'mild-steel': ['e250'],
  },
  flanges: {
    'stainless-steel': ['304', '304l', '316', '316l', '410'],
    copper: ['c11000', 'c12200'],
    brass: ['c28000'],
    aluminium: ['6061'],
    titanium: ['grade-2', 'grade-5'],
    inconel: ['600', '625', '718'],
    monel: ['400', 'k500'],
    'carbon-steel': ['a105', 'a106-b'],
    nickel: ['200', '201'],
    'alloy-steel': ['4140', '4340', 'f11-f22'],
    'mild-steel': ['e250'],
  },
  'wire-filler-wires': {
    'stainless-steel': ['304', '304l', '316', '316l', '202'],
    copper: ['c12200'],
    brass: ['c26000'],
    aluminium: ['6061', '6063', '5052'],
    titanium: ['grade-2', 'grade-5'],
    inconel: ['600', '625', '718'],
    monel: ['400'],
    'carbon-steel': ['a106-b', 'a105'],
    nickel: ['200', '201'],
    'alloy-steel': ['4140', 'f11-f22'],
    'mild-steel': ['e250'],
  },
}

// ─────────────────────────────────────────────────────────────
// HELPERS
// ─────────────────────────────────────────────────────────────

function getGradesForProduct(productSlug, materialSlug) {
  const allowedSlugs = PRODUCT_GRADES[productSlug]?.[materialSlug]
  const allGrades = MATERIAL_GRADES[materialSlug] || []
  if (!allowedSlugs) return allGrades
  return allGrades.filter((g) => allowedSlugs.includes(g.slug))
}

// ─────────────────────────────────────────────────────────────
// PUBLIC API
// ─────────────────────────────────────────────────────────────

export function getProductMaterialDetails(productSlug, materialSlug) {
  const product = getProductBySlug(productSlug)
  const material = getMaterialBySlug(materialSlug)
  if (!product || !material) return null

  const meta = PRODUCT_META[product.slug] || PRODUCT_META['rod-bar']
  const grades = getGradesForProduct(product.slug, material.slug)

  return {
    product,
    material,
    title: `${material.name} ${product.name}`,
    overview: `${material.name} ${product.name} from Ranuja Metal Industries combines the material properties of ${material.name} with precision ${meta.forms.toLowerCase()}. ${material.description}`,
    forms: meta.forms,
    applications: meta.applications,
    specs: [
      { label: 'Material', value: material.name },
      ...meta.specs,
    ],
    grades,
  }
}

export function getProductsForMaterial(materialSlug) {
  const material = getMaterialBySlug(materialSlug)
  if (!material) return null

  const products = PRODUCTS.map((product) => ({
    ...product,
    combinedName: `${material.name} ${product.name}`,
    route: `/products/${getProductSeoSlug(product.slug)}/${getMaterialSeoSlug(material.slug)}`,
  }))

  return {
    material,
    products,
  }
}

export function getGradeDetails(productSlug, materialSlug, gradeSlug) {
  const details = getProductMaterialDetails(productSlug, materialSlug)
  if (!details) return null

  const grade = details.grades.find((g) => g.slug === gradeSlug)
  if (!grade) return null

  return {
    ...details,
    grade,
    fullTitle: `${details.material.name} ${grade.name} ${details.product.name}`,
    relatedGrades: details.grades.filter((g) => g.slug !== gradeSlug),
  }
}