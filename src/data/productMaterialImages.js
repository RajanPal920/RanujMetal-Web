// Import your product-specific material images here and assign them below.
import rodBarStainless from '../assets/images/products/rod-bar/stainless-steel.jpg'
import rodBarCopper from '../assets/images/products/rod-bar/copper.jpg'
import rodBarBrass from '../assets/images/products/rod-bar/brass.jpg'
import rodBarAluminium from '../assets/images/products/rod-bar/aluminium.jpg'
import rodBarTitanium from '../assets/images/products/rod-bar/titanium.jpg'
import rodBarInconel from '../assets/images/products/rod-bar/inconel.jpg'
import rodBarMonel from '../assets/images/products/rod-bar/monel.jpg'
import rodBarCarbonSteel from '../assets/images/products/rod-bar/carbon-steel.jpg'
import rodBarNickel from '../assets/images/products/rod-bar/nickel.jpg'
import rodBarAlloySteel from '../assets/images/products/rod-bar/alloy-steel.jpg'
import rodBarMildSteel from '../assets/images/products/rod-bar/mild-steel.jpg'


// sheet-plate
import sheetPlateStainless from '../assets/images/products/sheet-plate/stainless-steel.jpg'
import sheetPlateCopper from '../assets/images/products/sheet-plate/copper.jpg'
import sheetPlateBrass from '../assets/images/products/sheet-plate/brass.jpg'
import sheetPlateAluminium from '../assets/images/products/sheet-plate/aluminium.jpg'
import sheetPlateTitanium from '../assets/images/products/sheet-plate/titanium.jpg'
import sheetPlateInconel from '../assets/images/products/sheet-plate/inconel.jpg'
import sheetPlateMonel from '../assets/images/products/sheet-plate/monel.jpg'
import sheetPlateCarbonSteel from '../assets/images/products/sheet-plate/carbon-steel.jpg'
import sheetPlateNickel from '../assets/images/products/sheet-plate/nickel.jpg'
import sheetPlateAlloySteel from '../assets/images/products/sheet-plate/alloy-steel.jpg'
import sheetPlateMildSteel from '../assets/images/products/sheet-plate/mild-steel.jpg'


//pipe
import pipeStainless from '../assets/images/products/pipe/stainless-steel.jpg'
import pipeCopper from '../assets/images/products/pipe/copper.jpg'
import pipeBrass from '../assets/images/products/pipe/brass.jpg'
import pipeAluminium from '../assets/images/products/pipe/aluminium.jpg'
import pipeTitanium from '../assets/images/products/pipe/titanium.jpg'
import pipeInconel from '../assets/images/products/pipe/inconel.jpg'
import pipeMonel from '../assets/images/products/pipe/monel.jpg'
import pipeCarbonSteel from '../assets/images/products/pipe/carbon-steel.jpg'
import pipeNickel from '../assets/images/products/pipe/nickel.jpg'
import pipeAlloySteel from '../assets/images/products/pipe/alloy-steel.jpg'
import pipeMildSteel from '../assets/images/products/pipe/mild-steel.jpg'

export const PRODUCT_MATERIAL_IMAGES = {
  'rod-bar': {
    'stainless-steel': rodBarStainless,
    copper: rodBarCopper,
    brass: rodBarBrass,
    aluminium: rodBarAluminium,
    titanium: rodBarTitanium,
    inconel: rodBarInconel,
    monel: rodBarMonel,
    'carbon-steel': rodBarCarbonSteel,
    nickel: rodBarNickel,
    'alloy-steel': rodBarAlloySteel,
    'mild-steel': rodBarMildSteel,
  },
  'sheet-plate': {
    'stainless-steel': sheetPlateStainless,
    copper: sheetPlateCopper,
    brass: sheetPlateBrass,
    aluminium: sheetPlateAluminium,
    titanium: sheetPlateTitanium,
    inconel: sheetPlateInconel,
    monel: sheetPlateMonel,
    'carbon-steel': sheetPlateCarbonSteel,
    nickel: sheetPlateNickel,
    'alloy-steel': sheetPlateAlloySteel,
    'mild-steel': sheetPlateMildSteel,
  },
  pipe: {
    'stainless-steel': pipeStainless,
    copper: pipeCopper,
    brass: pipeBrass,
    aluminium: pipeAluminium,
    titanium: pipeTitanium,
    inconel: pipeInconel,
    monel: pipeMonel,
    'carbon-steel': pipeCarbonSteel,
    nickel: pipeNickel,
    'alloy-steel': pipeAlloySteel,
    'mild-steel': pipeMildSteel,
  },
  circles: {
    'stainless-steel': null,
    copper: null,
    brass: null,
    aluminium: null,
    titanium: null,
    inconel: null,
    monel: null,
    'carbon-steel': null,
    nickel: null,
    'alloy-steel': null,
    'mild-steel': null,
  },
  rings: {
    'stainless-steel': null,
    copper: null,
    brass: null,
    aluminium: null,
    titanium: null,
    inconel: null,
    monel: null,
    'carbon-steel': null,
    nickel: null,
    'alloy-steel': null,
    'mild-steel': null,
  },
  fasteners: {
    'stainless-steel': null,
    copper: null,
    brass: null,
    aluminium: null,
    titanium: null,
    inconel: null,
    monel: null,
    'carbon-steel': null,
    nickel: null,
    'alloy-steel': null,
    'mild-steel': null,
  },
  'buttweld-fittings': {
    'stainless-steel': null,
    copper: null,
    brass: null,
    aluminium: null,
    titanium: null,
    inconel: null,
    monel: null,
    'carbon-steel': null,
    nickel: null,
    'alloy-steel': null,
    'mild-steel': null,
  },
  flanges: {
    'stainless-steel': null,
    copper: null,
    brass: null,
    aluminium: null,
    titanium: null,
    inconel: null,
    monel: null,
    'carbon-steel': null,
    nickel: null,
    'alloy-steel': null,
    'mild-steel': null,
  },
  'wire-filler-wires': {
    'stainless-steel': null,
    copper: null,
    brass: null,
    aluminium: null,
    titanium: null,
    inconel: null,
    monel: null,
    'carbon-steel': null,
    nickel: null,
    'alloy-steel': null,
    'mild-steel': null,
  },
}

export function getProductMaterialImage(productSlug, materialSlug, fallbackImage) {
  return PRODUCT_MATERIAL_IMAGES[productSlug]?.[materialSlug] || fallbackImage
}
