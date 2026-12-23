# Shivalika Saini Portfolio

A responsive personal portfolio for Shivalika Saini, featuring her education, skills, projects, certifications, research publication, awards, and business venture experience.

## Features

- Responsive portfolio sections for profile, about, education, skills, projects, certificates, research, and contact
- Project filtering by full-stack, interactive, and venture categories
- Interactive Wanderlust and Simon Says project previews
- Certificate and research document previews
- Contact form with server-side validation and optional Resend email delivery
- Dark navy and purple visual theme

## Featured Work

- **Wanderlust – Travel Booking Website:** Full-stack property listing, authentication, wishlist, and booking application built with React, Node.js, Express.js, MongoDB, and SQL.
- **Simon Says – Memory-Based Game:** Interactive colour-sequence memory game built with HTML and CSS.
- **Aura Unlimited – LPU:** COO experience for an oversized streetwear venture, including operations and sales of 56 T-shirts.
- **Research:** Published *Operational Excellence Through Nestlé's Embedded Values* in JETIR.

## Tech Stack

- React 19
- TypeScript
- Vite 8
- Tailwind CSS 4
- Express.js
- Node.js
- Lucide React
- Resend API for optional contact email delivery

## Getting Started

### Prerequisites

- Node.js 20 or newer
- npm

### Installation

```bash
npm install
cp .env.example .env
npm run dev
```

The development site is available at `http://localhost:3000`.

## Deployment

The project is configured for Vercel's Vite build, which publishes the `dist` directory. Vercel builds use root-relative asset URLs; the `/Portfolio/` base is retained for GitHub Pages deployments.

## Environment Variables

Copy `.env.example` to `.env` and configure the values needed by the contact form:

```text
PORT=3000
RESEND_API_KEY=your_resend_api_key
CONTACT_TO_EMAIL=shivalika235saini@gmail.com
CONTACT_FROM_EMAIL=Portfolio Contact <onboarding@resend.dev>
```

The contact form also stores submissions locally in `data/contact_messages.json`. Resend delivery is optional; if no API key is configured, messages are still saved locally.

## Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite and Express development server |
| `npm run build` | Create a production build in `dist` |
| `npm run preview` | Preview the production build |
| `npm run lint` | Run TypeScript type checking |
| `npm start` | Start the production server |

## Project Structure

```text
src/
  components/  Reusable portfolio UI components
  data/        Portfolio content and profile data
  App.tsx      Main application layout
  main.tsx     React entry point
public/        Static public assets
server.ts      Express server and contact API
```

## Contact

- **Email:** [shivalika235saini@gmail.com](mailto:shivalika235saini@gmail.com)
- **LinkedIn:** [linkedin.com/in/shivalika-saini-621982394](https://linkedin.com/in/shivalika-saini-621982394)
- **GitHub:** [github.com/shivalika235sainii](https://github.com/shivalika235sainii)
