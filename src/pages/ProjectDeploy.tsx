import DomainForm from './DomainForm'
import LiveLogs from './LiveLogs'
import PageAnalytics from './PageAnalytics'
import RuntimeEnvironment from './RuntimeEnvironment'
import { useEffect, useState } from 'react'
import { ArrowUpRight, GitBranch, Rocket, Loader2, Terminal } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card } from '@/components/ui/card'
import { api, hosted } from '@/lib/atlas'
import { DeploymentStatus } from './DeploymentStatus'

export type BuildStatus = {state:string,url?:string,error?:string,jobId?:string}
export type Project = {
  id:string
  slug:string
  removing?:boolean
  build?:BuildStatus|null
  term?:{plan:string,expiresAt:number|null}
  github:{repository:string,sha:string,private?:boolean}
  deployment?:{id?:string,url:string,serving:boolean,framework?:string,architecture?:string}|null
  latestDeployment?:{status:string,createdAt:string}|null
}
type Job = {id:string,provider?:string,active?:boolean,serving?:boolean,status:string,error?:string,failureStage?:string,url?:string,buildUrl?:string,plan?:{framework:string,architecture:string,warnings?:string[],upgradeAdvice?:string[],placementReason?:string},createdAt:string}
const finalStates=['RUNNING','FAILED','STOPPED']

const message=(err:unknown)=>err instanceof Error?err.message:'runatlas request failed'

export default function ProjectDeploy({project,onRemove}:{project:Project,onRemove:(id:string)=>void}){
  const [jobs,setJobs]=useState<Job[]>()
  const [error,setError]=useState('')
  const [busy,setBusy]=useState(false)
  const [packageToken,key]=useState('')
  const [build,setBuild]=useState(project.build)
  const watching=build?.state==='waiting-merge'||build?.state==='waiting-build'||build?.state==='preparing'
  const deploymentOptions={packageToken:packageToken||undefined}
  async function propose(){
    if(!confirm('Create a build PR on '+project.github.repository+' and deploy after you merge it and the build succeeds?'))return
    setBusy(true);setError('')
    try{
      setBuild(await api<BuildStatus>(endpoint+'/build-pr',{confirm:project.github.repository,...deploymentOptions}))
    }catch(e){setError(message(e))}
    finally{key('');setBusy(false)}
  }
  const endpoint='/projects/'+project.slug
  const latest=jobs?.[0]
  const trackedCredentials=latest?.failureStage==='TRACKED_CREDENTIALS'||!!latest?.error?.includes('Remove tracked .env or credential files')
  const latestStatus=latest?.status??project.latestDeployment?.status
  const active=jobs?.find(j=>j.status==='RUNNING'&&j.active!==false)
  const deployment=jobs===undefined?project.deployment:active?.url&&{
    id:active.id,url:active.url,serving:active.serving!==false,
    framework:active.plan?.framework,architecture:active.plan?.architecture
  }
  const pending=latestStatus&&!finalStates.includes(latestStatus)
  useEffect(()=>{
    let alive=true
    const refresh=()=>api<Job[]>(endpoint+'/deployments')
      .then(data=>{if(alive)setJobs(data.reverse())})
      .catch(err=>{if(alive)setError(message(err))})
    refresh()
    const timer=setInterval(refresh,3000)
    return ()=>{alive=false;clearInterval(timer)}
  },[endpoint])
  useEffect(()=>{
    if(!watching)return
    let alive=true
    const refresh=()=>api<BuildStatus|null>(endpoint+'/build-status')
      .then(state=>{if(alive)setBuild(state)})
      .catch(()=>{})
    void refresh()
    const timer=setInterval(refresh,5000)
    return ()=>{alive=false;clearInterval(timer)}
  },[watching,endpoint])
  async function cancelAutoDeploy(){
    setBusy(true);setError('')
    try{setBuild(await api<BuildStatus>(endpoint+'/build-cancel',{}))}
    catch(err){setError(message(err))}
    finally{setBusy(false)}
  }
  async function run(stop=false){
    setBusy(true);setError('')
    try {
      const j=await api<Job>(endpoint+(stop?'/stop':'/deployments'),stop?{}:{...deploymentOptions,oneClick:hosted&&!packageToken})
      setJobs(previous=>[j,...(previous||[]).filter(x=>x.id!==j.id)])
    }catch(err){setError(message(err))}finally{key('');setBusy(false)}
  }
  async function remove(){
    if(!window.confirm(`Remove ${project.slug}? This stops the app and deletes its RunAtlas deployment history and domain mappings. Your GitHub repository and packages stay in your account.`))return
    setBusy(true);setError('')
    try{await api(endpoint,{confirm:project.slug},'DELETE');onRemove?.(project.id)}
    catch(err){setError(message(err))}
    finally{setBusy(false)}
  }
  return <>
    <header className="flex flex-wrap items-center justify-between gap-4">
      <div className="min-w-0">
        <h1 className="break-all text-3xl font-semibold tracking-tight md:text-4xl">{project.slug}</h1>
        <a href={`https://github.com/${project.github.repository}`} target="_blank" rel="noreferrer" className="mt-2 inline-flex items-center gap-2 break-all text-sm text-muted-foreground hover:underline">
          <GitBranch size={15} className="shrink-0" aria-hidden="true"/>{project.github.repository}
        </a>
      </div>
      {deployment?.serving&&<Button asChild><a href={deployment.url} target="_blank" rel="noreferrer">Open live app <ArrowUpRight className="ml-1.5" size={16} aria-hidden="true"/></a></Button>}
    </header>
    <Card className="grid gap-5 p-5 md:grid-cols-[minmax(0,2fr)_minmax(0,1fr)] md:p-7">
      <div className="min-w-0 space-y-2">
        <h2 className="text-sm font-medium text-muted-foreground">Production URL</h2>
        {deployment?.serving?<a href={deployment.url} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 break-all text-lg font-semibold underline-offset-4 hover:underline">
          {deployment.url}<ArrowUpRight size={18} className="shrink-0" aria-hidden="true"/>
        </a>:<p className="text-lg font-semibold">{deployment?'Public route unavailable':'No live URL yet'}</p>}
        {deployment&&<p className="text-sm text-muted-foreground">{[deployment.framework, deployment.architecture?.toUpperCase()].filter(Boolean).join(' · ')}</p>}
      </div>
      <div className="space-y-2 border-t pt-4 md:border-l md:border-t-0 md:pl-6 md:pt-0">
        <h2 className="text-sm font-medium text-muted-foreground">Container status</h2>
        <DeploymentStatus status={deployment?'RUNNING':latestStatus} serving={deployment?.serving} build={build?.state} removing={project.removing}/>
        {deployment&&latest&&latest.id!==deployment.id&&<span className="ml-2 inline-flex items-center gap-2 align-middle text-xs text-muted-foreground">
          Latest attempt <DeploymentStatus status={latest.status}/>
        </span>}
      </div>
    </Card>
    <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
    <div className="min-w-0 space-y-5">
    {hosted&&<Card className="space-y-3 p-5 md:p-6">
      <h2 className="flex items-center gap-2 text-lg font-semibold"><Terminal size={18} aria-hidden="true"/>Runtime logs</h2>
      {deployment?.id&&!project.removing
        ?<LiveLogs key={deployment.id} projectEndpoint={endpoint}/>
        :<p className="text-sm text-muted-foreground">Container output will appear here while an app is running.</p>}
    </Card>}
    <Card className="space-y-4 p-5 md:p-6">
    <h2 className="text-lg font-semibold">Deploy and manage</h2>
    <div className="flex flex-wrap items-center gap-3">
      <Button disabled={busy||!!pending||watching||project.removing} onClick={()=>run()}>{pending?<Loader2 className="mr-2 animate-spin" size={16}/>:<Rocket size={16} className="mr-2"/>}{pending?'Deploying':latest?'Redeploy':'Deploy'}</Button>
      {deployment&&<Button variant="outline" disabled={busy||!!pending||project.removing} onClick={()=>run(true)}>Stop</Button>}
    </div>
    {hosted&&<>
      <p className="text-sm text-muted-foreground">Deploy builds the current default branch in GitHub Actions and starts the app when the image is ready.</p>
      {latest?.buildUrl&&<a href={latest.buildUrl} target="_blank" rel="noreferrer" className="inline-block text-sm underline">Open GitHub Actions build</a>}
      <p className="text-sm">{project.term?.plan==='existing'?'Existing deployment':project.term?.expiresAt?project.term.plan+' · Expires '+new Date(project.term.expiresAt).toLocaleString():'Seven days from first successful deployment'} · <a className="underline" href="/pricing">Plans & UPI</a></p>
      {build&&<div className="space-y-2 rounded-lg border p-3 text-sm">
        <p role="status">
          {build.state==='waiting-merge'?'Review and merge the pull request on GitHub. RunAtlas will deploy it after the build succeeds.'
            :build.state==='waiting-build'?'Pull request merged. Waiting for GitHub Actions to publish the image.'
            :build.state==='queued'?'Build succeeded. RunAtlas queued the deployment.'
            :build.state==='preparing'?'Preparing the build pull request…'
            :build.error||'Automatic deployment cancelled.'}
        </p>
        <div className="flex flex-wrap items-center gap-3">
          {build.url&&<a href={build.url} target="_blank" rel="noreferrer" className="underline">Open build PR on GitHub</a>}
          {watching&&<Button variant="outline" size="sm" disabled={busy} onClick={cancelAutoDeploy}>Cancel auto-deploy</Button>}
        </div>
      </div>}
      <details className="text-sm space-y-3"><summary className="cursor-pointer">Configure GitHub Actions</summary>
        <p>Create a build PR and review it on GitHub. RunAtlas will deploy the merged commit after Actions publishes it.</p>
        <div className="flex flex-wrap items-center gap-3">
          <Button disabled={busy||watching||!!pending||project.removing} onClick={propose}>Create build PR and auto-deploy</Button>
          <a href={`https://github.com/${project.github.repository}/actions`} target="_blank" rel="noreferrer" className="underline">Check GitHub Actions</a>
        </div>
      </details>
      <details className="text-sm space-y-2"><summary className="cursor-pointer">Deploy an existing private image manually</summary>
        <p>Public repositories can publish private packages. If your package is private, enter a temporary classic GitHub token with read:packages. RunAtlas uses it for this pull only. Your deployed website will be public.</p>
        <Input type="password" autoComplete="off" aria-label="Private package token" placeholder="Optional read:packages token" value={packageToken} onChange={e=>key(e.target.value.trim())}/>
      </details>
    </>}
    {latest?.plan&&<p className="text-sm">{latest.plan.framework || 'Dockerfile'} · {latest.plan.architecture}{latest.provider?' · '+latest.provider:''}</p>}
    {latest?.plan?.placementReason&&<p className="text-sm text-muted-foreground">{latest.plan.placementReason}</p>}
    {!!latest?.plan?.upgradeAdvice?.length&&<details className="text-sm text-muted-foreground"><summary className="cursor-pointer">Framework and ARM64 upgrade guidance</summary>{latest.plan.upgradeAdvice.map(tip=><p key={tip} className="mt-2">{tip}</p>)}<a className="mt-3 inline-block underline" href={'/repositories?upgrade='+encodeURIComponent(project.github.repository)+'&original='+encodeURIComponent(project.slug)}>Test an upgraded branch separately</a></details>}
    {latest?.plan?.warnings?.map(warning=><p key={warning} className="text-sm text-amber-600">{warning}</p>)}
    {trackedCredentials?<div role="alert" className="space-y-2 rounded-lg border p-4 text-sm">
      <h3 className="font-semibold">Build blocked by committed credentials</h3>
      <p>Rotate the exposed credentials, remove the credential files from Git, and have your app read the replacements from its environment. Add the new values under <a className="underline" href="#runtime-environment">Runtime environment variables</a>, then redeploy.</p>
      <p className="text-muted-foreground">Adding runtime variables does not unblock a repo that still tracks credential files. Hosted containers have no outbound access to services such as Google APIs or SMTP.</p>
    </div>:latest?.error&&<p className="text-sm text-red-500">{latest.failureStage} · {latest.error}</p>}
    {error&&<p role="alert" className="text-sm text-red-500">{error}</p>}
    {hosted&&<Button variant="outline" size="sm" disabled={busy||!!pending} onClick={remove}>Remove project</Button>}
    </Card>
    </div>
    <aside className="min-w-0 space-y-5">
      {hosted&&<PageAnalytics endpoint={endpoint+'/analytics'}/>}
      {hosted&&<RuntimeEnvironment endpoint={endpoint+'/environment'}/>}
      {hosted&&<Card className="p-5 md:p-6"><DomainForm endpoint={endpoint+'/domains'}/></Card>}
      <Card className="p-5 md:p-6">
        <h2 className="text-lg font-semibold">Deployment history</h2>
        {jobs?.length?<ul className="mt-3 divide-y">{jobs.map(j=><li key={j.id} className="space-y-2 py-3">
          <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
            <time dateTime={j.createdAt}>{new Date(j.createdAt).toLocaleString()}</time>
            {j.status==='RUNNING'&&j.active===false?<span className="text-xs text-muted-foreground">Superseded</span>:<DeploymentStatus status={j.status} serving={j.serving}/>}
          </div>
          {j.error&&<p className="break-words text-xs text-muted-foreground">{j.error}</p>}
        </li>)}</ul>:<p className="mt-2 text-sm text-muted-foreground">{jobs?'No deployment attempts yet.':'Loading deployments…'}</p>}
      </Card>
    </aside>
    </div>
  </>
}

