# TriStar Group of Banana Companies — Corporate Website

A modern, responsive Next.js corporate website for TriStar Group of Banana Companies (a member of the JVA Group).

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Styling**: Tailwind CSS
- **Language**: TypeScript
- **Fonts**: Fraunces (display) + DM Sans (body) via Google Fonts

## Project Structure

```
tristar/
├── app/
│   ├── globals.css        # Global styles + Tailwind directives + font import
│   ├── layout.tsx         # Root layout with SEO metadata
│   └── page.tsx           # Main page — assembles all components
├── components/
│   ├── Navbar.tsx         # Sticky nav + mobile hamburger menu
│   ├── Hero.tsx           # Full-viewport hero with animated banana + stats
│   ├── Ticker.tsx         # Scrolling marquee strip
│   ├── About.tsx          # Two-column about section
│   ├── Services.tsx       # 4-card services grid
│   ├── Products.tsx       # Product cards on dark green background
│   ├── News.tsx           # Featured article + sidebar news list
│   └── Footer.tsx         # Full footer with brand, links, contact
├── tailwind.config.ts     # Tailwind theme with custom colors, fonts, animations
├── postcss.config.js
├── tsconfig.json
├── next.config.js
└── package.json
```

## Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Run development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### 3. Build for production

```bash
npm run build
npm start
```

## Design System

### Colors
- **Primary**: Green scale (`green-600` to `green-900`) — corporate agricultural
- **Accent**: Yellow/Gold (`yellow-400`) — star motif, CTAs, highlights
- **Neutral**: Slate scale for text and backgrounds

### Typography
- **Display font**: Fraunces — bold, serif, authoritative (headings, hero title)
- **Body font**: DM Sans — clean, modern (body text, nav, UI)

### Animations
- `animate-float` — hero banana element floating animation
- `animate-ticker` — horizontal scrolling ticker strip
- Hover lift on service cards (`hover:-translate-y-1.5`)
- Smooth hamburger menu open/close with CSS transforms

## Customization

### Adding real images
Replace emoji placeholders in `Hero.tsx`, `About.tsx`, `Products.tsx`, and `News.tsx`
with Next.js `<Image>` components:

```tsx
import Image from "next/image";

<Image
  src="/images/plantation.jpg"
  alt="TriStar plantation in Davao"
  fill
  className="object-cover"
  priority
/>
```

### Connecting to Supabase
Install Supabase client:
```bash
npm install @supabase/supabase-js
```

Create `lib/supabase.ts`:
```ts
import { createClient } from "@supabase/supabase-js";

export const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);
```

Then fetch news items in `News.tsx` using server components:
```tsx
import { supabase } from "@/lib/supabase";

const { data: news } = await supabase
  .from("news")
  .select("*")
  .order("published_at", { ascending: false })
  .limit(4);
```

### Environment variables
Create `.env.local`:
```
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key
```

## Accessibility
- Semantic HTML (`<nav>`, `<main>`, `<section>`, `<article>`, `<footer>`)
- ARIA labels on interactive elements
- `aria-labelledby` linking sections to headings
- `aria-hidden` on decorative elements
- Keyboard-navigable mobile menu
- Skip-to-content ready structure

## SEO
- `<title>` and `<meta description>` in `layout.tsx`
- OpenGraph tags for social sharing
- Semantic heading hierarchy (h1 → h2 → h3)
- Descriptive `alt` attributes on all images
