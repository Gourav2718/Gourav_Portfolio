# Gourav Mahajan Portfolio

A portfolio website with a pixel name animation and pinned sections for exploring projects and experience.

## Features

- Pixel name animation that scatters on scroll
- Pinned stages with dot navigation and slash commands
- About, Experience, Skills, Projects, and Contact sections
- Read-only project showcase and experience timeline
- Contact form with server-side validation and rate limiting

## Tech Stack

Next.js App Router, React, JavaScript, Tailwind CSS, and Resend.

## Getting Started

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Environment Variables

Create a `.env.local` file with these variable names:

```env
RESEND_API_KEY=
CONTACT_FROM_EMAIL=
CONTACT_TO_EMAIL=
```

Keep actual values private and out of version control.

## Project Structure

- `app/` contains the layout, page, styles, and API routes.
- `components/` contains the portfolio sections and interactive UI.
- `data/` contains profile, project, and experience data.
- `lib/` contains navigation, email formatting, and rate limiting helpers.
- `public/` contains static assets.
