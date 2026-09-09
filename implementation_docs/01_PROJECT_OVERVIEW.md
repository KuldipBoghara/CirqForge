# CirqForge --- PCB Assembly Website Project Overview

## 1. Working brand

**Brand:** CirqForge\
**Business descriptor:** PCB Assembly & Electronics Manufacturing\
**Tagline:** Precision in Every Connection.

> Note: CirqForge is a temporary working name for the website project.
> Domain/company-name/trademark availability should be verified before
> public launch.

## 2. Business assumptions

This website is for a small, semi-automated PCB assembly operation
planned in Rajkot, Gujarat, India.

The initial business positioning should be:

-   PCB Assembly / PCBA
-   SMT Assembly
-   Through-Hole Assembly
-   Mixed-technology assembly
-   Prototype and low-volume production
-   Component sourcing support
-   PCB assembly job work
-   Basic inspection and quality control
-   Rework / repair support where offered
-   DFM / assembly-readiness review where offered

The website must **not** claim capabilities that have not actually been
purchased, installed, staffed, or certified.

For example, do not claim: - ISO 9001 certification before certification
is obtained - IPC certification before the relevant personnel/processes
are certified - AOI/SPI/X-ray unless the equipment is actually
available - High-volume production capacity unless the installed line
supports it - Automotive/medical/aerospace qualification without
documented customer/process requirements - Specific component sizes, BGA
capability, placement accuracy, CPH, yield, or turnaround times unless
verified

## 3. Primary objective

Generate qualified B2B enquiries from:

1.  Electronics product companies
2.  Startups developing hardware products
3.  Local manufacturers adding electronics to their products
4.  Engineering/design houses
5.  OEMs needing outsourced PCB assembly
6.  Small and medium manufacturers needing recurring PCBA production
7.  Customers needing prototype or pilot batches

The website should make a visitor understand within 10--15 seconds:

> What CirqForge does → who it serves → why it is trustworthy → how to
> request a quote.

## 4. Primary conversion

The main CTA is:

**Get a PCB Assembly Quote**

Secondary CTAs:

-   Call +91 91069 11156
-   WhatsApp Us
-   View Capabilities
-   Talk to an Engineer

Because the first version is static and has no backend, the quote CTA
should open WhatsApp/email/phone rather than submit to a custom backend.

## 5. Contact information

**Location:** Rajkot, Gujarat, India\
**Phone:** +91 91069 11156

For launch, use:

-   `tel:+919106911156`
-   WhatsApp: `https://wa.me/919106911156`

Email should remain a configurable placeholder until the business email
is created.

Recommended future email: - `sales@cirqforge.com` - `info@cirqforge.com`

Do not publish a fabricated email address until the domain/email is
actually configured.

## 6. Positioning

CirqForge should not present itself as a generic "cheap PCB assembler."

Recommended positioning:

> A responsive PCB assembly partner for prototypes, pilot builds and
> recurring production --- combining practical engineering support,
> controlled assembly processes and dependable communication.

The differentiators should be built around:

-   Flexible batch sizes
-   Local support in Gujarat
-   Prototype-to-production mindset
-   Transparent communication
-   Component sourcing assistance
-   Assembly-readiness/DFM review
-   Controlled soldering and inspection processes
-   B2B confidentiality
-   Practical turnaround expectations

## 7. Visual direction

### Style

Modern industrial technology.

Avoid: - Generic corporate stock-photo layouts - Overly futuristic neon
designs - Fake "AI" aesthetics - Excessive gradients - Unverified
certification badges - Fake statistics

Use: - White/light-gray backgrounds - Deep navy/charcoal typography -
One technical green/teal accent - PCB traces as subtle decorative
elements - Realistic PCB/SMT imagery - Close-up component photography -
Technical diagrams - Clean grids - Strong whitespace

### Suggested palette

-   Background: `#F7F9FC`
-   Surface: `#FFFFFF`
-   Primary text: `#111827`
-   Secondary text: `#4B5563`
-   Accent: `#0F9D78`
-   Dark section: `#0B1220`
-   Border: `#E5E7EB`

The final palette can be adjusted during implementation.

## 8. Recommended stack

Recommended implementation:

-   React
-   Vite
-   Tailwind CSS
-   Framer Motion for restrained animations
-   Lucide React for icons
-   Static assets in `/public`
-   No backend
-   No database
-   No authentication
-   No CMS for V1

Optional: - Formspree / FormSubmit only if a form is later required -
Google Analytics or another privacy-conscious analytics solution after
launch - Google Search Console after domain launch

## 9. Success criteria

The website is successful if a prospective customer can:

1.  Understand the service immediately.
2.  See exactly what assembly services are offered.
3.  Understand the process from enquiry to delivery.
4.  Determine whether their project is a fit.
5.  See evidence of quality/process discipline without exaggerated
    claims.
6.  Contact the company in one click.
7.  Find Rajkot/Gujarat location information.
8.  Reach the quote CTA from every major page.

## 10. Research references

The information architecture and positioning were informed by current
PCB/EMS websites including:

-   Patel Smart EMS --- Rajkot-focused PCB assembly, SMT/THT, sourcing,
    engineering support and QA.
-   Eurocircuits --- clear separation of PCB manufacturing and assembly,
    prototype/small-series positioning and assembly capability details.
-   Leiton India --- EMS framing around SMT, THT, prototypes,
    production, testing and documentation.
-   Kortek --- strong "board to box" capability architecture and clear
    process/service presentation.
-   Smartline Systems --- prototype-to-production, quality systems and
    industry positioning.
-   Focustek --- capability-led presentation with quality/certification
    emphasis.
-   BharatPCBs --- clear process from files/BOM through manufacturing,
    testing and delivery.
-   PCBWay --- detailed assembly input requirements and
    technology/testing presentation.

Detailed source list is in `05_RESEARCH_REFERENCES.md`.
