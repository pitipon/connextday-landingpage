# Connextday.com Landing Page Design Guidelines

## Design Approach
**Reference-Based**: Drawing inspiration from modern SaaS landing pages (Linear, Stripe) combined with culturally-appropriate Chinese-Thai aesthetic elements. Clean, professional, and trust-building design that appeals to Thai hotel operators while showcasing Chinese market expertise.

## Core Design Principles
1. **Bilingual Clarity**: Thai primary with English secondary throughout
2. **Cultural Bridge**: Subtle Chinese design elements (red accents, traditional motifs) paired with modern Thai aesthetics
3. **Trust & Professionalism**: Clean layouts emphasizing credibility and expertise
4. **Action-Oriented**: Clear conversion paths with prominent CTAs

## Typography
- **Headlines**: Bold, confident font at 48-56px (desktop), 32-40px (mobile)
- **Subheadlines**: 20-24px, regular weight
- **Body Text**: 16-18px, comfortable reading
- **Buttons**: 16px, medium weight, uppercase for primary CTAs
- Use Google Fonts via CDN (2 font families max)

## Layout System
**Spacing Units**: Tailwind units of 4, 8, 12, 16, 20, 24 for consistent rhythm
- Section padding: py-20 (desktop), py-12 (mobile)
- Component spacing: gap-8 to gap-12
- Container max-width: max-w-7xl with px-4 to px-8

## Section-by-Section Structure

### 1. Hero Section (100vh)
**Layout**: Two-column split (60/40) on desktop, stacked on mobile
- **Left**: Headline (Thai + English), subheadline, dual CTA buttons in horizontal row
- **Right**: Mockup image of Xiaohongshu feed on mobile device showing hotel content
- **Background**: Subtle gradient or soft pattern suggesting connection between cultures
- **Buttons**: Primary "เริ่มต้นเลย" + Secondary "ขอใบเสนอราคา" with glass-morphism effect on blur background

### 2. Pain Points Section
**Layout**: 2x2 grid (desktop), stacked (mobile)
- Headline centered above grid
- Each pain point card with icon (Heroicons), bold title, description
- Cards with subtle border, hover lift effect
- Icons: 48x48px, positioned top-left of each card

### 3. About Us Section
**Layout**: Centered content block, max-w-4xl
- 2-column grid for four key strengths
- Each point: Check icon + bold title + description
- Chinese team photo or illustration as background element (50% opacity)

### 4. Packages Section
**Layout**: Side-by-side comparison table
- Two prominent package cards elevated with shadow
- Feature comparison rows with checkmarks/crosses
- Highlight "Pro Package" as recommended (subtle badge)
- Pricing prominent: 60px font size
- Promotion banner beneath pricing (yellow/gold accent)
- CTA button at bottom of each card

### 5. Add-ons Section
**Layout**: 3-column grid (desktop), stacked (mobile)
- Each add-on in compact card format
- Icon + Service name + Price + Brief description
- Subtle "+" icon suggesting upsell nature

### 6. Portfolio Showcase
**Layout**: Masonry-style grid or carousel
- 3-4 example posts with mockup frames
- Overlay metrics (views, followers gained) in badges
- Caption in both Thai and Chinese characters visible
- Testimonial quotes integrated if available

### 7. Strong CTA Section
**Layout**: Full-width banner with centered content
- Compelling headline + supporting text
- Dual buttons (same as hero)
- Background: Subtle Chinese-inspired pattern or gradient
- Social proof element: "Join 50+ hotels already growing their Chinese audience"

### 8. Footer
**Layout**: Three-column structure
- Column 1: Logo + tagline
- Column 2: Contact methods (Email, Line, WeChat icons with links)
- Column 3: Social media links (Instagram, Xiaohongshu)
- Copyright and legal links at bottom

## Component Library
- **Buttons**: Rounded (rounded-lg), solid primary, outlined secondary, with smooth hover transitions
- **Cards**: White backgrounds, subtle shadows (shadow-md), rounded corners (rounded-xl)
- **Icons**: Heroicons library via CDN, consistent 24-48px sizes
- **Badges**: Small pills for features/promotions (rounded-full, px-3, py-1)
- **Tables**: Clean lines, alternating row backgrounds in package comparison

## Images Strategy
1. **Hero Image**: Smartphone mockup displaying Xiaohongshu app with hotel content (professional rendering or screenshot)
2. **About Section**: Authentic photo of Chinese team working or collaborative meeting
3. **Portfolio**: 3-4 actual Xiaohongshu post mockups (can blur hotel names initially)
4. **Background Elements**: Subtle Chinese pattern overlays, gradient meshes suggesting Thai-Chinese bridge

## Responsive Behavior
- Hero: Stack to single column below 768px
- Grids: 2-column → 1-column transition at tablet breakpoint
- Typography: Scale down 25-30% on mobile
- Buttons: Full-width on mobile for primary CTAs

## Animations
**Minimal, purposeful only**:
- Fade-in on scroll for section entry
- Subtle hover lift on cards (2-4px)
- Button press feedback
- Smooth transitions (200-300ms)

**No**: Heavy parallax, complex scroll animations, auto-playing carousels

## Cultural Design Elements
- Subtle red accent (Chinese prosperity) balanced with professional blues/grays
- Optional: Thin decorative lines inspired by Chinese calligraphy
- Thai-friendly rounded, approachable shapes
- Balance formality (B2B) with warmth (service industry)

This design creates a professional, trustworthy landing page that clearly communicates value to Thai hotel operators while demonstrating deep Chinese market expertise.