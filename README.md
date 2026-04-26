# Accredian Enterprise Page - Assignment Submission

A responsive partial clone of the Accredian Enterprise landing page built with Next.js App Router and Tailwind CSS.

## Live Demo

- Vercel URL: _Add your deployed link here after deployment_

## Repository

- GitHub URL: _Add your repository link here_

## Setup Instructions

1. Install dependencies:
   ```bash
   npm install
   ```
2. Run the project:
   ```bash
   npm run dev
   ```
3. Open [http://localhost:3000](http://localhost:3000).

## Approach Taken

- Built with **Next.js (App Router)** and **TypeScript**.
- Styled with **Tailwind CSS** using reusable section components.
- Implemented a clean one-page structure:
  - Sticky navbar with mobile menu
  - Hero section with stats
  - Services section
  - Process section
  - Testimonials section
  - Footer
- Added bonus **lead capture form**.
- Integrated form submission with **Next.js API route** at `src/app/api/lead/route.ts`.

## API Integration

- Endpoint: `POST /api/lead`
- Validates:
  - Required fields (name, email, company, teamSize)
  - Email format
- Returns success/error JSON response for form feedback.

## AI Usage Explanation

### Where AI Helped

- Generating the initial project scaffold and page section structure.
- Drafting reusable component patterns and content placeholders.
- Speeding up base layout and responsive class planning.

### What Was Improved Manually

- Refined component architecture and naming for maintainability.
- Adjusted spacing, typography, and section flow for cleaner UX.
- Added robust form handling states and API validation.
- Improved submission-focused README structure for evaluation criteria.

## Improvements With More Time

- Match visuals more closely to the source page (images/animations/brand assets).
- Add scroll spy active nav highlights and richer micro-interactions.
- Persist lead data to a real database (e.g., Supabase/PostgreSQL).
- Add automated tests (unit + integration + accessibility checks).
- Include CMS-driven content for easier updates.

## Deployment (Vercel)

1. Push this project to GitHub.
2. Import the repo in [Vercel](https://vercel.com/).
3. Deploy with default Next.js settings.
4. Update the **Live Demo** link above.
