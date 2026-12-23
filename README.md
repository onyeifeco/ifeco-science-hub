# IFECO SCIENCE HUB (Version 1)

**Founder:** Dominic Ifeanyi Emmanuel  
**Slogan:** *Excellence through personalised learning.*  
**Contact:** [08137040702](tel:+2348137040702)

A modern, lightweight, mobile-responsive educational website built for Nigerian secondary school students from **JSS1 to JSS3** and **SS1 to SS3** using **Next.js (App Router)**, **TypeScript**, and **Tailwind CSS v4**.

## What Is Included in Version 1

1. **Homepage** — Editorial branding, hero section, JSS & SSS pathways, subject library preview, featured study notes, WAEC/NECO/JAMB spotlight, founder intro, and direct call action.
2. **Responsive Navigation & Footer** — Desktop navigation bar, mobile drawer menu, active route states, and multi-column footer with clickable phone link.
3. **JSS & SSS Class Sections** — `/classes` directory plus dedicated pages for `jss1`, `jss2`, `jss3`, `ss1`, `ss2`, and `ss3`.
4. **Subject Library** — `/subjects` with live search, level filter (JSS / SSS), category filter, and individual subject syllabus pages (`/subjects/[subjectSlug]`).
5. **Study Notes Library & Reader** — `/notes` filterable by class, subject, and keyword, with 18 curriculum-aligned study notes (`/notes/[classSlug]/[subjectSlug]/[noteSlug]`) featuring learning objectives, highlighted formulas, worked examples, key takeaways, previous/next links, and print-to-PDF support.
6. **WAEC, NECO & JAMB Preparation** — `/exams` hub and dedicated guides (`/exams/waec`, `/exams/neco`, `/exams/jamb`) with grading scales, subject combinations, common pitfalls, and linked study notes.
7. **About Us Page** — `/about` identifying **Dominic Ifeanyi Emmanuel** as founder, educational philosophy, and transparent roadmap.
8. **Contact Us Page** — `/contact` displaying `08137040702` as a clickable `tel:+2348137040702` telephone link, SMS link, and copy-number button.

## Architecture (Ready for Future Expansion)

```text
src/
├── config/site.ts          # Brand constants, founder, contact, navigation, roadmap
├── types/curriculum.ts     # Shared TypeScript interfaces + future extension seams
├── data/                   # Static curriculum datasets (swappable with DB/CMS later)
│   ├── classes.ts          # JSS1–JSS3 & SS1–SS3 definitions
│   ├── subjects.ts         # 16 Nigerian secondary school subjects
│   ├── study-notes.ts      # 18 complete study notes with worked examples
│   └── exams.ts            # WAEC, NECO, and JAMB guides
├── lib/curriculum.ts       # Data lookup helpers (clean API/DB swap boundary)
├── components/             # Reusable layout, UI, subject & notes components
└── app/                    # Next.js App Router pages (static pre-rendered)
```

### Adding Future Modules Without Rebuilding

- **Student Accounts & Progress Tracking:** Add an auth provider (e.g., Auth.js / Supabase / Clerk) and store completed `note.slug` records keyed by user ID.
- **CBT Practice:** Attach quiz banks to `StudyNote.futureMeta.cbtBankId` and add `/cbt` routes without altering existing `/notes` URLs.
- **Video Lessons:** Attach video IDs to `StudyNote.futureMeta.videoLessonId` and embed conditionally on the study note detail page.
- **Guided Discussions:** Add a moderated Q&A panel linked by `StudyNote.futureMeta.discussionTopicId` or `SubjectInfo.moduleId`.

## Local Development

```bash
npm install
npm run dev      # Start local dev server at http://localhost:3000
npm run lint     # Run ESLint checks
npm run build    # Create production build
npm run start    # Run production server locally
```

## Public Deployment

This Next.js app builds cleanly for public hosting on:
- **Vercel:** Push this repository to GitHub and import into [vercel.com](https://vercel.com) (zero configuration required).
- **Netlify / Cloudflare Pages:** Connect your GitHub repository with build command `npm run build`.
