## UI & Color System ("Cinematic Premium")

This project supports both **Dark Mode (default)** and **Light Mode**. 
Never hardcode hex colors directly in components. Always use semantic CSS variables / Tailwind design tokens defined below so themes switch seamlessly.

### 1. Color Tokens

| Token / Role | Dark Mode (Default) | Light Mode | Usage Notes |
| :--- | :--- | :--- | :--- |
| `--bg-primary` | `#0F1115` | `#F4F5F7` | Main page background. Avoid pure `#000000` or `#FFFFFF`. |
| `--bg-surface` | `#181B22` | `#FFFFFF` | Cards, modals, dropdowns, header, sidebar. |
| `--bg-surface-hover` | `#222630` | `#E9ECEF` | Hover states for interactive cards, list rows, and buttons. |
| `--border-subtle` | `rgba(255, 255, 255, 0.08)` | `rgba(15, 17, 21, 0.08)` | Hairline dividers, card borders, input outlines. |
| `--text-primary` | `#F3F4F6` | `#111827` | Series titles, headings, primary body copy. |
| `--text-secondary` | `#9CA3AF` | `#4B5563` | Release year, episode count, genres, metadata. |
| `--text-muted` | `#6B7280` | `#9CA3AF` | Placeholders, disabled labels, timestamps. |
| `--accent-primary` | `#E50914` | `#D90429` | Primary CTAs ("Watch", "Add to List"), active tabs/filters. |
| `--accent-primary-hover` | `#F40612` | `#B80022` | Hover state for primary CTA buttons. |
| `--accent-rating` | `#F59E0B` | `#D97706` | Star icons, IMDb/TMDb rating badges (slightly darker in Light Mode for contrast). |

### 2. Semantic Status Badges (Series Lifecycle)
Use soft translucent backgrounds (`15%` opacity in dark mode, `12%` in light mode) paired with high-contrast text:
- **Ongoing / Airing:** Text `#22C55E` (Dark) / `#15803D` (Light), Bg `rgba(34, 197, 94, 0.15)`
- **Ended / Completed:** Text `#94A3B8` (Dark) / `#475569` (Light), Bg `rgba(100, 116, 139, 0.15)`
- **Canceled:** Text `#F87171` (Dark) / `#B91C1C` (Light), Bg `rgba(239, 68, 68, 0.15)`

### 3. Poster & Card Rules (Critical for Media Catalogs)
- **Card Elevation:** In Dark Mode, rely on surface contrast (`#181B22` on `#0F1115`) + `--border-subtle`. In Light Mode, add a subtle shadow (`0 2px 8px rgba(15, 17, 21, 0.06)`) to `--bg-surface` cards so light-colored posters don't bleed into the background.
- **Poster Text Scrim:** Whenever text, ratings, or badges are overlaid directly on top of a poster image, **always** apply a bottom-up dark gradient overlay (`linear-gradient(to top, rgba(15, 17, 21, 0.92) 0%, rgba(15, 17, 21, 0.4) 50%, transparent 100%)`) and keep overlaid text white (`#F3F4F6`) regardless of the active theme.
- **Aspect Ratio:** Enforce consistent `aspect-[2/3]` for vertical series posters with `object-cover` and subtle `rounded-lg` (`8px`) corners.

### 4. Implementation Rules for Claude
1. Define all tokens in the root stylesheet (`:root` for Light Mode or `[data-theme="dark"]` / `.dark` class — default to Dark Mode on initial load if no user preference is saved).
2. Ensure WCAG AA contrast (`>= 4.5:1`) for all `--text-primary` and `--text-secondary` pairings.
3. Never use pure black (`#000000`) for surfaces or pure white (`#FFFFFF`) for text in Dark Mode.