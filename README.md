# Originbyte Website

Open `index.html` in a browser (no build step needed).

```
originbyte-website/
├── index.html              Header, hero, client strip, stats grid, services
├── css/styles.css          All styles
├── js/
│   ├── header.js           Navigation, mega menu, mobile menu, search
│   ├── hero-animation.js   Phone mockup + AI icon cycling, responsive fit
│   ├── logo-marquee.js     Scrolling client logo strip
│   ├── stats-section.js    Scroll reveal and number counters
│   ├── services-section.js Scroll-based services section
│   ├── case-studies.js     Case study slider and counters
│   ├── contact-popup.js    Contact popup form (opens after 5 seconds)
│   ├── testimonials.js     Testimonial marquee and counters
│   ├── industries.js       Expanding industry cards
│   ├── technologies.js     Technology tabs
│   └── reveal.js           Scroll reveal animations
└── assets/images/          Logo, hero background, AI app icons
```

## SEO files

```
index.html          Title, meta description, canonical, Open Graph, Twitter cards, JSON-LD schema
robots.txt          Allows search and AI crawlers, points to the sitemap
sitemap.xml         Sitemap with the page and image
llms.txt            Plain-language summary for AI assistants and answer engines
site.webmanifest    Mobile install and theme colors
.htaccess           Compression and caching (Apache; use equivalent headers on Nginx or Netlify)
assets/images/og-image.jpg   1200x630 social share image
```

## Before launch

- Replace `https://www.originbyte.com` with your real domain in `index.html`, `robots.txt`, `sitemap.xml` and `llms.txt`.
- Add your real social profile URLs as `sameAs` in the Organization schema.
- Replace placeholder clients, case studies and testimonials with real ones, then add Review schema only for genuine, visible reviews.
- Set `ENDPOINT` in `js/contact-popup.js` to your form service.
- Submit `sitemap.xml` in Google Search Console and Bing Webmaster Tools.
