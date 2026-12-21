import DomainForm from './DomainForm'
import { useEffect, useState } from 'react'
import { ExternalLink, Rocket, Loader2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card } from '@/components/ui/card'
import { api, hosted } from '@/lib/atlas'

export type Project = {
  id:string
  slug:string
  removing?:boolean
  term?:{plan:string,expiresAt:number|null}
  github:{repository:string,sha:string,private?:boolean}
  deployment?:{url:string,serving:boolean,framework?:string,architecture?:string}|null
}
type Job = {id:string,provider?:string,serving?:boolean,region?:string,nodeHourlyUSD?:number,status:string,error?:string,failureStage?:string,url?:string,plan?:{framework:string,architecture:string,warnings?:string[],upgradeAdvice?:string[],placementReason?:string},createdAt:string}
const finalStates=['RUNNING','FAILED','STOPPED']

const message=(err:unknown)=>err instanceof Error?err.message:'runatlas request failed'

export default function ProjectRow({project,onRemove}:{project:Project,onRemove?:(id:string)=>void}){
  const [jobs,setJobs]=useState<Job[]>([])
  const [error,setError]=useState('')
  const [busy,setBusy]=useState(false)
  const [packageToken,key]=useState('')
  const [pr,show]=useState('')
  const [logs,setLogs]=useState<{id:string,output:string}>()
  const [logsBusy,setLogsBusy]=useState(false)
  const [logsError,setLogsError]=useState('')
  async function propose(){
    if(!confirm('Open a build pull request on '+project.github.repository+'? This creates a branch and may trigger repository checks. Review before merging.'))return
    setBusy(true);setError('')
    try{const r=await api<{url:string}>(endpoint+'/build-pr',{confirm:project.github.repository});show(r.url)}catch(e){setError(message(e))}finally{setBusy(false)}
  }
  const [health,setHealth]=useState('/')
  const [port,setPort]=useState('')
  const endpoint='/projects/'+project.slug
  const latest=jobs[0]
  const active=jobs.find(j=>j.status==='RUNNING')
  const pending=latest&&!finalStates.includes(latest.status)
  useEffect(()=>{
    let alive=true
    const refresh=()=>api<Job[]>(endpoint+'/deployments')
      .then(data=>{if(alive)setJobs(data.reverse())})
      .catch(err=>{if(alive)setError(message(err))})
    refresh()
    const timer=setInterval(refresh,3000)
    return ()=>{alive=false;clearInterval(timer)}
  },[endpoint])
  async function run(stop=false){
    setBusy(true);setError('')
    try {
      const j=await api<Job>(endpoint+(stop?'/stop':'/deployments'),stop?{}:{packageToken:packageToken||undefined,healthPath:health,port:port?Number(port):undefined})
      setJobs(previous=>[j,...previous.filter(x=>x.id!==j.id)])
    }catch(err){setError(message(err))}finally{key('');setBusy(false)}
  }
  async function remove(){
    if(!window.confirm(`Remove ${project.slug}? This stops the app and deletes its RunAtlas deployment history and domain mappings. Your GitHub repository and packages stay in your account.`))return
    setBusy(true);setError('')
    try{await api(endpoint,{confirm:project.slug},'DELETE');onRemove?.(project.id)}
    catch(err){setError(message(err))}
    finally{setBusy(false)}
  }
  async function readLogs(){
    if(!active)return
    setLogsBusy(true);setLogsError('')
    try{const {output}=await api<{output:string}>(endpoint+'/logs');setLogs({id:active.id,output})}
    catch(err){setLogsError(message(err))}
    finally{setLogsBusy(false)}
  }
  return <Card className="p-5 space-y-4">
    <div className="flex items-center justify-between gap-3 flex-wrap">
      <div><h2 className="font-semibold">{project.slug}</h2>
        <p className="text-sm text-muted-foreground break-all">{project.github.repository} · {project.github.sha.slice(0,8)}</p></div>
      <span className={'text-xs font-mono '+(latest?.status==='FAILED'?'text-red-500':latest?.status==='RUNNING'?'text-emerald-500':'')}>{latest?.status==='RUNNING' && latest.serving===false?'UNAVAILABLE':latest?.status||'IMPORTED'}</span>
    </div>
    {hosted&&<>
      <p className="text-sm">{project.term?.plan==='existing'?'Existing deployment':project.term?.expiresAt?project.term.plan+' · Expires '+new Date(project.term.expiresAt).toLocaleString():'Seven days from first successful deployment'} · <a className="underline" href="/pricing">Plans & UPI</a></p>
      <details className="text-sm space-y-3"><summary className="cursor-pointer">Configure GitHub Actions</summary>
        <p>Sign in with build pull request access. Review and merge the generated build PR, then wait for the default branch build to publish its image before deploying.</p>
        <div className="flex flex-wrap items-center gap-3">
          <Button disabled={busy} onClick={propose}>Create build PR</Button>
          {pr&&<a href={pr} target="_blank" rel="noreferrer" className="underline">Review on GitHub</a>}
          <a href={`https://github.com/${project.github.repository}/actions`} target="_blank" rel="noreferrer" className="underline">Check GitHub Actions</a>
        </div>
      </details>
      <details open={project.github.private} className="text-sm space-y-2"><summary className="cursor-pointer">Private GHCR package</summary>
        <p>Public repositories can publish private packages. If your package is private, enter a temporary classic GitHub token with read:packages. RunAtlas uses it for this pull only. Your deployed website will be public.</p>
        <Input type="password" autoComplete="off" aria-label="Private package token" placeholder="Optional read:packages token" value={packageToken} onChange={e=>key(e.target.value.trim())}/>
      </details>
    </>}
    {latest?.plan&&<p className="text-sm">{latest.plan.framework || 'Dockerfile'} · {latest.plan.architecture}{latest.provider?' · '+latest.provider:''}</p>}
    {latest?.region&&<p className="text-xs text-muted-foreground">{latest.region} · Estimated whole node rate ${latest.nodeHourlyUSD}/hour</p>}
    {latest?.plan?.placementReason&&<p className="text-sm text-muted-foreground">{latest.plan.placementReason}</p>}
    {!!latest?.plan?.upgradeAdvice?.length&&<details className="text-sm text-muted-foreground"><summary className="cursor-pointer">Framework and ARM64 upgrade guidance</summary>{latest.plan.upgradeAdvice.map(tip=><p key={tip} className="mt-2">{tip}</p>)}<a className="mt-3 inline-block underline" href={'/repositories?upgrade='+encodeURIComponent(project.github.repository)+'&original='+encodeURIComponent(project.slug)}>Test an upgraded branch separately</a></details>}
    {latest?.plan?.warnings?.map(warning=><p key={warning} className="text-sm text-amber-600">{warning}</p>)}
    {active?.url&&active.serving!==false&&<a target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-primary text-sm" href={active.url}>{active.url}<ExternalLink size={14}/></a>}
    <div className="flex items-end gap-3 flex-wrap">
      <label className="text-xs">Health path<Input className="mt-1 w-36" value={health} onChange={e=>setHealth(e.target.value)}/></label>
      <label className="text-xs">Container port<Input className="mt-1 w-32" type="number" min={1} max={65535} placeholder="Auto" value={port} onChange={e=>setPort(e.target.value)}/></label>
      <Button disabled={busy||pending||project.removing} onClick={()=>run()}>{pending?<Loader2 className="animate-spin mr-2" size={16}/>:<Rocket size={16} className="mr-2"/>}{pending?'Deploying':latest?'Redeploy':'Deploy'}</Button>
      {active&&<Button variant="outline" disabled={busy||pending||project.removing} onClick={()=>run(true)}>Stop</Button>}
      {hosted&&onRemove&&<Button variant="outline" disabled={busy||pending} onClick={remove}>Remove project</Button>}
    </div>
    {hosted&&active&&active.serving!==false&&!project.removing&&<details className="space-y-3 text-sm">
      <summary className="cursor-pointer">Runtime logs</summary>
      <p className="text-muted-foreground">Recent output from the running container. Build logs are in GitHub Actions.</p>
      <Button variant="outline" disabled={logsBusy} onClick={readLogs}>{logsBusy?'Loading…':logs?.id===active.id?'Refresh logs':'Load logs'}</Button>
      {logsError&&<p role="alert">{logsError}</p>}
      {logs&&logs.id===active.id&&<pre className="max-h-80 overflow-auto whitespace-pre-wrap break-all rounded border bg-muted p-3">{logs.output||'No runtime output yet.'}</pre>}
    </details>}
    {hosted&&<DomainForm endpoint={endpoint+'/domains'}/>}
    {latest?.error&&<p className="text-sm text-red-500">{latest.failureStage} · {latest.error}</p>}
    {error&&<p role="alert" className="text-sm text-red-500">{error}</p>}
    {!!jobs.length&&<details className="text-sm text-muted-foreground"><summary className="cursor-pointer">Deployment history ({jobs.length})</summary>{jobs.map(j=><p className="mt-2" key={j.id}>{new Date(j.createdAt).toLocaleString()} · {j.status} {j.error}</p>)}<a className="mt-3 inline-block underline" href={'/repositories?upgrade='+encodeURIComponent(project.github.repository)+'&original='+encodeURIComponent(project.slug)}>Test an upgraded branch separately</a></details>}
  </Card>
}

