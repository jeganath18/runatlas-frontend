import { PricingComparison } from './PricingDetails'

const providers = [
  {
    name: "Vercel",
    title: "A Git-driven workflow for frontend projects",
    content: "Vercel creates preview deployments from Git branches and production deployments from its production branch. If the artifact you already build is an OCI container in GHCR, runatlas gives you a direct way to deploy that image by commit.",
    documentation: "https://vercel.com/docs/git",
  },
  {
    name: "Render",
    title: "Web services from Git or Docker images",
    content: "Render can build from a linked Git repository or run a prebuilt container image. Compare its services with runatlas if you want to keep your Docker build in GitHub Actions and serve a small stateless app on ARM64 in Mumbai.",
    documentation: "https://render.com/docs/web-services",
  },
  {
    name: "Railway",
    title: "Dockerfile builds from a project repo",
    content: "Railway can build a service from a Dockerfile. Compare where you want the build to happen and where the published image should live. With runatlas, the workflow and image stay in your GitHub account.",
    documentation: "https://docs.railway.com/builds/dockerfiles",
  },
  {
    name: "Fly.io",
    title: "Deploy containers with a CLI and app configuration",
    content: "Fly Launch uses flyctl and a fly.toml configuration to deploy to Fly Machines. RunAtlas is a browser-based workflow for importing a GitHub repository, choosing a published image, and serving it over HTTPS.",
    documentation: "https://fly.io/docs/launch/",
  },
];

export default function CompareHosting() {
  return <main className="min-h-screen bg-black text-white">
    <article className="mx-auto max-w-4xl px-6 py-12 md:py-20">
      <nav aria-label="Page navigation" className="mb-10 flex flex-wrap items-center justify-between gap-4 text-sm">
        <a className="inline-flex" href="/" aria-label="runatlas home"><img src="/runatlas-white.png" width="112" height="31" alt="runatlas" /></a>
        <a className="underline underline-offset-4" href="/docs/">Deployment guide</a>
      </nav>
      <h1 className="text-4xl font-semibold tracking-tight md:text-6xl">Compare deployment platforms</h1>
      <p className="mt-5 max-w-3xl text-lg leading-relaxed text-zinc-400">
        Comparing runatlas with Vercel, Render, Railway, or Fly.io? Start with the artifact your project produces, where it needs to run, and which services it needs at runtime.
      </p>
      <div className="mt-9"><PricingComparison/></div>
      <section aria-labelledby="runatlas-fit" className="my-10 rounded-2xl border border-white/10 bg-[#080808] p-6 md:p-8">
        <h2 id="runatlas-fit" className="text-2xl font-semibold">When runatlas fits</h2>
        <ul className="ml-5 mt-4 list-disc space-y-3 text-zinc-300">
          <li>Your GitHub Actions workflow builds the image and publishes it to GitHub Container Registry.</li>
          <li>You want to run a small HTTP app on AWS ARM64 in Mumbai, with a health check and automatic HTTPS.</li>
          <li>Your app fits in 256 MiB of RAM and can run without persistent storage or outbound network access.</li>
        </ul>
        <p className="mt-5 text-sm text-zinc-400">For example, a Flask API serving in-memory data or a React app served by Nginx can fit this model. An app that calls an external database or email API needs a host that supports those connections.</p>
        <a href="/docs/#frameworks" className="mt-5 inline-block underline underline-offset-4">See supported frameworks and requirements</a>
      </section>
      <section aria-labelledby="provider-workflows">
        <h2 id="provider-workflows" className="text-3xl font-semibold">How other platforms deploy</h2>
        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          {providers.map(({name,title,content,documentation})=><section key={name} className="rounded-xl border border-white/10 p-5">
            <h3 className="text-xl font-semibold">{name}</h3>
            <p className="mt-2 font-medium">{title}</p>
            <p className="mt-2 text-sm leading-relaxed text-zinc-400">{content}</p>
            <a className="mt-4 inline-block text-sm underline underline-offset-4" href={documentation}>{name} deployment docs</a>
          </section>)}
        </div>
      </section>
      <section aria-labelledby="migration-check" className="mt-12">
        <h2 id="migration-check" className="text-2xl font-semibold">What to check before moving an app</h2>
        <ol className="ml-5 mt-4 list-decimal space-y-3 text-zinc-300">
          <li>Build a Linux ARM64 image and tag it with the Git commit used for the build.</li>
          <li>Make your HTTP server listen on all interfaces and choose a health endpoint that works without credentials.</li>
          <li>Check storage, network, memory, and architecture requirements before moving a production domain.</li>
        </ol>
        <div className="mt-6 flex flex-wrap gap-3 text-sm">
          <a className="rounded-full bg-white px-5 py-2.5 font-semibold text-black" href="https://app.runatlas.tech/repositories">Import a repository</a>
          <a className="rounded-full border border-white/20 px-5 py-2.5 font-semibold" href="/docs/">Follow the deployment guide</a>
        </div>
      </section>
    </article>
  </main>
}
