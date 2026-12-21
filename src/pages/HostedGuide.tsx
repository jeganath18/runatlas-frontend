import DeploymentExamples from './DeploymentExamples'

export default function HostedGuide(){
  return <main className="bg-black text-zinc-100 min-h-screen px-6 py-16"><article className="mx-auto max-w-3xl space-y-7 leading-7">
    <a href="/" className="text-white">← runatlas</a>
    <h1 className="text-4xl font-semibold">Your first deployment</h1>
    <p>Pick a <a href="#examples" className="underline">frontend or backend example</a>, or bring a GitHub repository you own. RunAtlas generates the Dockerfile and GitHub Actions workflow for supported projects.</p>
    <section id="one-click" aria-labelledby="one-click-title" className="scroll-mt-6 space-y-4">
      <h2 id="one-click-title" className="text-2xl font-semibold">Import once, merge once, deploy automatically</h2>
      <ol className="ml-5 list-decimal space-y-3">
        <li><strong>Prepare your GitHub copy.</strong> Follow the example below. Open its <strong>Code</strong> tab and check that the application files are at the repository root. In <strong>Actions</strong>, enable workflows if your fork shows an enable button.</li>
        <li><strong>Open <a className="underline" href="https://app.runatlas.tech/repositories">RunAtlas Repositories</a>.</strong> Continue with GitHub and authorize repository and workflow access. Select your own copy from the list, or type <code>your-user/your-repo</code>. Keep the suggested project slug or choose a unique one. Leave the branch field blank for the default branch.</li>
        <li><strong>Click Import and create build PR.</strong> Keep <strong>Create a build PR and deploy after it merges</strong> selected. If the GHCR image will be private, enter a temporary classic GitHub token with <code>read:packages</code> and access to that package in <strong>Private GHCR package</strong>. Keep it out of Git and Actions logs.</li>
        <li><strong>Review and merge.</strong> RunAtlas opens your project page. Click <strong>Open build PR on GitHub</strong>, review the generated Dockerfile and workflow, and merge it into the default branch.</li>
        <li><strong>Check the build.</strong> On GitHub, open <strong>Actions → RunAtlas image</strong> and watch the run for your merged commit. GitHub Actions builds and publishes the image to GHCR. RunAtlas waits up to 45 minutes and starts the deployment automatically after a successful build.</li>
        <li><strong>Open the app.</strong> Return to <a className="underline" href="https://app.runatlas.tech/deployments">RunAtlas Deployments</a> and select your project. Wait for <strong>Live</strong>, then click <strong>Open live app</strong>. The project page shows the production URL, <strong>Runtime logs</strong>, and deployment history.</li>
      </ol>
      <p>If you already imported the repo, open the app’s page and use <strong>Configure GitHub Actions → Create build PR and auto-deploy</strong>.</p>
    </section>
    <DeploymentExamples/>
    <h2 className="text-xl font-semibold" id="frameworks">Supported frameworks</h2>
    <ul className="ml-5 list-disc space-y-2">
      <li><strong>React, Vue.js, Svelte and Angular</strong> · Provide a build script that produces a static site. Commit an npm lockfile for repeatable builds. Angular’s browser output is served by Nginx.</li>
      <li><strong>Next.js and Node.js / Express</strong> · Use the container’s <code>PORT</code> and listen on all interfaces. Next.js uses a production start script. For a simple Node.js server, the generated recipe can use a JavaScript entry file.</li>
      <li><strong>Flask and FastAPI</strong> · Use <code>requirements.txt</code> and expose an <code>app</code> object from <code>app.py</code> or <code>main.py</code>. The generated recipe can add Gunicorn or Uvicorn.</li>
      <li><strong>Spring Boot</strong> · Provide a root Maven or Gradle build that produces one executable JAR and fits the runtime memory limit.</li>
      <li><strong>Laravel</strong> · Include <code>artisan</code> and <code>composer.json</code>. Commit <code>composer.lock</code> for repeatable builds. The recipe supports stateless HTTP apps.</li>
      <li><strong>ASP.NET Core</strong> · Include one root web project targeting .NET 8 or .NET 10.</li>
    </ul>
    <h2 className="text-xl font-semibold" id="troubleshoot">If a deployment gets stuck</h2>
    <ul className="ml-5 list-disc space-y-2">
      <li><strong>Build PR setup failed.</strong> Check the message on the project page, commit the fix to the default branch, and try <strong>Create build PR and auto-deploy</strong> again. If RunAtlas’s workflow is already on your default branch, use that workflow.</li>
      <li><strong>GitHub Actions failed.</strong> Open the failed <strong>RunAtlas image</strong> run and expand <strong>Build and publish</strong>. Fix the first build error, push to the default branch, and use <strong>Deploy</strong> or <strong>Redeploy</strong> on your project after the new image is published.</li>
      <li><strong>GHCR image unavailable.</strong> Check GitHub <strong>Packages</strong> for <code>atlas-your-repo</code> and a tag for your latest commit. A public source repo can still have a private image. If it’s private, use a classic <code>read:packages</code> token with access to that package and retry. <a href="https://docs.github.com/en/packages/working-with-a-github-packages-registry/working-with-the-container-registry" className="underline">GitHub Container Registry docs</a></li>
      <li><strong>The image built but the container failed to go live.</strong> Read the latest attempt in <strong>Deployment history</strong>. Make sure the server listens on all interfaces and <code>/</code> responds without authentication or an external service. <strong>Runtime logs</strong> show output from a running container and refresh every five seconds.</li>
    </ul>
    <p>Use <strong>Stop</strong> to keep the project and its history, or <strong>Remove project</strong> to free its import slot and remove its RunAtlas history and domains.</p>
    <details className="space-y-3 rounded-lg border border-white/15 p-4">
      <summary className="cursor-pointer font-medium">Bring your own Dockerfile or GitHub Actions workflow</summary>
      <p>Declare the HTTP port with <code>EXPOSE</code> and set the image label <code>org.opencontainers.image.revision</code> to the full commit SHA. The <a className="underline" href="https://github.com/jeganath18/portfolio/blob/main/.github/workflows/atlas-deploy.yml">portfolio workflow</a> is a reference.</p>
      <pre className="overflow-auto rounded-lg bg-zinc-900 p-4 text-sm">ghcr.io/owner/atlas-repo:commit-arm64</pre>
      <p>Use lowercase GitHub owner and repo names and replace <code>commit</code> with the full SHA. Use the <code>amd64</code> suffix for x86. ARM64 is preferred. Emulation is best effort.</p>
    </details>
    <h2 className="text-xl font-semibold">Connect your domain</h2>
    <p>Open Custom domain on the deployment. Add both records shown in the console using DNS-only mode, then verify ownership. Keep the TXT record in place. The first HTTPS request can take a moment while a certificate is issued.</p>
    <p>Free access lasts seven days per repository with one active app. The monthly plan includes three active apps. At expiry, hosted applications and domain mappings are deleted. Applications run without outbound network access or persistent storage. GitHub usage is subject to your own plan.</p>
    <h2 className="text-xl font-semibold">Container hosting on AWS Graviton in Mumbai</h2>
    <p>runatlas runs Docker containers on AWS EC2 Graviton in Mumbai. GitHub Actions builds the image in your GitHub account, and runatlas pulls it from GitHub Container Registry (GHCR). This works well for static sites and HTTP services that can run without persistent storage or outbound network access.</p>
    <h2 className="text-xl font-semibold">Choosing a deployment platform</h2>
    <p><a className="underline" href="/compare/">Compare runatlas with Vercel, Render, Railway, and Fly.io</a> for GitHub and Docker deployment workflows, including what to check before moving an application.</p>
    <a className="inline-block rounded-lg bg-white px-5 py-3 text-black" href="/login">Sign in with GitHub</a>
  </article></main>
}
