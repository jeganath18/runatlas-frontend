import {useEffect,useState} from 'react'
import {api} from '@/lib/atlas'
import {Button} from '@/components/ui/button'
import {Input} from '@/components/ui/input'
type Domain={id:string,hostname:string,status:string,instructions:{txt:{name:string,value:string},target:string}}
export default function DomainForm({endpoint}:{endpoint:string}){
  const [domains,set]=useState<Domain[]>([])
  const [host,update]=useState('')
  const [error,fail]=useState('')
  const [busy,lock]=useState(false)
  async function refresh(){set(await api<Domain[]>(endpoint))}
  useEffect(()=>{refresh().catch(e=>fail(e.message))},[endpoint])
  async function submit(id?:string){
    lock(true);fail('')
    try{
      await api(endpoint+(id?'/'+id+'/verify':''),id?{}:{hostname:host.trim()})
      if(!id)update('')
      await refresh()
    }catch(e){fail(e instanceof Error?e.message:'Verification failed')}finally{lock(false)}
  }
  return <details className="text-sm"><summary className="cursor-pointer">Custom domain · Free</summary>
    <form className="flex gap-2 my-3" onSubmit={e=>{e.preventDefault();submit()}}>
      <Input aria-label="Domain name" placeholder="www.example.com" value={host} onChange={e=>update(e.target.value)} required/>
      <Button disabled={busy}>Add domain</Button>
    </form>
    {error&&<p role="alert" className="text-red-500">{error}</p>}
    {domains.map(d=><div className="space-y-2 py-2 break-all" key={d.id}>
      <strong>{d.hostname} · {d.status}</strong>
      <p>TXT {d.instructions.txt.name} → <code>{d.instructions.txt.value}</code></p>
      <p>CNAME {d.hostname} → {d.instructions.target}</p>
      {d.status==='active'?<a href={'https://'+d.hostname} target="_blank" rel="noreferrer">Visit site ↗</a>:<Button disabled={busy} onClick={()=>submit(d.id)}>Verify DNS</Button>}
    </div>)}
  </details>
}
