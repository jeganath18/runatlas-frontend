# Launchpad

Launchpad is the React frontend for [runatlas](https://runatlas.tech). It provides the public landing page, deployment docs, GitHub sign-in, repository import, deployment management, custom domains, and UPI billing.

[Cedar](https://github.com/jeganath18/cedar) serves as the backend. It handles GitHub OAuth, repository imports, deployment planning, registry image verification, AWS runtime orchestration, and billing.

## Stack

React, TypeScript, Vite, React Router, Tailwind CSS, shadcn/ui, and Framer Motion.

## Local development

Use Node.js 22 and npm. Start Cedar's local API before testing authentication or deployments.

```sh
npm ci
npm run dev
```

Open [127.0.0.1:8080](http://127.0.0.1:8080). In local development Launchpad calls Cedar on port 5001. Follow the local setup guide (`LOCAL.md`) in Cedar to configure the API and a GitHub OAuth App.

## Production build

```sh
npm run build
npx tsc --noEmit -p tsconfig.app.json
```

Vite writes the static assets to `dist/`. The build also prerenders the public homepage and deployment guide. Serve the public files directly and use an HTML fallback for client-side console routes. Production frontend assets are published by Cedar's frontend release script.
