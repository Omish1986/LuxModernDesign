# Atelier - Luxury Interior Design & Architecture Studio Website

## Overview
A premium, modern luxury interior design & architecture website showcasing high-quality projects, services, company story, and contact functionality. Built with React, TypeScript, Framer Motion, and Express.

## Tech Stack
- **Frontend**: React 18, TypeScript, Tailwind CSS, Framer Motion
- **Backend**: Express.js, Node.js
- **Styling**: Tailwind CSS with custom luxury design tokens
- **Animation**: Framer Motion for scroll-triggered animations
- **State Management**: TanStack Query (React Query)
- **Forms**: React Hook Form with Zod validation
- **Routing**: Wouter

## Project Structure
```
client/
├── src/
│   ├── components/           # React components
│   │   ├── ui/              # Shadcn UI components
│   │   ├── navigation.tsx   # Main navigation with theme toggle
│   │   ├── hero-section.tsx # Full-screen parallax hero
│   │   ├── about-section.tsx
│   │   ├── services-section.tsx
│   │   ├── projects-section.tsx
│   │   ├── testimonials-section.tsx
│   │   ├── process-section.tsx
│   │   ├── contact-section.tsx
│   │   ├── footer.tsx
│   │   └── before-after-slider.tsx
│   ├── pages/
│   │   ├── home.tsx         # Main landing page
│   │   ├── project-detail.tsx # Individual project case study
│   │   └── not-found.tsx
│   ├── lib/
│   │   ├── animation.ts     # Framer Motion variants
│   │   ├── theme-provider.tsx # Dark/light mode
│   │   ├── queryClient.ts
│   │   └── utils.ts
│   ├── hooks/
│   ├── App.tsx
│   └── index.css            # Tailwind + custom CSS
server/
├── routes.ts                # API endpoints
├── storage.ts               # In-memory storage
└── index.ts
shared/
└── schema.ts                # Zod schemas & TypeScript types
```

## Key Features
1. **Hero Section**: Full-screen parallax image with smooth animations
2. **About Section**: Side-by-side layout with founder info
3. **Services**: 5 animated service cards with glass hover effects
4. **Projects Portfolio**: Masonry grid with category filters (Modern/Minimal/Commercial/Residential)
5. **Project Detail Pages**: Full gallery, before/after slider, materials, project story
6. **Testimonials**: Client quotes with ratings
7. **Process Timeline**: 5-step vertical timeline with scroll animation
8. **Contact Form**: Full form with service type, budget selection, validation
9. **Dark/Light Mode**: Theme toggle with system preference detection

## Color Palette
- **Primary White**: #ffffff, #f9f9f9
- **Charcoal Grey**: #1a1a1a (dark text)
- **Beige/Gold Accent**: #d4c8b4 (luxury accent)
- **Light/Dark mode support**

## Typography
- **Headings**: Playfair Display (serif)
- **Body**: Inter (sans-serif)
- **Display**: Cormorant Garamond (elegant italic)

## API Endpoints
- `POST /api/contact` - Submit contact inquiry
- `GET /api/contact` - List all inquiries (admin)
- `GET /api/contact/:id` - Get single inquiry
- `GET /api/health` - Health check

## Running the Project
The application runs on port 5000 with both frontend and backend served together.
- Development: `npm run dev`
- Build: `npm run build`

## User Preferences
- Modern, luxury aesthetic
- Smooth, professional animations (0.3-0.6s timing)
- Clean, minimal design with generous whitespace
- High-quality imagery with natural lighting
- Responsive design for all devices
