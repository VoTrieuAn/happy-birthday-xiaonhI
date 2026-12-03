# DESIGN.md — Cosmic Sagittarius & Warm Glow

## Visual World
**Cosmic Sagittarius & Warm Glow**: A deep starry night sky inspired by the Sagittarius constellation (♐) paired with warm candlelight, golden starlight, and celebratory coral/peach accents.

## Color Palette
- **Background Deep:** `#0B0D21` (deep midnight indigo)
- **Background Surface:** `#16193B` / `rgba(22, 25, 59, 0.72)` with subtle glass border `rgba(255, 255, 255, 0.12)`
- **Primary Accent (Starlight Gold):** `#FBBF24` (warm gold)
- **Secondary Accent (Sagittarius Flame / Coral Rose):** `#FB7185` / `#F97316`
- **Text Primary:** `#FEFCE8` (warm cream white)
- **Text Secondary:** `#E2D9F3` (soft lavender)
- **Text Muted:** `#A5B4FC`

## Typography
- **Display / Script (Vietnamese-ready):** `'Dancing Script', cursive` for romantic/celebratory titles and signatures.
- **UI & Body (Vietnamese-ready):** `'Be Vietnam Pro', system-ui, sans-serif` for crisp readability across mobile, tablet, and desktop.

## Layout & Responsive Rules
- **Mobile-first:** Single-column layout, generous breathing room, `overflow-x-hidden`, touch targets >= `44x44px`.
- **Tablet (`sm`/`md`):** 2-column memory grid, balanced vertical rhythm.
- **Desktop (`lg`/`xl`):** Centered `max-w-5xl` / `max-w-6xl` containers, 3-column memory grid, subtle hover states.
- **Motion:** Respect `prefers-reduced-motion`, keep particle counts lighter on small screens.
