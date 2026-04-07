# Restaurant Website Technical Specification

## Component Inventory

### shadcn/ui Components (Built-in)
| Component | Purpose | Customization |
|-----------|---------|---------------|
| Button | CTAs, form submit | Custom colors (#ffc465 accent) |
| Card | Menu items, team members | Border styling, hover effects |
| Input | Form fields | Height 60px, grey background |
| Textarea | Special requests | Matching input styling |
| Select | Time, party size dropdowns | Custom styling |
| Label | Form labels | Uppercase, letter-spacing |
| Separator | Dividers | Color variations |

### Third-Party Registry Components
None required - all effects achievable with Framer Motion and custom CSS.

### Custom Components
| Component | Purpose | Location |
|-----------|---------|----------|
| ParallaxImage | Hero parallax effect | components/ParallaxImage.tsx |
| ScrollReveal | Scroll-triggered animations | components/ScrollReveal.tsx |
| MenuCard | Menu item with hover effects | components/MenuCard.tsx |
| TeamCard | Team member with overlay | components/TeamCard.tsx |
| ReservationForm | Booking form with validation | components/ReservationForm.tsx |
| TestimonialCarousel | Auto-advancing quotes | components/TestimonialCarousel.tsx |
| Navigation | Fixed nav with scroll behavior | components/Navigation.tsx |
| MobileMenu | Hamburger menu overlay | components/MobileMenu.tsx |

## Animation Implementation Table

| Animation | Library | Implementation Approach | Complexity |
|-----------|---------|------------------------|------------|
| Hero parallax (scale 1.0→1.1) | Framer Motion | useScroll + useTransform for scale | Medium |
| Hero load sequence (1700ms) | Framer Motion | staggerChildren with delays | Medium |
| slideInBottom (scroll) | Framer Motion | whileInView + initial/animate | Low |
| slideInRight (scroll) | Framer Motion | whileInView with x offset | Low |
| fadeIn (scroll) | Framer Motion | whileInView with opacity | Low |
| Menu card hover (scale + lift) | Framer Motion | whileHover with scale, y, shadow | Low |
| Team card overlay | Framer Motion | AnimatePresence for overlay | Medium |
| Testimonial carousel | Framer Motion | AnimatePresence + auto-advance | Medium |
| Button hover transitions | CSS | transition: all 0.4s | Low |
| Link color transitions | CSS | transition: color 0.2s | Low |
| Nav background on scroll | Framer Motion | useScroll + useMotionValueEvent | Medium |
| Mobile menu open/close | Framer Motion | AnimatePresence + slide animation | Medium |
| Form input focus | CSS | transition: border-color 0.2s | Low |

## Animation Library Choices

### Primary: Framer Motion
- React-native integration
- Declarative API with whileInView, whileHover
- Built-in AnimatePresence for mount/unmount
- useScroll and useTransform for parallax
- Excellent performance with GPU acceleration

### Secondary: CSS Transitions
- Simple hover states (buttons, links)
- Form input focus states
- Color and opacity transitions

## Project File Structure

```
app/
├── src/
│   ├── components/
│   │   ├── ui/                    # shadcn components
│   │   │   ├── button.tsx
│   │   │   ├── card.tsx
│   │   │   ├── input.tsx
│   │   │   ├── textarea.tsx
│   │   │   ├── select.tsx
│   │   │   ├── label.tsx
│   │   │   └── separator.tsx
│   │   ├── ParallaxImage.tsx      # Hero parallax effect
│   │   ├── ScrollReveal.tsx       # Scroll-triggered animations
│   │   ├── MenuCard.tsx           # Menu item card
│   │   ├── TeamCard.tsx           # Team member card
│   │   ├── ReservationForm.tsx    # Booking form
│   │   ├── TestimonialCarousel.tsx # Quote carousel
│   │   ├── Navigation.tsx         # Fixed navigation
│   │   └── MobileMenu.tsx         # Mobile hamburger menu
│   ├── sections/
│   │   ├── Hero.tsx               # Hero section
│   │   ├── MenuPreview.tsx        # Menu section
│   │   ├── About.tsx              # Story section
│   │   ├── Team.tsx               # Team section
│   │   ├── Reservations.tsx       # Booking section
│   │   ├── Testimonials.tsx       # Testimonials section
│   │   └── Footer.tsx             # Footer section
│   ├── hooks/
│   │   ├── useScrollProgress.ts   # Scroll position tracking
│   │   └── useMediaQuery.ts       # Responsive breakpoints
│   ├── lib/
│   │   └── utils.ts               # Utility functions
│   ├── types/
│   │   └── index.ts               # TypeScript types
│   ├── App.tsx                    # Main app component
│   ├── main.tsx                   # Entry point
│   └── index.css                  # Global styles + CSS variables
├── public/
│   └── images/                    # Downloaded/generated images
├── index.html
├── tailwind.config.ts
├── vite.config.ts
└── package.json
```

## Dependencies

### Core
- react
- react-dom
- typescript
- vite

### UI & Styling
- tailwindcss
- @radix-ui/* (via shadcn)
- class-variance-authority
- clsx
- tailwind-merge
- lucide-react

### Animation
- framer-motion

### Fonts
- @fontsource/cormorant (or Google Fonts CDN)
- @fontsource/montserrat (or Google Fonts CDN)

## CSS Variables Setup

```css
:root {
  --black: #000000;
  --white: #ffffff;
  --grey: #e4e4e4;
  --orange: #ffc465;
  --sand: #feb;
  --dark-green: #253627;
  --light-green: #59685b;
}
```

## Tailwind Config Extensions

```javascript
// tailwind.config.ts
{
  theme: {
    extend: {
      colors: {
        'primary-black': '#000000',
        'primary-white': '#ffffff',
        'grey': '#e4e4e4',
        'orange': '#ffc465',
        'sand': '#feb',
        'dark-green': '#253627',
        'light-green': '#59685b',
      },
      fontFamily: {
        'cormorant': ['Cormorant', 'serif'],
        'montserrat': ['Montserrat', 'sans-serif'],
      },
      transitionDuration: {
        '400': '400ms',
      },
    },
  },
}
```

## Performance Considerations

1. **Image Optimization**: Use WebP format, lazy loading
2. **Animation Performance**: 
   - Use transform and opacity only
   - Add will-change hints
   - Use GPU-accelerated properties
3. **Code Splitting**: Lazy load sections below fold
4. **Font Loading**: Use font-display: swap

## Accessibility

1. **Reduced Motion**: Respect prefers-reduced-motion
2. **Focus States**: Visible focus indicators
3. **ARIA Labels**: Proper labeling for interactive elements
4. **Color Contrast**: WCAG 2.1 AA compliance
5. **Keyboard Navigation**: Full keyboard accessibility
