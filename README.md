# Mahesh R. Dudhe — Developer Portfolio

A responsive, dark-first developer portfolio built with React, TypeScript, Vite, Tailwind CSS, Framer Motion, and Lucide React. It is a static site and can be hosted for free on GitHub Pages.

## Run locally

```bash
npm install
npm run dev
```

## Build for production

```bash
npm run build
npm run preview
```

## Personalise before publishing

1. Open `src/config.ts`.
2. Replace `github` with your real GitHub profile URL.
3. Review the project descriptions and metrics in `src/App.tsx`.
4. Replace `public/resume.pdf` with the latest resume whenever it changes.

The resume supplied for this portfolio is included as `public/resume.pdf`.

## Deploy to GitHub Pages

1. Create a GitHub repository, for example `mahesh-dudhe-portfolio`.
2. Push the contents of this folder to the repository's `main` branch.
3. In GitHub, open **Settings → Pages**.
4. Under **Build and deployment**, choose **GitHub Actions** as the source.
5. The workflow in `.github/workflows/deploy.yml` builds and deploys the site after each push to `main`.
6. Your site will be available at `https://<your-github-username>.github.io/<repository-name>/`.

Vite is configured with a relative base path (`./`) so assets work on a GitHub project page without needing to edit the configuration.

## Included sections

- Hero and social links
- About and education
- TCS professional experience
- Technology toolkit
- Selected engineering projects
- Achievements and certifications
- Contact section

## Notes

- No backend, database, paid API, or server is required.
- The GitHub URL is intentionally a placeholder until the correct profile is supplied.
- Google Fonts are used for typography when internet access is available; the site remains usable with system fallbacks.
- No fake testimonials, GitHub activity figures, or unverified repository links are displayed.
