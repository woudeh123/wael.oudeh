# CV drop point

Place your CV PDF here as:

    public/cv/wael-oudeh-cv.pdf

The "Download CV" button on the site links to `/cv/wael-oudeh-cv.pdf`.
Any new commit will publish the updated file — no code changes needed.

## Notes

- File name must match exactly: `wael-oudeh-cv.pdf` (lowercase, hyphens).
- Keep the file under ~2 MB for fast mobile downloads.
- If you rename it, also update `profile.cvPath` in
  `src/app/data/portfolio.data.ts`.
- This README file is served publicly under `/cv/README.md`. That is
  intentional — it does no harm and documents the drop point. Delete it
  if you prefer a cleaner public tree.
