# SP EAE Student Portfolio

A clean, static portfolio website built for GitHub Pages to showcase 3D projects, coding projects, and Raspberry Pi 4 hardware experiments for Singapore Polytechnic Early Admissions Exercise (EAE).

## How to Customize

1. Open `src/data/portfolio.ts`.
2. Update `PROFILE` with your real name, email, and GitHub URL.
3. Replace or add your own project screenshots in `src/assets/images/` and update the `PROJECTS` array with your real project links and descriptions.

## Publishing on GitHub Pages

1. Push this repository to GitHub on the `main` branch.
2. In your GitHub repository, go to **Settings → Pages**.
3. Under **Build and deployment → Source**, choose **GitHub Actions**.
4. The included workflow in `.github/workflows/deploy.yml` will build and publish the site automatically.
