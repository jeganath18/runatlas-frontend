import ProjectRow, { type Project } from './ProjectDeploy'
import { Card } from '@/components/ui/card'
import { Link } from 'react-router-dom'

export default function Deployments({projects,overview,failed,onRemove}:{projects:Project[],overview:boolean,failed:boolean,onRemove:(id:string)=>void}){
  if(!projects.length&&!failed)return <Card className="p-10 text-center">Import a GitHub repository to get started.</Card>
  return <>
    {overview&&<Card className="p-6 flex justify-between items-center">
      <div><h2 className="text-sm text-muted-foreground">Imported projects</h2>
        <p className="text-3xl font-semibold">{projects.length}</p>
      </div>
      <Link className="text-primary text-sm" to="/deployments">View all deployments →</Link>
    </Card>}
    {(overview?projects.slice(0,3):projects).map(p=><ProjectRow project={p} key={p.id} onRemove={overview?undefined:onRemove}/>)}
  </>
}
