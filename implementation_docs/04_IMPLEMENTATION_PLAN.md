# CirqForge --- Detailed Website Implementation Plan

## 1. Project setup

Create:

``` bash
npm create vite@latest cirqforge-web -- --template react
cd cirqforge-web
npm install
```

Install:

``` bash
npm install framer-motion lucide-react
```

Configure Tailwind CSS according to the current Tailwind/Vite setup.

## 2. Recommended source structure

``` text
src/
  assets/
  components/
    common/
    home/
    services/
    process/
    quality/
    industries/
    contact/
  data/
    services.js
    industries.js
    process.js
    capabilities.js
  pages/
    Home.jsx
    Capabilities.jsx
    Services.jsx
    Process.jsx
    Quality.jsx
    Industries.jsx
    About.jsx
    Contact.jsx
  layouts/
    MainLayout.jsx
  routes/
    index.jsx
  styles/
    globals.css
  App.jsx
  main.jsx

public/
  images/
  icons/
  logo/
  documents/
```

## 3. Route plan

``` text
/
 /capabilities
 /services
 /process
 /quality
 /industries
 /about
 /contact
```

If V1 is intentionally one-page, keep the components and use anchor
navigation:

``` text
/#services
/#capabilities
/#process
/#quality
/#industries
/#about
/#contact
```

Recommended: build the component architecture so both options are
possible.

## 4. Home page component tree

``` text
MainLayout
├── Navbar
├── Home
│   ├── Hero
│   ├── TrustStrip
│   ├── ServicesPreview
│   ├── WhyCirqForge
│   ├── ProcessPreview
│   ├── IndustriesPreview
│   ├── QuoteCTA
│   └── ContactPreview
└── Footer
```

## 5. Service data model

Example:

``` js
{
  title: "SMT Assembly",
  shortDescription: "...",
  icon: "cpu",
  href: "/services#smt"
}
```

Keep content in data files rather than hardcoding repeated cards.

## 6. Contact actions

### Phone

``` html
<a href="tel:+919106911156">
  +91 91069 11156
</a>
```

### WhatsApp

``` text
https://wa.me/919106911156
```

Recommended prefilled message:

``` text
Hello CirqForge, I would like to discuss PCB assembly for my project. I can share the Gerber, BOM and Pick-and-Place files.
```

URL-encode the message.

## 7. Static quote workflow

Since there is no backend:

### CTA 1 --- WhatsApp

Opens WhatsApp with a prefilled message.

### CTA 2 --- Phone

Opens the phone dialer on mobile.

### CTA 3 --- Email

Use the real business email after it is created.

### Optional V1.1

Add a third-party form service if the company needs structured quote
requests.

Do not build a custom backend just for a basic enquiry form in V1.

## 8. Quote page UX

Show:

### What to send

-   Gerber files
-   BOM
-   Pick-and-Place file
-   PCB dimensions
-   Quantity
-   Required assembly technology
-   Target delivery date
-   Testing requirements

### What happens next

1.  File review
2.  Requirement clarification
3.  BOM/component review
4.  Quote
5.  Production planning
6.  Assembly
7.  Inspection
8.  Delivery

## 9. Header behavior

Desktop:

``` text
[Logo] Home Capabilities Services Process Quality Industries About Contact [Get a Quote]
```

On scroll: - Header becomes sticky - Slight background opacity - Small
shadow/border - No dramatic resize

## 10. Hero implementation

Structure:

``` text
[Eyebrow]

Precision PCB Assembly
for Prototypes, Pilot Builds & Production

Short supporting paragraph.

[Get a Quote] [Explore Capabilities]

                 [PCB/SMT image]
```

On mobile: - Text first - Image below - Full-width CTA buttons

## 11. Services section

Six cards.

Desktop: 3 × 2

Tablet: 2 × 3

Mobile: 1 × 6

Each card: - Icon - Title - 2--3 line description - "Learn more" link

## 12. Process section

Use a horizontal desktop timeline.

Mobile: Vertical numbered timeline.

Steps:

``` text
01 Enquiry
02 Engineering Review
03 Sourcing & Kitting
04 Assembly
05 Inspection & Testing
06 Delivery
```

Use simple animated line progression.

## 13. Quality page

Visual hierarchy:

``` text
Quality
  ↓
Incoming Control
  ↓
Process Control
  ↓
Inspection
  ↓
Testing
  ↓
Final Release
```

Only show actual processes/equipment.

## 14. About page

Do not write a long corporate history because the company is new.

Instead focus on:

-   Why the company exists
-   Customer problem
-   Manufacturing philosophy
-   Local advantage
-   Long-term vision

Recommended headline:

**Built to Make Electronics Manufacturing Simpler.**

## 15. Industries page

Each card should include: - Industry name - Example applications - Small
illustration/photo

No unsupported compliance claims.

## 16. Contact page

Two-column desktop:

Left: - Contact details - Rajkot location - Phone - Business hours
placeholder

Right: - "Send your PCB files" - WhatsApp - Call - Email

Add a simple map only after the actual address is finalized.

Do not use a random Rajkot pin as the company's exact location.

## 17. SEO implementation

Every page gets:

-   Unique title
-   Meta description
-   Canonical URL
-   Open Graph title
-   Open Graph description
-   Open Graph image

Add:

``` text
robots.txt
sitemap.xml
```

Submit sitemap to Google Search Console after deployment.

## 18. Image optimization

Before committing images:

-   Resize to realistic display size
-   Convert JPG/PNG to WebP/AVIF
-   Add descriptive filenames
-   Add alt text

Examples:

``` text
pcb-smt-assembly-rajkot.webp
electronics-components-smt.webp
pcb-inspection-process.webp
```

## 19. Security

Although there is no backend:

-   Use HTTPS through hosting provider
-   Do not expose secrets
-   Do not include API keys in frontend
-   Use only trusted external scripts
-   Keep dependencies updated

## 20. Deployment

Recommended options:

-   Vercel
-   Netlify
-   Cloudflare Pages
-   GitHub Pages for a simple static deployment

Recommended workflow:

``` text
GitHub
  ↓
Vercel/Netlify
  ↓
Custom Domain
  ↓
HTTPS
```

## 21. Domain

Working domain:

`cirqforge.com`

Before purchase: 1. Verify registrar availability. 2. Check Indian
company/trademark conflicts. 3. Check social handles. 4. Prefer `.com`.
5. Consider `.in` as a defensive registration.

Do not print the domain publicly until ownership is confirmed.

## 22. Analytics

V1 can launch without analytics.

After launch, add: - Google Search Console - Google Analytics or another
privacy-conscious analytics tool

Track: - Quote CTA clicks - WhatsApp clicks - Phone clicks - Contact
page visits - Top landing pages

## 23. Testing checklist

### Functional

-   Navigation works
-   Mobile menu works
-   Phone CTA works
-   WhatsApp CTA works
-   Email CTA works after email setup
-   All internal routes work
-   404 page works
-   Images load

### Responsive

Test: - 320px - 375px - 390px - 414px - 768px - 1024px - 1280px -
1440px - 1920px

### Browser

-   Chrome
-   Edge
-   Safari
-   Firefox
-   Android Chrome
-   iOS Safari

### Accessibility

-   Keyboard navigation
-   Focus states
-   Screen-reader labels
-   Alt text
-   Contrast
-   Reduced motion

### SEO

-   Page titles
-   Meta descriptions
-   OG image
-   Sitemap
-   Robots
-   Canonical URLs
-   Heading hierarchy
-   Image alt text

## 24. Content verification before launch

Management must approve:

-   Company name
-   Phone
-   Email
-   Actual facility location
-   Working hours
-   Actual machinery
-   Actual assembly technology
-   Actual inspection equipment
-   Actual component sourcing model
-   Actual testing capability
-   Certifications
-   Capacity
-   Turnaround times
-   Industries served

This is especially important because the initial business is still being
established.

## 25. Recommended build sequence

### Phase 1 --- Brand foundation

-   Finalize working logo
-   Color system
-   Typography
-   Favicon
-   Basic technical illustration

### Phase 2 --- Core shell

-   React/Vite
-   Tailwind
-   Routing
-   Navbar
-   Footer
-   Responsive container system

### Phase 3 --- Home

-   Hero
-   Services
-   Why CirqForge
-   Process
-   Industries
-   CTA

### Phase 4 --- Service pages

-   Capabilities
-   PCB Assembly
-   Process
-   Quality

### Phase 5 --- Company pages

-   Industries
-   About
-   Contact

### Phase 6 --- Conversion

-   WhatsApp
-   Phone
-   Email
-   Quote CTA
-   Sticky mobile CTA

### Phase 7 --- SEO/performance

-   Metadata
-   Sitemap
-   Robots
-   Image optimization
-   Schema
-   Lighthouse optimization

### Phase 8 --- Final QA

-   Responsive testing
-   Browser testing
-   Accessibility
-   Content verification
-   Link testing
-   Production build

## 26. Definition of done

The V1 website is complete when:

-   All core pages are responsive.
-   No placeholder business claims remain.
-   Phone/WhatsApp actions work.
-   Actual business contact information is correct.
-   Images are licensed or owned.
-   SEO metadata is implemented.
-   Performance is optimized.
-   Mobile UX is polished.
-   No broken links exist.
-   Production build succeeds.
-   Site is deployed over HTTPS.
