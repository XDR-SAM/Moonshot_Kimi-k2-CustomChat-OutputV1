# Wool Sneaker E-commerce Site - Design Style Guide

## Design Philosophy

### Visual Language
**"Natural Wool Meets Urban Tech"** - A sophisticated fusion of organic warmth and technological precision. The design embodies the intersection of nature's finest materials with modern urban functionality, creating a premium lifestyle brand that speaks to conscious consumers who value both comfort and innovation.

### Color Palette
**Primary Colors:**
- **Warm White** (#FEFCF8) - Pure, clean, representing the natural wool fiber
- **Oat** (#E8DCC0) - Warm, organic, embodying the natural wool tone
- **Mist Grey** (#B8B5AD) - Sophisticated, urban, representing technological precision

**Supporting Colors:**
- **Soft Charcoal** (#4A4A4A) - For text and subtle contrasts
- **Warm Beige** (#F5F0E8) - For backgrounds and gentle highlights
- **Subtle Sage** (#C8C5B8) - For accent elements and hover states

All colors maintain low saturation (under 50%) to create the soft, premium aesthetic that emphasizes the natural softness of wool.

### Typography
**Primary Font:** "Canela" - A sophisticated serif for headlines and brand elements
**Secondary Font:** "Suisse Int'l" - Clean, modern sans-serif for body text and UI elements
**Accent Font:** "Neue Haas Grotesk" - For technical specifications and product details

**Hierarchy:**
- H1: Canela, 48px, Warm Charcoal
- H2: Canela, 36px, Mist Grey
- H3: Suisse Int'l Medium, 24px, Soft Charcoal
- Body: Suisse Int'l Regular, 16px, Soft Charcoal
- Caption: Neue Haas Grotesk, 14px, Mist Grey

## Visual Effects & Styling

### Core Libraries Implementation
1. **Anime.js** - Smooth micro-interactions and page transitions
2. **ECharts.js** - Data visualization for sustainability metrics
3. **Pixi.js** - Hero section particle effects representing wool fibers
4. **Shader-park** - Background gradient animations
5. **Splitting.js** - Text reveal animations
6. **Typed.js** - Typewriter effect for brand messaging
7. **Splide.js** - Product image carousels

### Animation Strategy
**Micro-interactions:**
- Gentle hover states with 3D tilt effects on product cards
- Color morphing on buttons (Oat to Mist Grey transition)
- Subtle scale transforms (1.0 to 1.02) on image hover
- Smooth fade-in animations for content sections

**Page Transitions:**
- Fade-through-white transitions between pages
- Staggered content reveals using Splitting.js
- Particle system effects in hero sections

### Header Effects
**Navigation Bar:**
- Semi-transparent background with backdrop blur
- Gentle shadow on scroll
- Smooth color transitions on hover
- Fixed positioning with slide-up animation

**Hero Section:**
- Animated wool fiber particles using Pixi.js
- Gradient background with subtle movement
- Typewriter effect for main headline
- Floating product images with parallax

### Background Treatments
**Consistent Background:** Soft gradient from Warm White to Oat, maintained across all pages with subtle animated noise texture.

**Section Differentiation:**
- Geometric overlay patterns in Mist Grey
- Subtle wool texture overlays at 5% opacity
- Clean section dividers using negative space

### Interactive Elements
**Buttons:**
- Primary: Oat background, Warm Charcoal text, Mist Grey border
- Hover: Mist Grey background with gentle glow effect
- Active: Slight scale down (0.98) with color shift

**Product Cards:**
- Clean white backgrounds with subtle shadows
- Hover: Lift effect with expanded shadow
- Image zoom on hover (1.0 to 1.1 scale)
- Color-coded borders for different wool types

**Form Elements:**
- Minimalist design with Mist Grey borders
- Focus states with Oat accent color
- Smooth transition animations
- Custom checkbox and radio button designs

### Data Visualization
**Color Scheme for Charts:**
- Primary: Oat (#E8DCC0)
- Secondary: Mist Grey (#B8B5AD)
- Accent: Subtle Sage (#C8C5B8)
- Background: Transparent with subtle grid lines

**Chart Types:**
- Sustainability metrics using ECharts
- Material composition pie charts
- Temperature regulation line graphs
- Moisture wicking performance bars

### Mobile Responsiveness
**Breakpoints:**
- Mobile: 320px - 768px
- Tablet: 768px - 1024px
- Desktop: 1024px+

**Mobile Adaptations:**
- Simplified animations for performance
- Touch-friendly button sizes (44px minimum)
- Optimized image loading
- Gesture-based navigation

### Accessibility Features
- High contrast ratios (4.5:1 minimum)
- Focus indicators for keyboard navigation
- Alt text for all images
- ARIA labels for interactive elements
- Reduced motion preferences respected

This design system creates a cohesive, premium experience that perfectly balances natural warmth with technological sophistication, embodying the essence of "natural wool meets urban tech."