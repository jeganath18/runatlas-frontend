import { CircleDollarSign, ExternalLink, GitBranch, Rocket } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Card } from '@/components/ui/card'
import type { Project } from './ProjectDeploy'

export type Account = {
  account: { login: string }
  privateAccess: boolean
  workflowAccess?: boolean
  plan: 'free' | 'monthly'
  paidUntil: number | null
  testUntil?: number
  activeLimit: number | null
  importLimit: number | null
}

export default function Overview({projects,account}:{projects:Project[],account:Account}) {
  const deployments=projects.filter(project=>project.deployment)
  const live=deployments.filter(project=>project.deployment?.serving)
  return <>
    <div className="grid gap-3 sm:grid-cols-3">
      <Card className="p-5">
        <Rocket className="mb-3 h-5 w-5" aria-hidden="true"/>
        <h2 className="text-sm text-muted-foreground">Live deployments</h2>
        <p className="mt-1 text-3xl font-semibold">{live.length}</p>
        {deployments.length>live.length&&<p className="mt-2 text-sm text-muted-foreground">{deployments.length-live.length} temporarily unavailable</p>}
      </Card>
      <Card className="p-5">
        <GitBranch className="mb-3 h-5 w-5" aria-hidden="true"/>
        <h2 className="text-sm text-muted-foreground">Imported repositories</h2>
        <p className="mt-1 text-3xl font-semibold">{projects.length}{account.importLimit!==null&&<span className="text-base text-muted-foreground"> / {account.importLimit}</span>}</p>
        <Link to="/repositories" className="mt-2 inline-block text-sm underline">Import a repository</Link>
      </Card>
      <Card className="p-5">
        <CircleDollarSign className="mb-3 h-5 w-5" aria-hidden="true"/>
        <h2 className="text-sm text-muted-foreground">Your plan</h2>
        <p className="mt-1 text-3xl font-semibold">{account.testUntil?'Monthly (Test)':account.plan==='monthly'?'Monthly':'Free'}</p>
        {account.activeLimit!==null&&<p className="mt-2 text-sm text-muted-foreground">{account.activeLimit} active {account.activeLimit===1?'app':'apps'} included</p>}
        {account.paidUntil&&<p className="text-sm text-muted-foreground">Paid through {new Date(account.paidUntil).toLocaleDateString()}</p>}
        {account.testUntil&&<p className="text-sm text-muted-foreground">Test access through {new Date(account.testUntil).toLocaleDateString()}</p>}
        <Link to="/pricing" className="mt-2 inline-block text-sm underline">Plans &amp; payments</Link>
      </Card>
    </div>
    <Card className="p-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="font-semibold">Active deployments</h2>
        <Link to="/deployments" className="text-sm underline">Manage deployments</Link>
      </div>
      {!deployments.length?<p className="mt-3 text-sm text-muted-foreground">No running deployments yet.</p>:<ul className="mt-3 divide-y">
        {deployments.map(({id,slug,deployment})=>deployment&&<li className="flex flex-wrap items-center justify-between gap-2 py-3" key={id}>
          <div><Link to={'/deployments/'+slug} className="font-medium hover:underline">{slug}</Link><p className="text-sm text-muted-foreground">{[deployment.framework,deployment.architecture].filter(Boolean).join(' · ') || 'Container'}</p></div>
          {deployment.serving
            ? <a href={deployment.url} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-sm underline">Open live app <ExternalLink size={14} aria-hidden="true"/></a>
            : <span className="text-sm text-muted-foreground">Temporarily unavailable</span>}
        </li>)}
      </ul>}
    </Card>
    <Card className="p-5">
      <h2 className="font-semibold">Imported repositories</h2>
      {!projects.length?<p className="mt-3 text-sm text-muted-foreground">Import a GitHub repository to get started.</p>:<ul className="mt-3 divide-y">
        {projects.map(project=><li key={project.id} className="flex flex-wrap justify-between gap-2 py-3 text-sm">
          <a href={`https://github.com/${project.github.repository}`} target="_blank" rel="noreferrer" className="break-all underline">{project.github.repository}</a>
          <span className="text-muted-foreground">{project.github.private?'Private':'Public'} · {project.deployment?'Deployed':project.removing?'Removing':'Imported'}</span>
        </li>)}
      </ul>}
    </Card>
  </>
}
