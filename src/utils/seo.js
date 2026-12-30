export const SITE_URL = 'https://ranujametalindustries.com'
export const SITE_NAME = 'Ranuja Metal Industries'

export const ORGANIZATION_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'Ranuja Metal Industries',
  url: SITE_URL,
  email: 'ranujametalsindustries@gmail.com',
  telephone: ['+91-9649253077', '+91-9829597388'],
  address: {
    '@type': 'PostalAddress',
    streetAddress:
      'AS A Shop, Ground Floor, NH 8, IMT Chowk, Manesar, Behind Haryana Hardware',
    addressLocality: 'Manesar, Gurugram',
    addressRegion: 'Haryana',
    postalCode: '122052',
    addressCountry: 'IN',
  },
}

function upsertMeta(attrName, attrValue, content) {
  if (!content) return
  let el = document.head.querySelector(`meta[${attrName}="${attrValue}"]`)
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute(attrName, attrValue)
    document.head.appendChild(el)
  }
  el.setAttribute('content', content)
}

function upsertLink(rel, href) {
  if (!href) return
  let el = document.head.querySelector(`link[rel="${rel}"]`)
  if (!el) {
    el = document.createElement('link')
    el.setAttribute('rel', rel)
    document.head.appendChild(el)
  }
  el.setAttribute('href', href)
}

export function updatePageSeo({
  title,
  description,
  keywords = '',
  path = '/',
  ogType = 'website',
  jsonLd = null,
}) {
  const canonicalUrl = `${SITE_URL}${path === '/' ? '/' : path}`

  if (title) {
    document.title = title
  }

  upsertMeta('name', 'description', description)
  if (keywords) {
    upsertMeta('name', 'keywords', keywords)
  }
  upsertMeta('name', 'robots', 'index, follow')
  upsertLink('canonical', canonicalUrl)

  // Open Graph
  upsertMeta('property', 'og:title', title)
  upsertMeta('property', 'og:description', description)
  upsertMeta('property', 'og:type', ogType)
  upsertMeta('property', 'og:url', canonicalUrl)
  upsertMeta('property', 'og:site_name', SITE_NAME)

  // Twitter / X
  upsertMeta('name', 'twitter:card', 'summary_large_image')
  upsertMeta('name', 'twitter:title', title)
  upsertMeta('name', 'twitter:description', description)

  // JSON-LD Structured Data
  const existingScript = document.getElementById('rmi-jsonld')
  if (jsonLd) {
    const script = existingScript || document.createElement('script')
    script.id = 'rmi-jsonld'
    script.type = 'application/ld+json'
    script.textContent = JSON.stringify(jsonLd)
    if (!existingScript) {
      document.head.appendChild(script)
    }
  } else if (existingScript) {
    existingScript.remove()
  }
}
