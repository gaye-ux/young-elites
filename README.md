# Young Elites of Nyanga Bantang Ward

A modern website for a youth-led volunteer organisation based in Nyanga Bantang Ward, Niani District, Central River Region (CRR) North, The Gambia.

## Tech Stack

- **Framework:** Next.js 16 (App Router) + TypeScript
- **Styling:** Tailwind CSS 4 + shadcn/ui components
- **Database:** PostgreSQL + Prisma 7
- **Auth:** Auth.js (NextAuth v5) — Credentials provider
- **Forms:** React Hook Form + Zod
- **Toast:** Sonner
- **Icons:** Lucide React

## Getting Started

### Prerequisites

- Node.js 20.9+
- PostgreSQL database

### Setup

1. **Clone and install dependencies**

```bash
npm install
```

2. **Set up environment variables**

Copy `.env.example` to `.env` and fill in your values:

```env
DATABASE_URL="postgresql://USER:PASSWORD@HOST:PORT/DATABASE?schema=public"
NEXTAUTH_SECRET="generate-a-random-secret"
NEXTAUTH_URL="http://localhost:3000"
# Optional: enables remote image uploads to Vercel Blob.
# Create a blob store and copy its token from https://vercel.com/docs/storage/blob
BLOB_READ_WRITE_TOKEN=""
```

> **Image uploads:** By default images are stored locally in `public/uploads` (development only —
> these are served directly and won't persist on Vercel). To upload to Vercel Blob, create a blob store,
> set `BLOB_READ_WRITE_TOKEN` in your environment, and restart the dev server.

3. **Generate Prisma client and run migrations**

```bash
npx prisma migrate dev --name init
```

4. **Seed the database**

```bash
npm run seed
```

This creates:
- Admin user: `admin@youngelites.org` / `admin123`
- Executives: Ngai Tunkara (President), Mot Gai (Vice President)
- Site configuration entries

5. **Start development server**

```bash
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000).

### Admin Panel

Access the admin panel at `/admin` and log in with:
- Email: `admin@youngelites.org`
- Password: `admin123`

## Project Structure

```
├── app/
│   ├── (public)/          # Public-facing pages
│   │   ├── about/         # About page
│   │   ├── contact/       # Contact form
│   │   ├── events/        # Events listing + detail
│   │   ├── executives/    # Team listing
│   │   ├── gallery/       # Photo gallery
│   │   ├── get-involved/  # Volunteer registration
│   │   └── page.tsx       # Home page
│   ├── admin/             # Protected admin panel
│   │   ├── (auth)/login/  # Login page
│   │   └── (dashboard)/   # Dashboard, Events, Executives, Gallery, Settings
│   └── api/               # REST API routes
├── components/
│   ├── ui/                # Reusable UI components
│   ├── admin-nav.tsx      # Admin sidebar
│   ├── image-upload.tsx   # Image upload (click / drag-drop / camera)
│   ├── navbar.tsx         # Public navbar
│   ├── footer.tsx         # Site footer
│   └── theme-provider.tsx # Dark/light mode
├── lib/
│   ├── auth.ts            # Auth.js configuration
│   ├── prisma.ts          # Prisma client
│   └── utils.ts           # Utility functions
├── prisma/
│   ├── schema.prisma      # Database schema
│   └── seed.ts            # Seed script
└── types/                 # TypeScript type declarations
```

## API Routes

| Route | Method | Description | Auth |
|-------|--------|-------------|------|
| `/api/events` | GET | List all events | No |
| `/api/events` | POST | Create event | Yes |
| `/api/events/[id]` | GET/PUT/DELETE | Single event CRUD | PUT/DELETE |
| `/api/executives` | GET | List all executives | No |
| `/api/executives` | POST | Create executive | Yes |
| `/api/executives/[id]` | GET/PUT/DELETE | Single executive CRUD | PUT/DELETE |
| `/api/executives/reorder` | PUT | Reorder executives | Yes |
| `/api/settings` | GET/PUT | Site settings | PUT |
| `/api/contact` | POST | Contact form | No |
| `/api/media` | GET/POST | Gallery media | POST |
| `/api/media/[id]` | DELETE | Remove gallery media | Yes |
| `/api/upload` | POST | File upload | Yes |
