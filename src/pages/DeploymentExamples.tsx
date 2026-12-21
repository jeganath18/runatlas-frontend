import type { ReactNode } from 'react'

type Example = { id: string; name: string; title: string; source: string; steps: ReactNode[]; result: ReactNode }

const examples: { heading: string; apps: Example[] }[] = [
  {
    heading: 'Frontend apps',
    apps: [
      {
        id: 'react', name: 'React', title: 'Vite React starter', source: 'https://github.com/amannn/vite-react-starter',
        steps: [<>Click <strong>Fork</strong> and create a copy under your GitHub account.</>, <>On your fork’s <strong>Code</strong> tab, check that <code>package.json</code> and <code>package-lock.json</code> are at the top level. Keep the <code>vite build</code> script.</>],
        result: <>Open <code>/</code> to see the React starter.</>,
      },
      {
        id: 'nextjs', name: 'Next.js', title: 'Vercel Hello World', source: 'https://github.com/vercel/next.js/tree/canary/examples/hello-world',
        steps: [<>Create an empty repo you own named <code>runatlas-next-demo</code>. Download or clone the example’s parent repository, then copy the contents of <code>examples/hello-world/</code> into the new repo.</>, <>Check that <code>package.json</code> is at the repo root and includes <code>next build</code> and <code>next start</code>. To pin dependencies, run <code>npm install --package-lock-only</code> in that folder and commit <code>package-lock.json</code>.</>],
        result: <>Open <code>/</code> to see the Next.js Hello World page.</>,
      },
      {
        id: 'angular', name: 'Angular', title: 'Angular 20 starter', source: 'https://github.com/angularexample/angular20-ng-new',
        steps: [<>Fork the repo into your GitHub account.</>, <>Check that <code>angular.json</code>, <code>package.json</code>, and <code>package-lock.json</code> are at the root. Keep the <code>ng build</code> script. RunAtlas serves the browser build with Nginx.</>],
        result: <>Open <code>/</code> to see the Angular starter.</>,
      },
      {
        id: 'vue', name: 'Vue.js', title: 'Vue Bootstrap starter', source: 'https://github.com/guillaumeduhan/vue-bootstrap-starter',
        steps: [<>Fork the repo into your GitHub account.</>, <>Keep <code>package.json</code>, <code>package-lock.json</code>, and the Vite config at the root. Leave the branch field blank in RunAtlas so it uses the fork’s default branch.</>],
        result: <>Open <code>/</code> to see the Vue and Bootstrap starter.</>,
      },
      {
        id: 'svelte', name: 'Svelte', title: 'Svelte + Vite starter', source: 'https://github.com/ngris-edge/starter-vite-svelte',
        steps: [<>Fork the repo into your GitHub account.</>, <>Check for <code>package.json</code> and <code>package-lock.json</code> at the root. Keep the <code>vite build</code> script. This example is a static Svelte app built with Vite.</>],
        result: <>Open <code>/</code> to see the Svelte starter.</>,
      },
    ],
  },
  {
    heading: 'Backend apps',
    apps: [
      {
        id: 'nodejs', name: 'Node.js / Express', title: 'Microsoft Hello World', source: 'https://github.com/Azure-Samples/nodejs-docs-hello-world',
        steps: [
          <>Fork the repo. Keep <code>package.json</code> and <code>index.js</code> at the root. The sample already uses <code>npm start</code> and reads <code>process.env.PORT</code>, so it’s ready to import.</>,
          <>For your own app, keep your production <code>start</code> script or a supported JavaScript entry file. RunAtlas can use a JavaScript <code>main</code> file declared in <code>package.json</code> or a common root entry such as <code>server.js</code> or <code>index.js</code>. Your HTTP server needs to listen on <code>0.0.0.0</code> and use the <code>PORT</code> environment variable. For Express, use <code>app.listen(process.env.PORT || 3000, '0.0.0.0')</code>.</>,
          <>Keep dependencies used at runtime under <code>dependencies</code>. RunAtlas can install from <code>package.json</code> when there’s no <code>package-lock.json</code>. To make later builds repeatable, you can run <code>npm install --package-lock-only</code> and commit the lockfile.</>,
        ],
        result: <>Open <code>/</code> to see the Hello World response. For your own app, make sure <code>/</code> responds successfully without signing in.</>,
      },
      {
        id: 'flask', name: 'Flask', title: 'Microsoft Flask quickstart', source: 'https://github.com/Azure-Samples/msdocs-python-flask-webapp-quickstart',
        steps: [<>Fork the repo into your GitHub account.</>, <>Check that <code>app.py</code> and <code>requirements.txt</code> are at the root. Keep the templates and static files. RunAtlas starts the Flask <code>app</code> with Gunicorn.</>],
        result: <>Open <code>/</code> to see the sample page.</>,
      },
      {
        id: 'fastapi', name: 'FastAPI', title: 'Microsoft FastAPI quickstart', source: 'https://github.com/Azure-Samples/msdocs-python-fastapi-webapp-quickstart',
        steps: [<>Fork the repo into your GitHub account.</>, <>Keep <code>main.py</code>, <code>requirements.txt</code>, <code>templates/</code>, and <code>static/</code> together at the root. RunAtlas starts <code>main:app</code> with Uvicorn.</>],
        result: <>Open <code>/</code> for the sample page or <code>/docs</code> for the interactive API docs.</>,
      },
      {
        id: 'spring-boot', name: 'Spring Boot', title: 'Spring Boot getting-started app', source: 'https://github.com/spring-guides/gs-spring-boot/tree/main/complete',
        steps: [<>Create an empty repository you own. Download or clone the guide, then copy the contents of <code>complete/</code> into that repository. When you open the repo on GitHub you should see <code>pom.xml</code> and <code>src/</code> immediately.</>, <>Import the new repo. RunAtlas detects the Maven project, builds one executable JAR, and starts it on the managed port. This sample needs no database, Dockerfile, or custom startup command.</>],
        result: <>Open <code>/</code> to see the Spring Boot greeting.</>,
      },
      {
        id: 'laravel', name: 'Laravel', title: 'Official Laravel skeleton', source: 'https://github.com/laravel/laravel/tree/238e7861b16b8ee97a20488fc239e4c614e2793e',
        steps: [<>Use the linked Laravel 13 example. Copy its files into a new repo you own, or fork the official repo if its default branch matches the example. Check that <code>artisan</code>, <code>composer.json</code>, and <code>public/</code> are at the root.</>, <>Keep <code>.env</code> out of Git. RunAtlas installs Composer dependencies during the build, even when the sample has no lockfile. For repeatable builds, you can generate a lockfile with Composer and commit <code>composer.lock</code>.</>, <>Keep this demo stateless. The generated image uses temporary files, in-memory sessions, and an ephemeral app key if no key is supplied. For a smoke test, use the welcome route or a simple text response at <code>/</code> that requires no database or compiled frontend assets.</>],
        result: <>Open <code>/</code> to see the Laravel welcome page or your test response.</>,
      },
    ],
  },
]

export default function DeploymentExamples() {
  return <section id="examples" aria-labelledby="examples-title" className="space-y-6 scroll-mt-6">
    <h2 id="examples-title" className="text-2xl font-semibold">Deploy a GitHub example</h2>
    <p>Pick an app, prepare your copy, then follow the <a href="#one-click" className="underline">same import and deploy steps</a>. On the Free plan, stop your running app before deploying the next one.</p>
    <details id="copy-example" className="space-y-3 rounded-lg border border-white/15 p-4">
      <summary className="cursor-pointer font-medium">How to copy an example folder into your own repo</summary>
      <ol className="ml-5 list-decimal space-y-2">
        <li>On GitHub, open the upstream repository’s <strong>Code</strong> tab. Select the branch or commit shown in the example link, then choose <strong>Code → Download ZIP</strong> and unzip it.</li>
        <li><a href="https://github.com/new" className="underline">Create a repository</a> under your account. Initialize it with a README so you can upload files from GitHub.</li>
        <li>In your new repo, choose <strong>Add file → Upload files</strong>. Drag in the files and folders <em>inside</em> the example directory. Click <strong>Commit changes</strong> on your default branch, then check that the build manifest appears on the main Code page.</li>
      </ol>
    </details>
    <nav aria-label="Framework examples" className="flex flex-wrap gap-2">
      {examples.flatMap(({apps})=>apps).map(({id,name})=><a key={id} href={'#'+id} className="rounded-md border border-white/15 px-2.5 py-1 text-sm hover:bg-white/10">{name}</a>)}
    </nav>
    {examples.map(({heading,apps})=><div key={heading} className="space-y-4">
      <h3 className="text-lg font-semibold">{heading}</h3>
      {apps.map(({id,name,title,source,steps,result})=><section key={id} id={id} className="scroll-mt-6 space-y-3 rounded-lg border border-white/15 p-5">
        <h4 className="text-lg font-semibold">{name}</h4>
        <a href={source} className="underline underline-offset-4">{title} on GitHub ↗</a>
        <ol className="ml-5 list-decimal space-y-2">
          {steps.map((step,index)=><li key={index}>{step}</li>)}
          <li><a href="#one-click" className="underline">Import, merge the build PR, and deploy</a>.</li>
          <li>{result}</li>
        </ol>
      </section>)}
    </div>)}
  </section>
}
