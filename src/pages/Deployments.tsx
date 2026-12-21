import { ArrowUpRight, Box, ChevronRight, GitBranch } from 'lucide-react'
import { Link } from 'react-router-dom'
import type { Project } from './ProjectDeploy'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { DeploymentStatus } from './DeploymentStatus'

export default function Deployments({projects,failed}:{projects:Project[],failed:boolean}){
  if(!projects.length&&!failed)return <Card className="border-dashed p-10 text-center">
    <Box className="mx-auto mb-4 text-muted-foreground" aria-hidden="true"/>
    <h2 className="font-semibold">No projects yet</h2>
    <p className="mt-1 text-sm text-muted-foreground">Import a GitHub repository to create your first deployment.</p>
    <Button asChild className="mt-4"><Link to="/repositories">Import repository</Link></Button>
  </Card>

  return <ul className="grid gap-4 sm:grid-cols-2">
    {projects.map(({id,slug,github,deployment,latestDeployment,build,removing})=><li key={id}>
      <Card className="relative flex h-full flex-col overflow-hidden transition-colors hover:border-foreground/40 focus-within:border-foreground/40">
        <Link to={'/deployments/'+slug} className="group flex min-h-28 items-start gap-4 p-5 focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2">
          <span className="rounded-xl border bg-muted p-3"><Box size={20} aria-hidden="true"/></span>
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="break-all text-lg font-semibold tracking-tight">{slug}</h2>
              <DeploymentStatus status={deployment?'RUNNING':latestDeployment?.status} serving={deployment?.serving} build={build?.state} removing={removing}/>
            </div>
            <p className="mt-1 flex items-center gap-1.5 text-sm text-muted-foreground">
              <GitBranch size={14} className="shrink-0" aria-hidden="true"/><span className="truncate">{github.repository}</span>
            </p>
          </div>
          <ChevronRight size={18} className="mt-1 shrink-0 text-muted-foreground group-hover:text-foreground" aria-hidden="true"/>
        </Link>
        <div className="mt-auto flex min-w-0 items-center justify-between gap-3 border-t bg-muted/30 px-5 py-3 text-sm">
          {deployment?.serving
            ? <a href={deployment.url} target="_blank" rel="noreferrer" className="inline-flex min-w-0 items-center gap-2 font-medium underline-offset-4 hover:underline">
                <span className="truncate">{new URL(deployment.url).host}</span><ArrowUpRight size={15} className="shrink-0" aria-hidden="true"/>
              </a>
            : <span className="text-muted-foreground">No live URL</span>}
          {deployment?.architecture&&<span className="shrink-0 font-mono text-xs uppercase text-muted-foreground">{deployment.architecture}</span>}
        </div>
      </Card>
    </li>)}
  </ul>
}
