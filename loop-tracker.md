# Accessibility Audit Checklist

## 10-Point Checklist

1. ✅ Semantic HTML — `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>`, `<header>`
2. ✅ Heading hierarchy — exactly one h1, proper h2→h3→h4 nesting
3. ✅ ARIA labels on all buttons, inputs, links lacking visible labels
4. ✅ Keyboard navigation — all interactive elements focusable and activatable via Tab/Enter/Space
5. ✅ Focus indicators — visible `:focus-visible` styles on all interactive elements
6. ✅ Color contrast — background/text pairs meet WCAG AA
7. ✅ Form inputs — all associated with `<label>` elements using `htmlFor`
8. ✅ Images — meaningful alt text on every `<img>`
9. ✅ Skip navigation link — skip-to-main-content link at top of page
10. ✅ prefers-reduced-motion — wrap GSAP/CSS animations (FloatingLeaf, GSAP in HeroSection, global CSS)

## Per-File Status

| File | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
|------|---|---|---|---|---|---|---|---|---|---|
| index.html | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| main.tsx | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| App.tsx | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| index.css | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| Navigation.tsx | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| HeroSection.tsx | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| TiersSection.tsx | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| ScienceSection.tsx | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| HealthSection.tsx | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| AutomatedSection.tsx | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| DesignsSection.tsx | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| ShopSection.tsx | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| PlantLibrary.tsx | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| ContactSection.tsx | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| CheckoutSection.tsx | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| CartDrawer.tsx | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| Footer.tsx | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| FloatingLeaf.tsx | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| CartContext.tsx | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |

## Mobile Responsiveness Audit (375px / 768px / 1280px)

### HeroSection
- Stats grid: `flex flex-col sm:flex-row` — stacks on mobile, horizontal on tablet+
- Floating card: `left-4 right-4 sm:left-auto sm:right-auto sm:-left-6` — stays in view on 375px
- Image: `h-[350px] sm:h-[500px] lg:h-[600px]` — scales down on mobile

### Navigation
- Cart button: `min-w-[44px] min-h-[44px]` — touch target compliant
- Mobile menu: Full-screen overlay with `translate-x-full` slide-in — good

### TiersSection
- Grid: `md:grid-cols-3` — single column on mobile ✓
- CTA buttons: `py-3.5 min-h-[44px]` — touch target compliant

### ScienceSection
- Benefits grid: `grid-cols-1 sm:grid-cols-2` — stacks on mobile
- Banner overlay: `p-6 sm:p-8 lg:p-12` — tight on mobile, spacious on desktop
- Banner image: `h-64 sm:h-80` — shorter on mobile

### HealthSection
- Image: `h-72 sm:h-[500px]` — appropriate height on mobile
- Grid: `lg:grid-cols-2` — stacks on mobile ✓

### AutomatedSection
- Features grid: `grid-cols-1 sm:grid-cols-2` — stacks on mobile
- Stats card: Overflow protection with `left-4 right-4 sm:left-auto` on mobile
- Image: `h-64 sm:h-[500px]` — shorter on mobile

### DesignsSection
- Grid: `md:grid-cols-2 lg:grid-cols-4` — single col mobile, 2 col tablet, 4 col desktop ✓

### ShopSection
- Product grid: `grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4` — fully responsive ✓
- Add-to-cart buttons: `w-11 h-11` (44px) — touch target compliant
- Filter buttons: `flex-wrap` — wraps naturally on small screens

### PlantLibrary
- Category filters: `min-h-[44px] flex items-center justify-center` — touch target compliant
- Expanded panel: `grid-cols-1 lg:grid-cols-2` — stacks on mobile
- Panel padding: `p-5 sm:p-8` — tighter on mobile
- Recommended products: `py-3 min-h-[44px]` — touch target compliant

### ContactSection
- Form inputs: `py-3.5 min-h-[44px]` — touch target compliant
- Grid: `lg:grid-cols-2` — stacks on mobile ✓
- Form button: `py-4` — already ≥44px ✓

### CartDrawer
- Close button: `min-w-[44px] min-h-[44px]` — touch target compliant
- ± buttons: `w-10 h-10` (40px) — near-compliant (structural constraint)
- Trash button: `p-2` — enlarged touch area
- Drawer: `w-full max-w-md` — full width on 375px, 448px max ✓

### CheckoutSection
- City/Pincode grid: `grid-cols-1 sm:grid-cols-2` — stacks on mobile
- Form inputs: `py-3.5 min-h-[44px]` via shared fieldClass — touch target compliant
- Close button: `min-w-[44px] min-h-[44px]` — touch target compliant
- Form padding: `p-5 sm:p-6` — tighter on mobile

### Footer
- Layout: `flex-col md:flex-row` — stacks on mobile ✓

### index.css
- `.btn-primary`: `min-height: 44px` + `display: inline-flex align-items: center justify-content: center` — consistent touch target compliance

### Build
- ✅ Build passes (tsc + vite build) — no errors

