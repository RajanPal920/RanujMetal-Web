// src/data/products.js
// Centralized product data — 14 categories from Ranuja Metal Industries visiting card.
// Image imports ke liye apne assets ke actual filenames adjust karein.

import imgStainless from '../assets/product-stainless.jpg'
import imgCopper from '../assets/product-copper-brass.jpg'
import imgBrass from '../assets/about-metals.jpg'
import imgAluminium from '../assets/product-aluminium.jpg'
import imgPipes from '../assets/product-pipes.jpg'
import imgSheets from '../assets/product-sheets-circles.jpg'
import imgPlates from '../assets/material-aluminium.jpg'
import imgCircles from '../assets/product-sheets-circles.jpg'
import imgRings from '../assets/product-sheets-circles.jpg'
import imgRoundBars from '../assets/hero-bars.jpg'
import imgHexBars from '../assets/product-bars-fasteners.jpg'
import imgNutsBolts from '../assets/product-bars-fasteners.jpg'
import imgFillerWires from '../assets/product-bars-fasteners.jpg'
import imgRawMaterials from '../assets/hero-warehouse.jpg'

export const PRODUCTS = [
    {
        id: '01',
        name: 'Stainless Steel',
        slug: 'stainless-steel',
        shortDescription: 'SS 202, SS 304 and SS 410 metal products.',
        intro:
            'Stainless steel products supplied by Ranuja Metal Industries in multiple grades for diverse industrial material requirements.',
        confirmedItems: ['SS 202', 'SS 304', 'SS 410'],
        image: imgStainless,
        imageAlt: 'Stainless steel sheets, coils and metal stock',
        related: ['copper', 'brass', 'sheets', 'plates'],
        featured: true,
    },
    {
        id: '02',
        name: 'Copper',
        slug: 'copper',
        shortDescription: 'Copper metal products.',
        intro:
            'Copper metal products supplied for industrial material requirements.',
        confirmedItems: ['Copper Metal Products'],
        image: imgCopper,
        imageAlt: 'Copper sheets, rods and copper metal stock',
        related: ['brass', 'aluminium', 'sheets', 'round-bars'],
    },
    {
        id: '03',
        name: 'Brass',
        slug: 'brass',
        shortDescription: 'Brass metal products.',
        intro:
            'Brass metal products supplied for industrial material requirements.',
        confirmedItems: ['Brass Metal Products'],
        image: imgBrass,
        imageAlt: 'Brass sheets, rods and brass material',
        related: ['copper', 'aluminium', 'round-bars', 'hex-bars'],
    },
    {
        id: '04',
        name: 'Aluminium',
        slug: 'aluminium',
        shortDescription: 'Aluminium metal products.',
        intro:
            'Aluminium metal products supplied for industrial material requirements.',
        confirmedItems: ['Aluminium Metal Products'],
        image: imgAluminium,
        imageAlt: 'Aluminium sheets, profiles and metal stock',
        related: ['copper', 'brass', 'sheets', 'plates'],
    },
    {
        id: '05',
        name: 'Pipes & Pipe Fittings',
        slug: 'pipes-pipe-fittings',
        shortDescription: 'Durable industrial pipes and precision pipe fittings in stainless steel and non-ferrous metals for piping and fluid-handling applications.',
        intro:
            'Industrial pipes and pipe fittings supplied for diverse industrial material requirements.',
        confirmedItems: ['Industrial Pipes', 'Pipe Fittings'],
        image: imgPipes,
        imageAlt: 'Industrial metal pipes and pipe fittings',
        related: ['sheets', 'plates', 'round-bars', 'hex-bars'],
    },
    {
        id: '06',
        name: 'Sheets',
        slug: 'sheets',
        shortDescription: 'Flat-rolled metal sheets in stainless steel, copper, brass and aluminium for fabrication, cladding and industrial manufacturing.',
        intro:
            'Industrial metal sheets supplied for diverse industrial material requirements.',
        confirmedItems: ['Industrial Metal Sheets'],
        image: imgSheets,
        imageAlt: 'Industrial metal sheets stock',
        related: ['plates', 'stainless-steel', 'aluminium', 'copper'],
    },
    {
        id: '07',
        name: 'Plates',
        slug: 'plates',
        shortDescription: 'Heavy-duty industrial metal plates available in multiple ferrous and non-ferrous grades for structural and engineering applications.',
        intro:
            'Industrial metal plates supplied for diverse industrial material requirements.',
        confirmedItems: ['Industrial Metal Plates'],
        image: imgPlates,
        imageAlt: 'Stacked industrial metal plates',
        related: ['sheets', 'stainless-steel', 'aluminium', 'copper'],
    },
    {
        id: '08',
        name: 'Circles',
        slug: 'circles',
        shortDescription: 'Precision-cut circular metal discs in stainless steel, aluminium, copper and brass for industrial and commercial fabrication.',
        intro:
            'Metal circles supplied for diverse industrial material requirements.',
        confirmedItems: ['Metal Circles'],
        image: imgCircles,
        imageAlt: 'Round metal circles and cut metal discs',
        related: ['rings', 'sheets', 'plates', 'stainless-steel'],
    },
    {
        id: '09',
        name: 'Rings',
        slug: 'rings',
        shortDescription: 'Industrial metal rings in ferrous and non-ferrous grades for flanges, mechanical assemblies and engineering requirements.',
        intro:
            'Industrial metal rings supplied for diverse industrial material requirements.',
        confirmedItems: ['Industrial Metal Rings'],
        image: imgRings,
        imageAlt: 'Industrial metal rings and circular components',
        related: ['circles', 'sheets', 'plates', 'round-bars'],
    },
    {
        id: '10',
        name: 'Round Bars',
        slug: 'round-bars',
        shortDescription: 'Solid round bars in stainless steel (SS 202, 304, 410), brass, copper and aluminium for machining and structural use.',
        intro:
            'Industrial round bars supplied for diverse industrial material requirements.',
        confirmedItems: ['Industrial Round Bars'],
        image: imgRoundBars,
        imageAlt: 'Stainless steel and industrial metal round bars',
        related: ['hex-bars', 'stainless-steel', 'pipes-pipe-fittings', 'nuts-bolts'],
    },
    {
        id: '11',
        name: 'Hex Bars',
        slug: 'hex-bars',
        shortDescription: 'Precision hexagonal metal bars in stainless steel, brass and non-ferrous metals for fasteners, fittings and engineering components.',
        intro:
            'Hexagonal metal bars supplied for diverse industrial material requirements.',
        confirmedItems: ['Hexagonal Metal Bars'],
        image: imgHexBars,
        imageAlt: 'Hexagonal metal bars',
        related: ['round-bars', 'stainless-steel', 'nuts-bolts', 'pipes-pipe-fittings'],
    },
    {
        id: '12',
        name: 'Nuts & Bolts',
        slug: 'nuts-bolts',
        shortDescription: 'High-strength industrial nuts, bolts and fasteners in stainless steel and non-ferrous metals for secure mechanical assembly.',
        intro:
            'Industrial nuts and bolts supplied for diverse industrial material requirements.',
        confirmedItems: ['Industrial Nuts', 'Industrial Bolts'],
        image: imgNutsBolts,
        imageAlt: 'Stainless steel and industrial metal fasteners',
        related: ['round-bars', 'hex-bars', 'filler-wires', 'pipes-pipe-fittings'],
    },
    {
        id: '13',
        name: 'Filler Wires',
        slug: 'filler-wires',
        shortDescription: 'Clean, consistent industrial welding filler wires in stainless steel and non-ferrous grades for fabrication and joining.',
        intro:
            'Industrial filler wires supplied for diverse industrial material requirements.',
        confirmedItems: ['Industrial Filler Wires'],
        image: imgFillerWires,
        imageAlt: 'Industrial filler wire coils and spools',
        related: ['stainless-steel', 'round-bars', 'nuts-bolts', 'pipes-pipe-fittings'],
    },
    {
        id: '14',
        name: 'Industrial Raw Materials',
        slug: 'industrial-raw-materials',
        shortDescription: 'Complete range of ferrous and non-ferrous industrial raw materials stocked for manufacturing, engineering and fabrication units.',
        intro:
            'Industrial metal raw materials supplied for diverse industrial material requirements.',
        confirmedItems: ['Industrial Metal Raw Materials'],
        image: imgRawMaterials,
        imageAlt: 'Organized industrial metal raw material stock',
        related: ['stainless-steel', 'copper', 'aluminium', 'sheets'],
    },
]

export const getProductBySlug = (slug) =>
    PRODUCTS.find((p) => p.slug === slug)

export const getRelatedProducts = (product) =>
    (product.related || [])
        .map((slug) => PRODUCTS.find((p) => p.slug === slug))
        .filter(Boolean)