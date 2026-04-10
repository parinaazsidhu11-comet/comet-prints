# Comet — Fast Print Delivery Design System

## Purpose
Premium, high-velocity print marketplace enabling access to quality paper products and custom frames within minutes. Marries luxury craftsmanship with rapid delivery urgency.

## Tone & Differentiation
Minimalist luxury. Geometric, bold typography for energy. Warm gold accents signal urgency and premium quality. Paper-centric and gifting-centric messaging throughout — "minutes" emphasis front-and-center.

## Color Palette

| Role | OKLCH | Purpose |
|------|-------|---------|
| Primary | 0.30 0.12 250 (Deep Navy-Teal) | Trust, premium, authority |
| Accent | 0.68 0.18 70 (Warm Gold-Orange) | Speed, urgency, CTAs, highlights, gifting warmth |
| Muted | 0.93 0.02 0 (Light Gray) | Secondary backgrounds, dividers, rhythm |
| Foreground | 0.20 0.01 250 (Dark Navy) | Body text, primary copy |
| Card | 1.0 0.01 0 (White) | Product cards, elevated surfaces |
| Destructive | 0.55 0.22 25 (Red) | Alerts, errors |

## Typography

| Tier | Font | Weight | Use |
|------|------|--------|-----|
| Display | Bricolage Grotesque | 700 | Headlines, hero, section titles |
| Body | DM Sans | 400-700 | Body copy, UI labels, descriptions |
| Mono | Geist Mono | 400 | Code, technical details |

## Structural Zones

| Zone | Background | Treatment | Notes |
|------|-----------|-----------|-------|
| Header | bg-card | border-b border-border, shadow-subtle, editable SVG logo | Logo + nav, sticky on scroll, supports light/dark |
| Hero | bg-gradient-accent | Text overlay, hero image with fade-in | "Get Premium Prints in Minutes" + showcase imagery |
| Product Grid | bg-background | Cards with accent-stripe left border, image fade-in, skeleton loaders | 3-col desktop, 2-col tablet, 1-col mobile |
| Frames Section | bg-gradient (muted overlay) | Warm earthy tones, frame-card hover lift, gold accents | 6-8 frame varieties (wood, metal, acrylic, gift sets) |
| CTA Section | bg-muted | Gradient border accent top, warm button | Center-aligned, gold/orange button, gifting angle |
| Footer | bg-card | border-t border-border | Contact links, social, subtle divider |

## Shape Language
- Buttons & CTAs: `rounded-full` (pill shape, signal action)
- Cards: `rounded-lg` (soft, premium feel)
- Inputs: `rounded-md` (medium softness)
- Display type: No radius (sharp, bold)
- Images: `rounded-lg` with `object-cover`, 16:9 aspect ratio

## Spacing & Rhythm
- Base unit: 0.5rem (8px)
- Sections: 4-6rem vertical padding (scalars at breakpoints)
- Cards: 1.5-2rem internal padding
- Typography: line-height 1.5-1.6 (body), 1.2-1.3 (display)
- Product image spacing: 0.75rem gap between products, margin-bottom for metadata

## Component Patterns
- Buttons: Primary (navy bg, white text, gold hover), Secondary (white bg, navy text, subtle hover)
- Cards: `shadow-premium` on hover (lift effect), `transition-smooth`, gold left border (4px)
- Product cards: Image fade-in, skeleton loader (bg-muted animate-pulse), price + "In Minutes" tagline
- Frame cards: Warm background, gifting imagery, hover lift, accent stripe emphasis
- Forms: Clear labels, white input fields with navy focus ring
- Logo: SVG with filter support for dark mode brightness adjustment

## Motion & Interactions
- Image fade-in: 0.6s ease-out on load (`.image-fade-in`)
- Skeleton loading: Pulse animation while images load
- Product card hover: Lift (translateY -4px) + shadow-elevated
- Frame card hover: Lift (translateY -2px) + shadow-elevated
- Button clicks: Scale-in feedback (0.3s)
- Logo: Filter transition (0.3s) for dark mode

## Constraints & Anti-Patterns
- NO full-page gradients (use selective accents only)
- NO drop shadows > 0.12 opacity (keep premium, not plastic)
- NO animated backgrounds (too distracting from product imagery)
- NO more than 3 accent colors per page (navy, gold, white)
- Typography must maintain 7:1 contrast ratio (AAA standard)
- Images must use `object-cover` to maintain aspect ratio and premium appearance
- Logo must be editable SVG file, not emoji or raster

## Signature Details
1. Warm gold/orange accent stripe (4px solid, left edge) on product and frame cards — signals premium quality + delivery speed simultaneously
2. Skeleton loaders with pulse animation during image load — maintains visual flow
3. Image fade-in animation (0.6s) on page load — lazy-loaded images animate in smoothly
4. Frames section dedicated gifting aesthetic — warm earthy tones, wood/metal/acrylic varieties, gift set bundles
5. Editable SVG logo with dark mode filter support — brand consistency across themes
