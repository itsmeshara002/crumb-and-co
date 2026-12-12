# CRUMB & CO. — deployment-ready static website

This is a plain HTML/CSS website. It uses Node only for repeatable checks and to copy the static files into `dist/`; no frontend framework is required.

## Files

- `index.html` — page content
- `style.css` — responsive styling
- `scripts/check.js` — lightweight HTML structure, metadata, image-alt, and CSS checks
- `scripts/build.js` — creates `dist/`
- `.github/workflows/ci.yml` — CI only for PRs targeting `develop` and pushes to `develop`
- `vercel.json` — Vercel build settings

## Git workflow required by the exam

Replace `YOUR-GITHUB-USERNAME` with your GitHub username. Run commands from this project folder.

```bash
git init
git branch -M main
git add .
git commit -m "Initial CRUMB & CO. website"
git remote add origin https://github.com/itsmeshara002/crumb-and-co.git
git push -u origin main

git switch -c develop
git push -u origin develop

git switch -c dev/itsmeshara002
git push -u origin dev/itsmeshara002
```

After creating all three branches, do your work on `dev/itsmeshara002`, not on `main`:

```bash
# Before editing, sync your working branch with the integration branch:
git switch develop
git pull --ff-only origin develop
git switch dev/itsmeshara002
git merge develop

# After editing:
npm ci
npm run check
npm run build
git status
git add .
git commit -m "Build CRUMB & CO. landing page"
git push -u origin dev/itsmeshara002
```

Open a Pull Request on GitHub:

- base: `develop`
- compare: `dev/itsmeshara002`

Wait for **CI - Develop** to pass, review the changed files, then merge the PR into `develop`. To promote the approved work to production, open a second PR:

- base: `main`
- compare: `develop`

Merge that PR only after review. The push to `main` is the production release trigger.

## Safe push/pull checks

- `git status` — see changed files and current branch.
- `git branch --show-current` — confirm the branch before committing.
- `git remote -v` — confirm `origin` points to your own GitHub repository.
- `git fetch origin` — update remote-tracking references without changing files.
- `git pull --ff-only origin develop` — update `develop` only when it can fast-forward; it refuses to create an unexpected merge commit.
- If Git reports a non-fast-forward push, do not force-push. Fetch, integrate the correct remote branch, resolve any conflicts, run checks, then push normally.
- Never use `git push --force` for this exam.

If the first push says `src refspec ... does not match any`, check that you have made a commit and that the branch name is exact. If Git says `remote origin already exists`, inspect `git remote -v` rather than adding another remote.

## GitHub Actions trigger behavior

The workflow runs:

- for Pull Requests whose **target/base** branch is `develop`;
- for pushes/updates on `develop`.

It does not run for pushes to `dev/itsmeshara002` or `main`.

## Vercel setup — do this after GitHub is correct

1. In Vercel, choose **Add New → Project**, import your GitHub `crumb-and-co` repository.
2. Framework Preset: **Other**.
3. Build Command: `npm run build`.
4. Output Directory: `dist`.
5. Install Command: `npm ci`.
6. Production Branch: `main`.
7. In Project Settings → Git → Ignored Build Step, enter:
   `node scripts/vercel-ignore.js`
   This skips builds from branches other than `main`; the script allows `main` to continue.
8. Deploy once, then open the Vercel production URL and test desktop/mobile layout and images.

The `vercel.json` file also supplies the build command and output directory. Do not add Vercel deployment secrets to GitHub for this Git-integration setup. Keep the repository public if your instructor requires public access.

## Local verification before every PR/release

```bash
npm ci
npm run check
npm run build
git status
```

Expected output includes `Checks passed...` and `Build complete...`. Confirm `dist/index.html` and `dist/style.css` exist.

## Important

The checks are useful safeguards, not a guarantee against every browser/device issue. Review the GitHub Actions run and the actual Vercel URL before submission. Your instructor requires your own repository, your own commits, and the PR evidence.
