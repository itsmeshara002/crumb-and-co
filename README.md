CRUMB & CO. — Bakery Website

A responsive, static bakery website built using HTML and CSS. CRUMB & CO. showcases a bakery brand through a clean design, appealing visuals, and organized content.

Live Website: https://crumb-and-co-one.vercel.app

GitHub Repository: https://github.com/itsmeshara002/crumb-and-co

Project Overview

CRUMB & CO. is a simple bakery website designed to present a bakery brand and its products through a user-friendly and responsive layout.

Technologies Used
HTML5
CSS3
Node.js (build and validation scripts)
Git and GitHub
GitHub Actions
Vercel
Project Structure
index.html — Main website content
style.css — Website styling and responsive layout
scripts/check.js — Validates HTML structure, metadata, image alt attributes, and CSS
scripts/build.js — Builds the static website into the dist/ directory
scripts/vercel-ignore.js — Controls which Git branches trigger Vercel builds
.github/workflows/ci.yml — GitHub Actions CI workflow
vercel.json — Vercel deployment configuration
Git Branch Structure

This project follows the required three-branch Git workflow:

main — Production branch connected to Vercel.
develop — Integration and testing branch.
dev/itsmeshara002 — Personal development branch.
Pull Request Workflow
dev/itsmeshara002 → develop
CI checks run and validate the project.
After successful checks and review, changes are merged into develop.
develop → main through a second Pull Request.
Merging into main triggers the production deployment on Vercel.
Continuous Integration (CI)

GitHub Actions automatically runs checks on:

Pull Requests targeting develop.
Pushes and updates on develop.

The CI workflow performs the following tasks:

Installs project dependencies using npm ci.
Checks website metadata and HTML structure.
Validates image alt attributes.
Checks CSS presence.
Runs the production build.

A successful workflow confirms that the website passes the configured checks and builds correctly.

Continuous Deployment (CD)

Vercel handles the production deployment.

Deployment configuration:

Framework Preset: Other
Build Command: npm run build
Output Directory: dist
Install Command: npm ci
Production Branch: main
Ignored Build Step: node scripts/vercel-ignore.js

Only updates to main are intended to trigger production deployments. Other branches are skipped by the configured Vercel ignore script.

Local Development

To install dependencies and verify the project locally:

bash
npm ci
npm run check
npm run build

The generated production website is available in the dist/ directory.

Deployment Status
GitHub repository successfully created.
Required three branches established.
First Pull Request successfully merged into develop.
Second Pull Request successfully merged into main.
GitHub Actions CI check passed.
Vercel production deployment completed successfully.

Production URL: https://crumb-and-co-one.vercel.app

Project: CRUMB & CO.
Developer: itsmeshara002
Deployment Platform: Vercel
Source Control: GitHub
