# MaSanaa Wristwear

**Handcrafted Kenyan glass beadwork, full-grain cowhide cuffs, and quick-release watchstraps — storefront and interactive 3D customizer engineered for Nairobi's Kimathi Street studio.**

Built with React, TypeScript, Tailwind CSS v4, Three.js, and an Express production server, this web application pairs an editorial storefront with an interactive 3D & 2D beadwork design studio for commissioning bespoke pieces.

**Live Demo:** [https://masanaa.vercel.app/](https://masanaa.vercel.app/)

![MaSanaa Wristwear — Homepage Hero & Navigation](./docs/homepage-preview.png)

---

## Routes & Navigation

| Route | View | Description |
| --- | --- | --- |
| `/` | Home | Studio film hero, curated signature pieces, and Kenyan colour traditions palette |
| `/shop` | Shop | Filterable, searchable, and sortable collection catalogue with USD / KES toggle |
| `/products/:slug` | Product Detail | Multi-angle photo gallery, wrist/lug sizing selector, leather tones, and bag actions |
| `/customizer` | 3D Custom Studio | Interactive 2D bead loom painter + live Three.js 3D wrist preview & order export |
| `/how-it-works` | How It Works | Three-step Nairobi ordering timeline, materials provenance, and FAQ accordion |

---

## Key Features

### Editorial Storefront & Product Catalogue
- **Signature Lookbook & Heritage Showcase**: Studio film hero, signature Kenyan silhouettes (*Shanga*, *BoxBox*, *Loop*, *Loop-mini*, *Shield*, *Shield-mini*, *Beaded Watchstrap*, and *Plain Watchstrap*), and a scannable Kenyan colour traditions palette.
- **Filterable & Searchable Shop**: Filter by category (*Bracelets*, *Watchstraps*, *Statement*), search pieces in real time, sort by featured order or price, and toggle live display pricing between **USD ($)** and **KES**.
- **Single Product View & Multi-Angle Gallery**: High-resolution local product photography with angle navigation, wrist/lug sizing selectors, Kenyan leather tone swatches, and optional custom colour notes.

### Interactive 3D & 2D Beadwork Custom Studio
- **Live 3D Wrist & Hand Preview (Three.js)**: Interactive WebGL wrist preview built around an articulated GLTF hand model and tapered forearm, featuring instanced glass beads, dynamic leather tones, camera presets (*Full arm*, *Close-up*), auto-spin, and PNG snapshot export.
- **2D Loom Bead Canvas**: Precision pointer-based bead painting with **Brush**, **Flood Fill**, **Eyedropper Pick**, **Move/Pan**, horizontal **Mirror mode**, zoom (`1x`–`3x`), and a 60-step **Undo / Redo** stack (`Ctrl+Z` / `Ctrl+Shift+Z`, `B`, `F`, `I`).
- **Country Flags, Patterns & Pixel Lettering**: Instant national flag generators (Kenya, Tanzania, Uganda, Ethiopia, Ghana, Nigeria, Jamaica, Sweden, Japan, and more), procedural geometric patterns (*Stripes*, *Bands*, *Diagonal*, *Diamonds*, *Checks*), and a centered `5×3` bitmap font stamper for weaving names or dates directly into beads.
- **Per-Piece Draft Memory & Sizing**: Switch seamlessly between *Shanga*, *Leather Bracelet* (*Loop*, *Loop-mini*, *Shield*, *Shield-mini*), and *Beaded Watchstrap* across wrist sizes (`15`–`19.5 cm`) and bead row widths without losing work.

### Persistent Bag & Direct WhatsApp Ordering
- **Local Persistent Bag Drawer**: Add curated catalogue items or bespoke 3D Studio creations with bead-count summaries, swatch previews, quantity controls, Kimathi Street pickup vs. courier selection, and M-Pesa / Visa / Mastercard preferences.
- **Guided 3-Step Custom Order Flow**: Export your 2D pattern PNG (plus optional 3D snapshot), pick finished loop or DIY kit options for Shanga, and launch a pre-formatted WhatsApp studio order message (`+254 113 427101`).
- **Responsive Light & Dark Themes**: Persisted light/dark mode preference with high-contrast stone, espresso, crimson, emerald, and ochre colour tokens.

### Performance & Asset Optimization
- **Route-Level Code Splitting**: Secondary views—including the Three.js 3D Custom Studio—load lazily on demand so landing pages stay lightweight.
- **Compressed Media Delivery**: All product photography ships as stripped WebP + progressive JPEG pairs, hover/gallery images load on demand, hero and studio videos use fast-start H.264 encoding, and below-the-fold studio video initializes via `IntersectionObserver`.

---

## Tech Stack

| Layer | Technologies |
| --- | --- |
| **Frontend** | React 19, TypeScript, Vite |
| **Styling** | Tailwind CSS v4, custom CSS design tokens, `Bricolage Grotesque`, `DM Sans`, `JetBrains Mono` |
| **3D Graphics** | Three.js (`WebGLRenderer`, `InstancedMesh`, `OrbitControls`, `RoomEnvironment`, `GLTFLoader`) |
| **Icons & Media** | Lucide React, local optimized WebP/JPG product photography, fast-start MP4 video, SVG brand marks |
| **Backend** | Express 4, Node.js (`tsx` in development, bundled SPA + Node server in production) |

---

## Project Structure

```text
.
├── docs/
│   └── homepage-preview.png  # Storefront homepage showcase screenshot
├── public/
│   └── assets/
│       ├── brand/            # Wordmark SVGs, favicon, OpenGraph preview, payment badges
│       ├── media/            # Fast-start MP4 studio clips & WebP/JPG poster frames
│       └── products/         # Compressed WebP/JPG product & gallery photography
├── src/
│   ├── components/
│   │   ├── BagDrawer.tsx             # Slide-over shopping bag & WhatsApp checkout summary
│   │   ├── CraftAndFaq.tsx           # Order workflow timeline & FAQ accordion
│   │   ├── Footer.tsx                # Studio contacts, social channels, payment badges & credit
│   │   ├── HeroSection.tsx           # Full-bleed film hero & studio highlights
│   │   ├── Navbar.tsx                # Sticky navigation, dark/light toggle & bag trigger
│   │   ├── ProductCatalog.tsx        # Searchable, filterable & sortable shop grid
│   │   ├── ProductVisual.tsx         # WebP-first product media frame with on-hover loading
│   │   └── SocialAndPaymentIcons.tsx # Social icons & payment method badges
│   ├── customizer/
│   │   ├── BeadGridCanvas.tsx        # Interactive 2D bead loom canvas with flood fill & mirror
│   │   ├── PresetThumbnails.tsx      # Procedural flag & pattern preview thumbnails
│   │   ├── WristPreview3D.tsx        # Real-time Three.js 3D wrist preview & PNG snapshot
│   │   ├── customizerData.ts         # Studio specs, flags, patterns, 5×3 bitmap font & exports
│   │   └── handModelData.ts          # Embedded GLTF hand geometry decoder
│   ├── data/
│   │   └── masanaaData.ts            # Product catalog, bead colour meanings, FAQs & WhatsApp helper
│   ├── pages/
│   │   ├── CustomizerPage.tsx        # 3D Beadwork Studio workspace & 3-step order modal
│   │   ├── HomePage.tsx              # Lookbook homepage, routes helper & Kenyan beadwork showcase
│   │   ├── HowItWorksPage.tsx        # Process guide, material provenance & FAQ view
│   │   ├── ProductDetailPage.tsx     # Single product configurator & multi-angle gallery
│   │   └── ShopPage.tsx              # Storefront shop page wrapper
│   ├── types/
│   │   └── cart.ts                   # Shopping bag TypeScript interfaces
│   ├── App.tsx                       # Path routing, lazy chunks, theme & bag orchestration
│   ├── index.css                     # Tailwind CSS v4 setup, theme variables & bead ribbon CSS
│   └── main.tsx                      # React root mount
├── index.html                        # HTML shell, favicon, metadata & font preloads
├── server.ts                         # Express server (Vite middleware in dev, dist/ in prod)
├── vite.config.ts                    # Vite bundler configuration & vendor chunk splitting
├── tsconfig.json                     # TypeScript compiler configuration
└── package.json                      # Scripts & dependencies
```

---

## Getting Started

### Prerequisites
- **Node.js** `22+` (native TypeScript execution and `import.meta.dirname` support)
- **npm** `10+`

### 1. Install Dependencies
```bash
npm install
```

### 2. Environment Configuration
Copy `.env.example` to `.env` if you need to customize the server port or environment:
```bash
cp .env.example .env
```

Available variables:
- `PORT` — HTTP server port (defaults to `3000`)
- `NODE_ENV` — `development` or `production`
- `APP_URL` — Public application origin URL

### 3. Run Development Server
Starts the Express + Vite middleware server on `http://localhost:3000`:
```bash
npm run dev
```

### 4. Type-Check & Production Build
Run strict TypeScript type-checking and build the production bundle into `dist/`:
```bash
npm run lint
npm run build
```

### 5. Start Production Server
Serve the compiled `dist/` bundle via Express:
```bash
NODE_ENV=production npm start
```

---

## Credits

Designed and developed by **MULWA**.
