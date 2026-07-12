# Deploying to GitHub Pages

This repository includes a GitHub Actions workflow that publishes the static site from the repository root.

## First deployment

1. Create an empty GitHub repository.
2. Add it as this repository's `origin`, commit the files, and push `main` (or `master`).
3. On GitHub, open **Settings → Pages**.
4. Under **Build and deployment → Source**, select **GitHub Actions**.
5. Open the **Actions** tab and wait for **Deploy site to GitHub Pages** to finish.

The deployment URL appears in the completed workflow and in **Settings → Pages**. Later pushes to `main` or `master` deploy automatically.

## Optional custom domain

Configure the domain in **Settings → Pages** after the first deployment. GitHub will provide the DNS records to add at the domain's DNS provider.
