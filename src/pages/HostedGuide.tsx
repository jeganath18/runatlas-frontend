export default function HostedGuide(){
  return <main className="bg-black text-zinc-100 min-h-screen px-6 py-16"><article className="mx-auto max-w-2xl space-y-7 leading-7">
    <a href="/" className="text-white">← runatlas</a>
    <h1 className="text-4xl font-semibold">Your first deployment</h1>
    <p>Use a GitHub repository you own. Continue with GitHub and review the repository and workflow permissions on the GitHub consent screen. Private images require a temporary classic read:packages token when deploying. Never include credentials in a container image.</p>
    <h2 className="text-xl font-semibold">1. Publish from GitHub Actions</h2>
    <p>When importing a repository, choose to create a build PR and deploy after it merges. Review the PR on GitHub and merge it. RunAtlas waits for a successful build of that merge commit for up to 45 minutes. You can also create the build PR from the deployment card. Alternatively use the <a className="underline" href="https://github.com/jeganath18/portfolio/blob/main/.github/workflows/atlas-deploy.yml">portfolio workflow</a> as a reference along with its helper scripts. Adapt the image name, HTTP check and port for your project. Include a Dockerfile with EXPOSE and set the image label <code>org.opencontainers.image.revision</code> to the full commit SHA.</p>
    <pre className="overflow-auto rounded-lg bg-zinc-900 p-4 text-sm">ghcr.io/owner/atlas-repo:commit-arm64</pre>
    <p>Replace owner and repo with lowercase GitHub names and commit with the full SHA. Use the amd64 suffix for x86. ARM64 is preferred. Emulation is best effort.</p>
    <h2 className="text-xl font-semibold" id="frameworks">Supported frameworks</h2>
    <ul className="ml-5 list-disc space-y-2">
      <li><strong>React, Vue.js, Svelte and Angular</strong> · Provide a lockfile and a build script that produces a static site. Angular's browser output is served by Nginx.</li>
      <li><strong>Next.js and Node.js / Express</strong> · Provide an npm lockfile for dependencies and a production start script. Use the container's <code>PORT</code> and listen on all interfaces.</li>
      <li><strong>Flask and FastAPI</strong> · Use <code>requirements.txt</code> and expose an <code>app</code> object from <code>app.py</code> or <code>main.py</code>. The generated recipe can add Gunicorn or Uvicorn.</li>
      <li><strong>Spring Boot</strong> · Provide a root Maven or Gradle build that produces one executable JAR and fits the runtime memory limit.</li>
      <li><strong>Laravel</strong> · Include <code>artisan</code> and <code>composer.lock</code>. The recipe supports stateless HTTP apps. Its fallback application key and writable temporary files are regenerated when the container restarts.</li>
      <li><strong>ASP.NET Core</strong> · Include one root web project targeting .NET 8 or .NET 10.</li>
    </ul>
    <p>For other layouts, bring a Dockerfile and specify your internal port. Point the health check at a route that returns a successful response without credentials or a network dependency.</p>
    <h2 className="text-xl font-semibold">2. Import and deploy</h2>
    <p>Sign in and select your repository. Import the default branch, choose a unique slug, then deploy. runatlas checks the pinned image and HTTP health before routing traffic. Redeploy uses the latest default branch after its build succeeds.</p>
    <p>If GitHub Actions fails, open the run from GitHub and fix the build before deploying. If the automatic deployment times out, you can deploy manually after the image is published. A public source repo can still publish a private GHCR package. Supply a temporary <code>read:packages</code> token when required.</p>
    <p>Open <strong>Live deployment logs</strong> on a running app to view its recent container output, updated every five seconds while the panel is open. Use <strong>Stop</strong> to keep the project and its history for later, or <strong>Remove project</strong> to stop it, remove its RunAtlas history and domains, and free its import slot.</p>
    <h2 className="text-xl font-semibold">3. Connect your domain</h2>
    <p>Open Custom domain on the deployment. Add both records shown in the console using DNS-only mode, then verify ownership. Keep the TXT record in place. The first HTTPS request can take a moment while a certificate is issued.</p>
    <p>Free access lasts seven days per repository with one active app. The monthly plan includes three active apps. At expiry, hosted applications and domain mappings are deleted. Applications run without outbound network access or persistent storage. GitHub usage is subject to your own plan.</p>
    <h2 className="text-xl font-semibold">Container hosting on AWS Graviton in Mumbai</h2>
    <p>runatlas runs Docker containers on AWS EC2 Graviton in Mumbai. GitHub Actions builds the image in your GitHub account, and runatlas pulls it from GitHub Container Registry (GHCR). This works well for static sites and HTTP services that can run without persistent storage or outbound network access.</p>
    <h2 className="text-xl font-semibold">Choosing a deployment platform</h2>
    <p><a className="underline" href="/compare/">Compare runatlas with Vercel, Render, Railway, and Fly.io</a> for GitHub and Docker deployment workflows, including what to check before moving an application.</p>
    <a className="inline-block rounded-lg bg-white px-5 py-3 text-black" href="/login">Sign in with GitHub</a>
  </article></main>
}
