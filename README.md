# FITBEGIN Fitness Website

## 1. Project Overview

FITBEGIN is a single-page, responsive landing page for a fitness club, recreated from reference screenshots. All content sits on one page, and the navigation scrolls smoothly between sections without opening separate pages.

Sections, in order: Navbar, Hero, Top Facilities, About Company, Services (with promotional banner), Our Trainers, Testimonials, Blog and Footer.

## 2. Technologies Used

| Purpose | Technology |
|---|---|
| Framework | Next.js (App Router) |
| Library | React.js |
| Language | JavaScript (JSX) |
| Styling | Plain CSS |
| Icons | Lucide React |
| Font | Exo, loaded with `next/font/google` |

## 3. Features

- Single-page layout with smooth anchor navigation
- Sticky navigation bar (Home, About, Services, Trainers, Blog, Contact)
- Responsive layout with breakpoints at 860px and 560px
- Hero with headline, statistics and artwork
- Six facility cards
- Four service cards and a promotional banner with a photo collage
- Four trainer cards and three testimonial cards
- Blog grid with category tags
- Footer with link columns and an email field (visual only)
- Smooth scrolling is turned off for users who prefer reduced motion

## 4. Project Structure

```
fitbegin/
├── app/
│   ├── globals.css     # All styles
│   ├── layout.jsx      # Root layout, font and page title
│   └── page.jsx        # All page sections and content
├── public/
│   └── img/            # Website images
├── crop.py             # One-off image preparation script, not used by the website
├── package.json        # Scripts and dependencies
└── README.md
```

`node_modules/`, `.next/` and `package-lock.json` are generated when you install and run the project.

Image names in `public/img`:

| Files | Used for |
|---|---|
| `hero.jpg` | Hero artwork |
| `about.jpg` | About Company |
| `s0`–`s3` | Service cards |
| `g0`–`g3` | Promotional banner |
| `t0`–`t3` | Trainers |
| `a0`–`a2` | Testimonial avatars |
| `b0`–`b2` | Blog |

## 5. Installation Instructions

Prerequisites: Node.js 20 or later (includes npm).

1. Download or clone the project.
2. Open a terminal in the folder that contains `package.json`:
   ```bash
   cd fitbegin
   ```
3. Install the dependencies:
   ```bash
   npm install
   ```

## 6. Development Command

```bash
npm run dev
```

Open http://localhost:3000 (or the address shown in the terminal). Press `Ctrl+C` to stop.

## 7. Build Command

```bash
npm run build
```

To preview the production build locally:

```bash
npm start
```

## 8. Deployment Instructions (Vercel)

### Option A: GitHub

1. Create a file named `.gitignore` in the project root containing:
   ```
   node_modules/
   .next/
   .env*
   .vercel
   ```
2. Push the project to a GitHub repository.
3. Sign in at https://vercel.com and choose **Add New → Project**.
4. Import the repository.
5. Confirm that the Framework Preset is **Next.js**. If `package.json` is in a subfolder, set **Root Directory** to that folder.
6. Click **Deploy**.

Later pushes to the production branch redeploy the site automatically.

### Option B: Vercel CLI

From the project root:

```bash
npx vercel
```

Follow the prompts, then publish to production:

```bash
npx vercel --prod
```

## 9. Dependencies

| Package | Version range | Purpose |
|---|---|---|
| `next` | ^15.1.0 | Framework |
| `react` | ^19.0.0 | UI library |
| `react-dom` | ^19.0.0 | Rendering React in the browser |
| `lucide-react` | ^0.468.0 | Icons |

## 10. Environment Configuration

No environment variables, API keys or database are required. An internet connection is needed to install packages and to download the Exo font during development and build.

## 11. Assumptions

- The reference screenshots did not show the navbar, so it was designed from the written description.
- The written brief ended partway through the testimonials, so the rest follows the screenshots.
- The banner uses four photos, as in the screenshot, although the brief mentions three.
- Footer text is copied from the reference screenshot.
- Buttons scroll to sections on the same page. **Membership** goes to the footer.

## 12. Known Limitations

- There is no backend. The **Notify** button does not submit or store email addresses.
- Blog links, footer links and social icons are placeholders.
- Some images come from screenshots and may look soft on large screens.
- The hero artwork and its "100% Guaranteed" card are a single image.
- The **Membership** button is hidden on screens 860px wide and below.
- The footer text describes car and concierge services and should be replaced with fitness content.
- Visual details may differ slightly from the reference design.
- No automated tests are included.
