import { useEffect, useRef, useState } from 'react'
import { api } from '@/lib/atlas'

const intervalMs = 5000

export default function LiveLogs({projectEndpoint}:{projectEndpoint:string}) {
  const [open,setOpen]=useState(false)
  const [output,setOutput]=useState<string>()
  const [error,setError]=useState('')
  const terminal=useRef<HTMLPreElement>(null)
  const follow=useRef(true)

  useEffect(()=>{
    if(!open)return
    const controller=new AbortController()
    let timer:ReturnType<typeof setTimeout>|undefined
    let running=false

    async function refresh(){
      if(document.hidden||running||controller.signal.aborted)return
      running=true
      try{
        const {output}=await api<{output:string}>(projectEndpoint+'/logs',undefined,'GET',controller.signal)
        if(!controller.signal.aborted){setOutput(output);setError('')}
      }catch(err){
        if(!controller.signal.aborted)setError(err instanceof Error?err.message:'Could not load runtime logs.')
      }finally{
        running=false
        if(!document.hidden&&!controller.signal.aborted)timer=setTimeout(refresh,intervalMs)
      }
    }

    function visibilityChanged(){
      clearTimeout(timer)
      if(!document.hidden)void refresh()
    }

    void refresh()
    document.addEventListener('visibilitychange',visibilityChanged)
    return ()=>{
      controller.abort()
      clearTimeout(timer)
      document.removeEventListener('visibilitychange',visibilityChanged)
    }
  },[open,projectEndpoint])

  useEffect(()=>{
    if(open&&follow.current&&terminal.current)terminal.current.scrollTop=terminal.current.scrollHeight
  },[output,open])

  return <details className="space-y-2 text-sm" onToggle={event=>setOpen(event.currentTarget.open)}>
    <summary className="cursor-pointer">Live deployment logs</summary>
    <p className="text-muted-foreground">Recent container output refreshes every 5 seconds while open. Build logs are in GitHub Actions.</p>
    {error&&<p role="status" className="text-muted-foreground">{error} Retrying while this panel is open.</p>}
    {open&&<pre ref={terminal} tabIndex={0} aria-label="Recent runtime output"
      onScroll={event=>{
        const view=event.currentTarget
        follow.current=view.scrollHeight-view.scrollTop-view.clientHeight<24
      }}
      className="max-h-80 overflow-auto whitespace-pre-wrap break-all rounded border bg-muted p-3">
      {output||(output===''?'No runtime output yet.':error?'Waiting to reconnect…':'Loading runtime logs…')}
    </pre>}
  </details>
}
