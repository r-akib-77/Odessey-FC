# 🌌 Odyssey FC — Digital Club Hub

Welcome to the official frontend portal framework for **Odyssey FC**. This application delivers a premium, highly responsive dark-aesthetic user interface designed to bridge fans, players, and corporate partners. Built with cutting-edge React architectures, it provides fluid motion design alongside clean backend control panels.

**Topics:** `football` · `nextjs` · `react` · `typescript` · `tailwindcss` · `framer-motion` · `cloudflare-pages` · `cloudflare-d1` · `admin-dashboard` · `sports-website` · `web-app` · `edge-runtime`

---

## 🗺️ Platform Blueprint

The portal splits into a public fan-facing surface, a backoffice for club staff, and an edge API layer that talks to Cloudflare D1 for structured data and S3-compatible storage for media.

```mermaid
flowchart TD
    subgraph Clients["Clients"]
        Fans["Fans & Visitors"]
        Admins["Club Admins"]
    end

    subgraph App["Next.js App Router · Cloudflare Pages"]
        subgraph Public["Public Portal"]
            Home["/ · Club Homepage"]
            SquadHub["/squad-hub/boys · /girls"]
            NewsHub["/news · Media Hub"]
            Article["/news/[slug] · Article View"]
            ClubPages["/management · /play-vs · /give-trials"]
            Legal["/privacy · /terms"]
        end
        subgraph Backoffice["Backoffice"]
            Login["/admin/login"]
            Dashboard["/admin · Press Release Desk"]
            RosterAdmin["/admin/edit-odyssey-players"]
        end
        subgraph APILayer["API Routes · edge runtime"]
            AuthAPI["/api/auth/login · /logout"]
            NewsAPI["/api/news"]
            PlayersAPI["/api/players · /[id]"]
            AdminNewsAPI["/api/admin/news · /[id]"]
            UploadAPI["/api/admin/upload"]
        end
    end

    subgraph Storage["Storage Layer"]
        D1[("Cloudflare D1<br/>news · players")]
        Bucket[("S3-compatible<br/>media bucket")]
    end

    Fans --> Home & SquadHub & NewsHub & ClubPages & Legal
    NewsHub --> Article
    Admins --> Login
    Login --> AuthAPI
    AuthAPI --> Dashboard
    Dashboard --> AdminNewsAPI
    Dashboard --> UploadAPI
    RosterAdmin --> PlayersAPI
    SquadHub --> PlayersAPI
    NewsHub --> NewsAPI
    Article --> NewsAPI
    PlayersAPI --> D1
    NewsAPI --> D1
    AdminNewsAPI --> D1
    UploadAPI --> Bucket
```

---

## 🚀 Key Feature Frameworks

### ⚽ 1. First-Team Squad Hub

- **Fluid Filter Arrays:** Instantly query roster segments (Forwards, Midfielders, Defenders, Goalkeepers) powered by unified state layouts.
- **Layout-Aware Transitions:** Leverages Framer Motion's `AnimatePresence` and `layout="position"` profiles to shift card positions cleanly during filter adjustments without breaking viewport layouts.
- **Smart Render Safety:** Bypasses post-render cascading effect cycles by safely computing active state values inside the render tree.

```mermaid
flowchart LR
    Pick["Fan selects a position filter"] --> State["Active filter computed in the render tree"]
    State --> Match{"Player in the selected group?"}
    Match -- yes --> Enter["Card re-flows with layout=position"]
    Match -- no --> Exit["AnimatePresence exit animation"]
    Enter --> Grid["Grid settles without viewport jumps"]
    Exit --> Grid
```

### 🏆 2. Championship & Sponsorship News Engine

- **Asynchronous [slug] Router:** Fully integrated into the Next.js App Router framework using asynchronous `params` Promise compilation blocks.
- **Mobile-Optimized Assets:** Implements Next.js `<Image>` containers configured with proportional `sizes` layouts to prevent viewport bleeding on phones.
- **SEO-Friendly Architecture:** Automates readable path links from clean dataset inputs.

### 🔒 3. Backoffice Admin Workspace Panel

- **Dynamic Form Actions:** Interactive dashboard allowing administrators to easily generate new press releases on the fly.
- **Automated Slug Sanitizer:** Client-side regular expression formatter that handles spaces, special characters, and uppercase structures to auto-generate legal URLs in real-time.
- **Frontend Media Stream Previews:** Implements sandbox `URL.createObjectURL()` browser bindings to render immediate, lightweight image uploads completely on the client side without clunky server requirements.

Access is gated behind a JWT session:

```mermaid
flowchart LR
    Visit["Admin opens /admin"] --> Session{"Valid session?"}
    Session -- yes --> Desk["Press Release Desk"]
    Session -- no --> LoginPage["/admin/login"]
    LoginPage --> Auth["POST /api/auth/login"]
    Auth --> JWT["Signed JWT session · jose"]
    JWT --> Desk
    Desk --> Logout["POST /api/auth/logout"]
    Logout --> LoginPage
```

Publishing a press release, end to end:

```mermaid
sequenceDiagram
    autonumber
    actor Admin
    participant Form as /admin form
    participant Slug as Slug sanitizer
    participant Blob as Blob preview
    participant Upload as /api/admin/upload
    participant API as /api/admin/news
    participant DB as D1 · news
    participant Page as /news/[slug]

    Admin->>Form: write title, category, body
    Form->>Slug: title changes
    Slug-->>Form: kebab-case slug in real time
    Admin->>Form: attach cover image
    Form->>Blob: URL.createObjectURL(file)
    Blob-->>Admin: instant local preview
    Admin->>Form: submit
    Form->>Upload: POST image
    Upload-->>Form: hosted media URL
    Form->>API: POST article payload
    API->>DB: INSERT news row
    DB-->>Page: article served at /news/{slug}
```

---

## 🛠️ Tech Stack & Dependencies

![Next.js](https://img.shields.io/badge/Next.js_16-000000?style=for-the-badge&logo=nextdotjs&logoColor=white)
![React](https://img.shields.io/badge/React_19-149ECA?style=for-the-badge&logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)
![Framer Motion](https://img.shields.io/badge/Framer_Motion-0055FF?style=for-the-badge&logo=framer&logoColor=white)
![Cloudflare D1](https://img.shields.io/badge/Cloudflare_D1-F38020?style=for-the-badge&logo=cloudflare&logoColor=white)
![Cloudflare Pages](https://img.shields.io/badge/Cloudflare_Pages-F38020?style=for-the-badge&logo=cloudflare&logoColor=white)
![JWT](https://img.shields.io/badge/JWT-jose-000000?style=for-the-badge&logo=jsonwebtokens&logoColor=white)

| Layer | Technology |
| --- | --- |
| 🖥️ **Framework** | Next.js 16 (App Router, Server & Client Components) |
| 🎨 **Styling** | Tailwind CSS v4 + Tailwind Typography (`prose`) |
| 🎞️ **Animation** | Framer Motion (spring physics, stagger hooks, `AnimatePresence`) |
| 🧩 **Icons** | Lucide React |
| 🗄️ **Data** | Cloudflare D1 (`news`, `players` tables in `schema.sql`) |
| 🖼️ **Media** | S3-compatible object storage (AWS SDK → Cloudflare R2) |
| 🔐 **Auth** | JWT sessions signed with `jose` |
| ☁️ **Deployment** | Cloudflare Pages via `@cloudflare/next-on-pages` |

```text
src/
├── app/
│   ├── page.tsx                  # Club Homepage / Landing interface
│   ├── layout.tsx                # Global Shell (Providers, Fonts, Header & Footer)
│   ├── globals.css               # Tailwind core & ambient background glow
│   ├── not-found.tsx             # Custom 404 fallback screen
│   │
│   ├── news/                     # Core Media Hub
│   │   ├── page.tsx              # News grid list view with Featured banner
│   │   └── [slug]/
│   │       └── page.tsx          # Mobile-responsive single article view
│   │
│   ├── squad-hub/                # Interactive first-team roster filters
│   │   ├── boys/page.tsx         # Men's squad grid
│   │   └── girls/page.tsx        # Women's squad grid
│   │
│   ├── admin/                    # Backoffice workspace
│   │   ├── page.tsx              # Press Release Desk (create / delete articles)
│   │   ├── login/page.tsx        # Admin sign-in
│   │   └── edit-odyssey-players/  # Roster editor
│   │
│   ├── api/                      # Edge-runtime API routes
│   │   ├── auth/login · logout   # Session JWT in / out
│   │   ├── news/                 # Public news feed
│   │   ├── players/ · [id]/      # Roster data
│   │   └── admin/news/ · [id]/ · upload/   # Protected writes + media uploads
│   │
│   ├── give-trials/              # Recruitment / Trials registry pipeline
│   ├── management/               # Boardroom / Corporate structure pages
│   ├── play-vs/                  # Fixtures, Results & Matchday tracking
│   ├── privacy/                  # Privacy Policy documentation
│   └── terms/                    # Terms of Service documentation
│
├── components/                   # Shared UI components (Buttons, Cards, Inputs)
├── lib/                          # Shared configurations and context helpers
└── dummyData.ts                  # Central client-side data source of truth
```

---

## ⚡ Quick Start

**Prerequisites:** Node.js 20+ and npm (or Bun)

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the portal.

### 🔑 Environment

Copy `.example` to `.env.local` and fill in the values:

| Variable | Purpose |
| --- | --- |
| `ADMIN_USERNAME` · `ADMIN_PASSWORD` | Backoffice sign-in credentials |
| `JWT_SECRET` | Signs admin session tokens |
| `R2_S3_ENDPOINT` · `R2_ACCESS_KEY_ID` · `R2_SECRET_ACCESS_KEY` · `R2_BUCKET_NAME` · `R2_PUBLIC_URL` | Media uploads to R2 storage |
| `D1_DATABASE_ID` | Local D1 database (dev only) |

### 🧰 Scripts

| Command | Action |
| --- | --- |
| `npm run dev` | Start the dev server |
| `npm run build` | Production build |
| `npm run pages:build` | Cloudflare Pages bundle via `next-on-pages` |
| `npm run lint` | Run ESLint |

---

---

<div align="center">

## 📬 Contact

### Md. Rakibul Hasan

**Full-Stack Developer & Automation Builder** · Vertexora Solutions

[![Email](https://img.shields.io/badge/Email-rakibulhasanrakib2004%40gmail.com-EA4335?style=for-the-badge&logo=gmail&logoColor=white)](mailto:rakibulhasanrakib2004@gmail.com)
[![Portfolio](https://img.shields.io/badge/Portfolio-noobrakib.dpdns.org-0EA5E9?style=for-the-badge&logo=googlechrome&logoColor=white)](https://noobrakib.dpdns.org/)
[![GitHub](https://img.shields.io/badge/GitHub-r--akib--77-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/r-akib-77)
![Location](https://img.shields.io/badge/Location-Dhaka%2C_Bangladesh-F59E0B?style=for-the-badge&logo=googlemaps&logoColor=white)

</div>

---

<div align="center">

## 📄 License

[![MIT License](https://img.shields.io/badge/License-MIT-22C55E?style=for-the-badge&logo=opensourceinitiative&logoColor=white)](LICENSE)

Distributed under the **MIT License** · © 2026 Odyssey FC

</div>
