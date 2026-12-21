import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { ArrowLeft, Loader2 } from 'lucide-react'
import { ConsoleLayout } from '@/components/layout/ConsoleLayout'
import { Button } from '@/components/ui/button'
import { api } from '@/lib/atlas'
import Deployments from './Deployments'
import Repositories, {type Repo} from './Repositories'
import ProjectDeploy, { type Project } from './ProjectDeploy'
import Overview, {type Account} from './Overview'

const message=(err:unknown)=>err instanceof Error?err.message:'runatlas request failed'

export default function Workspace({page}:{page:string}){
  const {slug}=useParams()
  const navigate=useNavigate()
  const [me,setMe]=useState<Account>()
  const [repos,setRepos]=useState<Repo[]>([])
  const [projects,setProjects]=useState<Project[]>([])
  const [number,setNumber]=useState(1)
  const [error,setError]=useState('')
  const [notice,setNotice]=useState('')
  useEffect(()=>{
    if(page!=='deployments')return
    const message=sessionStorage.getItem('atlas_import_message')
    if(message){sessionStorage.removeItem('atlas_import_message');setNotice(message)}
  },[page])
  const [loading,setLoading]=useState(true)
  const browse=page==='repositories'
  const overview=page==='dashboard'
  const detail=page==='project'
  const project=detail?projects.find(project=>project.slug===slug):null
  useEffect(()=>{
    let alive=true
    setLoading(true)
    const refresh=()=>Promise.all([api<Account>('/me'),api<Project[]>('/projects'),browse?api<Repo[]>('/github/repos?page='+number):Promise.resolve([])])
      .then(([account,data,list])=>{if(alive){setMe(account);setProjects(data.reverse());setRepos(list);setError('')}})
      .catch(e=>{if(alive)setError(message(e))})
      .finally(()=>{if(alive)setLoading(false)})
    void refresh()
    const timer=overview||detail||page==='deployments'?setInterval(refresh,15000):undefined
    return ()=>{alive=false;clearInterval(timer)}
  },[number,browse,overview,detail,page])
  return <ConsoleLayout name={me?.account.login||'GitHub'} email="" plan={me?.plan||"free"}>
    <div className="max-w-6xl mx-auto space-y-6">
      {detail?<Link to="/deployments" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground"><ArrowLeft size={16} aria-hidden="true"/>All deployments</Link>:<header className="flex justify-between flex-wrap gap-4 items-center">
        <div><h1 className="text-3xl font-semibold tracking-tight capitalize">{page}</h1>
          <p className="text-muted-foreground mt-1 text-sm">{page==='deployments'?'Open a project to manage its deployments, domains, and runtime logs.':me?.account.login&&[me.account.login,me.privateAccess?'Public and private repositories':'Public repositories'].join(' · ')}</p></div>
        {browse?<Button asChild variant="outline"><Link to="/login?next=%2Frepositories">Reconnect GitHub</Link></Button>:<Button asChild><Link to="/repositories">Import repository</Link></Button>}
      </header>}
      {notice&&<p role="status" className="rounded border p-3 text-sm">{notice}</p>}
      {error&&<p role="alert" className="text-red-500">{error}</p>}
      {loading?<Loader2 className="animate-spin"/>:browse?<>
        <Repositories workflowAccess={!!me?.workflowAccess} repos={repos} number={number} setNumber={setNumber}/>
      </>:overview?(me&&<Overview projects={projects} account={me}/>)
        :detail?(project?<ProjectDeploy project={project} key={project.id} onRemove={()=>navigate('/deployments',{replace:true})}/>:!error&&<p>Project not found.</p>)
        :<Deployments projects={projects} failed={!!error}/>}
    </div>
  </ConsoleLayout>
}
