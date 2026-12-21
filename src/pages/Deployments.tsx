import ProjectRow, { type Project } from './ProjectDeploy'
import { Card } from '@/components/ui/card'

export default function Deployments({projects,failed,onRemove}:{projects:Project[],failed:boolean,onRemove:(id:string)=>void}){
  if(!projects.length&&!failed)return <Card className="p-10 text-center">Import a GitHub repository to get started.</Card>
  return <>{projects.map(project=><ProjectRow project={project} key={project.id} onRemove={onRemove}/>)}</>
}
