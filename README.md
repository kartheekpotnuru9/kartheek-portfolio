# Kartheek Potnuru — Portfolio

A responsive personal portfolio built with React and Vite. Its section structure follows the supplied portfolio reference: introduction, skills, internships, featured projects, education, certifications, achievements and contact. All personal content is from Kartheek's resume.

## Run locally

Requires Node.js 18+ (20 or 22 LTS recommended).

```bash
npm install
npm run dev
```

Open the local URL printed by Vite. To test the production build:

```bash
npm run build
npm run preview
```

## Use your existing GitHub repository and Vercel URL

1. Back up the current repository; optionally create a backup branch.
2. Extract this ZIP. Replace the old project's files with the **contents** of the extracted folder (not an extra nested directory). Keep the existing hidden `.git` directory. Do not delete the GitHub repository or Vercel project.
3. Test locally using the commands above.
4. Commit deletions and new files in one commit, then push to your production branch (usually main).

```bash
git add -A
git commit -m "Redesign portfolio"
git push origin main
```

5. In your existing Vercel project, ensure Framework Preset is **Vite**, Root Directory points to the folder containing package.json, Build Command is `npm run build`, and Output Directory is `dist`.
6. Confirm the production deployment succeeds. Keep the existing domain: https://kartheek-portfolio-gamma.vercel.app/

If Vercel has a different production branch, push there instead. No new Vercel project is necessary.

## Customize

- `src/data.js`: profile, social links, internships, project details, and certificate links.
- `src/Component/Banner.jsx`: introduction and highlights.
- `src/Component/Skills.jsx`: skill icon cards.
- `src/Component/Education.jsx`: education.
- `src/Component/Achievements.jsx`: certifications and achievements.
- `src/index.css`: colors, layout, responsive styles.
- `public/Kartheek_Potnuru_Resume.pdf`: replace with your updated PDF (keep filename or update `src/data.js`).
- Profile photo: your supplied photo is included at `public/profile.webp`. To change it, replace the file or update the `photo` path in `src/data.js`.
- The project graphics illustrate workflows; they are not screenshots of the actual project interfaces.
- Contact form opens a prefilled draft in the visitor's default email app; no EmailJS account, payment, credentials, or backend is required. The visitor must send the message in their email app.

All project links and certificate URLs have been copied from the resume PDF. Their external availability and sharing permissions should be confirmed before publishing. Review the resume PDF for any personal information you do not wish to publish.
