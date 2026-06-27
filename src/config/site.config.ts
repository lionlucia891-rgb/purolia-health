export const SITE = {
  name: 'Purolia Health',
  tagline: 'Premium wellness, evidence-informed',
  url: 'https://luciacalmon.com',
  base: '/health',
  locale: 'en',

  // Affiliate
  affiliateTag: '#aff=LuciaCalmon',
  affiliateDisclosureUrl: '/health/disclosure/',

  // Products
  products: {
    synaptigen: {
      name: 'Synaptigen',
      category: 'Cognitive Support',
      url: 'https://synaptigen24.com/text.php#aff=LuciaCalmon',
    },
    amf: {
      name: 'Advanced Mitochondrial Formula',
      brand: 'Advanced Bionutritionals',
      category: 'Energy & Vitality',
      url: 'https://www.advancedbionutritionals.com/DS24/Advanced-Mitochondrial/Too-Tired-To-Enjoy-It/HD.htm#aff=LuciaCalmon',
    },
  },

  // SEO — hreflang
  hreflang: [
    { lang: 'en-us', url: 'https://luciacalmon.com/health/' },
    { lang: 'en-ca', url: 'https://luciacalmon.com/health/' },
    { lang: 'en-gb', url: 'https://luciacalmon.com/health/' },
    { lang: 'x-default', url: 'https://luciacalmon.com/health/' },
  ],

  // Social
  og: {
    locale: 'en_US',
    type: 'website',
    image: '/health/images/og-default.jpg',
  },

  // FDA disclaimer (FTC/ASA)
  fdaDisclaimer:
    'These statements have not been evaluated by the Food and Drug Administration. This product is not intended to diagnose, treat, cure, or prevent any disease.',

  // Editorial pillars
  pillars: ['Health', 'Brands', 'Buying Guides', 'Research', 'About'],

  // Navigation
  nav: [
    { label: 'Health', href: '/health/health/' },
    { label: 'Brands', href: '/health/brands/' },
    { label: 'Buying Guides', href: '/health/buying-guides/' },
    { label: 'Research', href: '/health/research/' },
    { label: 'About', href: '/health/about/' },
  ],
};
