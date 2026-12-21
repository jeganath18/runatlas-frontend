# Launchpad · runatlas frontend

**A React console for deploying Docker containers from GitHub to ARM64 compute on AWS in Mumbai.** Launchpad is the part of runatlas developers use to connect a repository, set up a build, deploy an image, and manage a live URL. [Cedar](https://github.com/jeganath18/cedar) is the backend.

[Live site](https://runatlas.tech/) · [Open console](https://app.runatlas.tech/login) · [Deployment guide](https://runatlas.tech/docs/) · [Live example](https://jeganath.runatlas.tech/)

![Live runatlas homepage with the interactive deploy preview](docs/screenshots/homepage.png)

## What you can do

| In the console | What happens |
| --- | --- |
| Connect GitHub | Sign in for public repositories or explicitly grant private repository access. |
| Import a repository | Choose a project slug and review the detected framework and deployment settings. |
| Configure GitHub Actions | Request a build pull request and review the proposed Dockerfile and workflow before merging. |
| Deploy or redeploy | Track status and deployment history, configure the HTTP health path or port, and open the live URL when ready. |
| Manage domains and access | Verify a custom domain, stop an app, review trial expiry, or submit a UPI payment reference for manual approval. |

## Architecture

```mermaid
flowchart LR
    Browser["Developer's browser"]
    UI["Launchpad<br/>React + TypeScript"]
    API["Cedar<br/>Express API"]
    GitHub["GitHub OAuth + repositories"]
    Actions["GitHub Actions"]
    Registry["GitHub Container Registry"]
    Runtime["AWS ARM64 runtime"]
    Browser --> UI
    UI <-->|"HTTPS + session token"| API
    UI -->|"Sign in"| GitHub
    API <-->|"OAuth and repository API"| GitHub
    GitHub -->|"Merged build workflow"| Actions
    Actions -->|"Publish image"| Registry
    API -->|"Schedule deployment"| Runtime
    Registry -->|"Pull verified image"| Runtime
```

1. **Sign in.** Launchpad starts OAuth with a PKCE challenge. Cedar completes GitHub authorization, and Launchpad exchanges a one-time code for a runatlas session in that browser tab.
2. **Import and build.** The console calls Cedar to import the repository and can request a build PR. After the owner reviews and merges it, GitHub Actions builds the image and publishes it to the owner's GHCR namespace.
3. **Deploy and verify.** Cedar resolves the image for the selected commit. The console displays deployment status while Cedar checks HTTP readiness and activates the HTTPS route.

Public pages are prerendered at build time. The signed-in console runs as a React Router SPA and calls Cedar through a shared typed API client.

<details>
<summary>Screenshot · GitHub sign-in and access choices</summary>

![Live sign-in screen showing public, private, and workflow access choices](docs/screenshots/github-sign-in.png)

</details>

## Code map

| Path | Responsibility |
| --- | --- |
| [`src/App.tsx`](src/App.tsx) | Public routes and signed-in console entry points |
| [`src/lib/atlas.ts`](src/lib/atlas.ts) | API client, session expiry handling, and PKCE setup |
| [`src/pages/Workspace.tsx`](src/pages/Workspace.tsx) | Account, repository, and project state for the console |
| [`src/pages/ProjectDeploy.tsx`](src/pages/ProjectDeploy.tsx) | Build PR, deploy, and lifecycle actions |
| [`scripts/prerender.mjs`](scripts/prerender.mjs) | Static HTML and search metadata for public pages |

**Stack** · React, TypeScript, Vite, React Router, Tailwind CSS, shadcn/ui, and Framer Motion.

## Run locally

Use Node.js 22 and npm. Start [Cedar's local API](https://github.com/jeganath18/cedar/blob/main/LOCAL.md) on port 5001 to exercise sign-in and deployments.

```sh
npm ci
npm run dev
```

Open [http://127.0.0.1:8080](http://127.0.0.1:8080). Use the numeric loopback address for OAuth so it matches the configured callback flow.

```sh
npm run build
npx tsc --noEmit -p tsconfig.app.json
```

The build writes to `dist/`. The [Dockerfile](Dockerfile) packages the frontend with Nginx. Use [Cedar's README](https://github.com/jeganath18/cedar) for the production deployment architecture and backend tests.
