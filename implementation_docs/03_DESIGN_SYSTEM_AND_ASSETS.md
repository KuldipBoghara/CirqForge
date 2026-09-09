# CirqForge --- Design System, UX & Asset Plan

## 1. Design objective

The website should look like a **real electronics manufacturing
company**, not a generic software startup.

The visual language should communicate:

-   Precision
-   Engineering
-   Reliability
-   Manufacturing
-   B2B professionalism
-   Modern technology

## 2. Layout

Use a 12-column desktop grid.

Recommended max-width: `1200–1280px`

Mobile: `16–20px` side padding.

Desktop: `48–64px` side padding.

Section spacing: `80–120px` desktop `56–72px` mobile

## 3. Typography

Recommended:

-   Headings: Inter / Manrope / Geist
-   Body: Inter

Use a strong, compact heading style.

Avoid: - Extremely thin text - Excessive uppercase - Decorative fonts

## 4. Colors

### Core

``` text
Dark Navy      #0B1220
Text           #111827
Secondary      #4B5563
Background     #F7F9FC
Surface        #FFFFFF
Border         #E5E7EB
Accent Green   #0F9D78
```

The accent should be used for: - CTA buttons - Active navigation - Small
labels - Technical highlights - Icons

## 5. UI components

Build reusable components:

-   Navbar
-   MobileMenu
-   Hero
-   SectionHeading
-   CTAButton
-   SecondaryButton
-   ServiceCard
-   CapabilityCard
-   ProcessStep
-   IndustryCard
-   QualityFeature
-   QuoteCTA
-   ContactCard
-   Footer
-   WhatsAppButton
-   Breadcrumb
-   ImageWithCaption

## 6. Navigation

Desktop:

**Home** **Capabilities** **Services** **Process** **Quality**
**Industries** **About** **Contact**

Right side: **Get a Quote**

Mobile: Hamburger menu + fixed bottom/edge contact CTA.

## 7. Hero visual

Preferred:

A close-up image of: - SMT components - PCB assembly - Pick-and-place
process - Reflow/production environment

Overlay: A subtle PCB trace pattern.

Do not make the hero too busy.

## 8. Recommended image strategy

### Option A --- Best

Use actual CirqForge facility photography once the plant is operational.

Take photographs of: - Stencil printer - Pick-and-place machine - Reflow
oven - PCB boards - Component reels - ESD workstation - Inspection
station - Packing area - Workers using PPE/ESD equipment

This is significantly better for trust than generic stock imagery.

### Option B --- Before facility photography exists

Use royalty-free/stock imagery from:

-   Unsplash
-   Pexels
-   Pixabay

Search terms: - `pcb assembly` - `electronics manufacturing` -
`circuit board` - `smt machine` - `electronics factory` -
`printed circuit board` - `electronic components` -
`circuit board close up`

Before production launch, verify the license for each selected asset and
save the actual image locally in `/public/images/`.

### Option C --- Generated technical graphics

Use custom generated illustrations for: - Assembly process - SMT flow -
PCB lifecycle - Technical section backgrounds - Abstract PCB trace
patterns

Generated illustrations should be clearly decorative rather than
pretending to be photographs of the facility.

## 9. Asset directory

Recommended:

``` text
public/
  images/
    hero-pcb.jpg
    smt-assembly.jpg
    pcb-components.jpg
    stencil-printing.jpg
    reflow-soldering.jpg
    inspection.jpg
    prototype-pcb.jpg
    electronics-manufacturing.jpg
    industrial-electronics.jpg
  icons/
  logo/
    logo.svg
    logo-mark.svg
  documents/
```

## 10. Logo direction

Create a simple technical wordmark:

**CirqForge**

Logo mark concept: - Circular "C" - PCB trace route - Small connection
nodes - Minimal geometric construction

Avoid: - Literal microchip clip-art - Excessive circuit traces - Complex
gradients

The wordmark should work in: - Website header - Favicon - Invoice -
Quotation - PCB silkscreen if desired - Packaging

## 11. Motion

Use Framer Motion sparingly.

Recommended: - Hero content fade/slide - Card reveal on scroll - Process
timeline progression - Subtle image scale on hover - Button hover -
Mobile menu transition

Avoid: - Constant moving circuit lines - Large parallax effects -
Excessive animation - Long entrance delays

## 12. Mobile UX

Priority:

1.  Call
2.  WhatsApp
3.  Get Quote
4.  Services
5.  Process
6.  Contact

The mobile site should have a persistent contact CTA.

## 13. Accessibility

Minimum:

-   Semantic HTML
-   Proper heading hierarchy
-   Alt text
-   Keyboard navigation
-   Visible focus states
-   Sufficient color contrast
-   Reduced-motion support
-   Buttons must have clear labels
-   Avoid text embedded in images

## 14. SEO

Homepage title:

**PCB Assembly & SMT Services in Rajkot, Gujarat \| CirqForge**

Meta description:

**CirqForge provides PCB assembly, SMT, through-hole and
mixed-technology assembly services for prototypes, pilot builds and
production in Rajkot, Gujarat.**

Suggested keywords:

Primary: - PCB assembly Rajkot - PCB assembly Gujarat - SMT assembly
Rajkot - PCBA manufacturer Gujarat

Secondary: - PCB assembly India - SMT PCB assembly - THT assembly - PCB
prototype assembly - electronics manufacturing Rajkot - PCB assembly
services Gujarat

Do not keyword-stuff pages.

## 15. Schema

Add appropriate structured data:

-   Organization
-   LocalBusiness, if the business has a real public facility address
-   WebSite
-   BreadcrumbList

Do not publish a fake street address.

Use only:

Rajkot, Gujarat, India

until the actual facility address is finalized.

## 16. Performance

Targets:

-   Lighthouse Performance: 90+
-   Accessibility: 90+
-   Best Practices: 90+
-   SEO: 90+

Implementation: - WebP/AVIF images - Responsive image sizes - Lazy-load
below-fold images - SVG icons - Minimal dependencies - Avoid large video
backgrounds - Avoid loading multiple font families

## 17. Favicon and social images

Create:

-   `favicon.svg`
-   `favicon.ico`
-   `apple-touch-icon.png`
-   `og-image.jpg`

OG image should contain:

CirqForge\
PCB Assembly & Electronics Manufacturing\
Rajkot, Gujarat, India

## 18. Images to create later

Priority order:

1.  Hero PCB assembly image
2.  SMT process illustration
3.  Six-step manufacturing process graphic
4.  Quality/inspection illustration
5.  Component sourcing graphic
6.  Prototype-to-production graphic
7.  Industries illustrations
8.  Contact section technical background

## 19. Trust design

Use process evidence instead of invented statistics.

Good: - "Controlled soldering process" - "Assembly-readiness review" -
"Inspection checkpoints" - "Customer-supplied or turnkey components" -
"Prototype and pilot support"

Avoid: - "99.99% quality" - "1M boards delivered" - "24-hour delivery" -
"ISO certified" - "Zero defects"

unless the business can substantiate the claims.
