import { useState } from 'react'
import { GitBranch, Lock } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card } from '@/components/ui/card'
import { api } from '@/lib/atlas'

export type Repo = {id:number,repository:string,private:boolean,defaultBranch:string}
const message=(err:unknown)=>err instanceof Error?err.message:'runatlas request failed'

export default function Repositories({repos,number,setNumber}:{repos:Repo[],number:number,setNumber:(n:number)=>void}){
  const [error,setError]=useState('')
  const [busy,setBusy]=useState(false)
  const params=new URLSearchParams(location.search)
  const upgrade=params.get('upgrade')
  const [repository,setRepository]=useState(upgrade||'')
  const [slug,setSlug]=useState(upgrade?(params.get('original')||'app').slice(0,49)+'-upgrade':'')
  const [ref,setRef]=useState('')
  function select(name:string){
    setRepository(name)
    setSlug((name.split('/')[1]||'').toLowerCase().replace(/[^a-z0-9-]/g,'-').slice(0,62))
    setRef('')
  }
  async function importRepo(){
    setBusy(true);setError('')
    try{
      await api('/github/import',{slug,repository,ref})
      location.assign('/deployments')
    }catch(e){setError(message(e))}finally{setBusy(false)}
  }
  return <>
    {error&&<p role="alert" className="text-red-500">{error}</p>}
        {upgrade&&<p className="text-sm">Enter the branch or commit containing your dependency updates. The new project gets its own URL so you can compare it with the current release.</p>}
        <form onSubmit={e=>{e.preventDefault();importRepo()}}>
          <Card className="p-5 grid gap-4 sm:grid-cols-2">
            <label className="text-sm sm:col-span-2">GitHub repository<Input required className="mt-2" placeholder="owner/repository" value={repository} onChange={e=>select(e.target.value)}/></label>
            <label className="text-sm">Project slug<Input required pattern="[a-z][a-z0-9\-]{0,60}[a-z0-9]" className="mt-2" value={slug} onChange={e=>setSlug(e.target.value)}/></label>
            <label className="text-sm">Branch, tag or SHA<Input className="mt-2" required={!!upgrade} placeholder={upgrade?"Upgrade branch":"Default branch"} value={ref} onChange={e=>setRef(e.target.value)}/></label>
            <p className="text-xs text-muted-foreground">Import your own repository. runatlas deploys the latest published default-branch commit. Private images require package access.</p>
            <Button disabled={busy||!repository}>{busy?'Importing…':'Import repository'}</Button>
          </Card>
        </form>
        <Card className="divide-y">{repos.map(r=><button className="flex w-full text-left items-center gap-3 p-4 hover:bg-muted" key={r.id} onClick={()=>{select(r.repository);window.scrollTo(0,0)}}>
          {r.private?<Lock size={16}/>:<GitBranch size={16}/>}<span className="break-all">{r.repository}</span><span className="ml-auto text-xs text-muted-foreground">{r.defaultBranch}</span>
        </button>)}</Card>
        <div className="flex items-center gap-3"><Button variant="outline" disabled={number===1} onClick={()=>setNumber(number-1)}>Previous</Button>{number}<Button variant="outline" disabled={repos.length<30} onClick={()=>setNumber(number+1)}>Next</Button></div>
  </>
}
