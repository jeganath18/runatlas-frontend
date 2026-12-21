import { useEffect, useRef, useState } from 'react'
import { api } from '@/lib/atlas'

const intervalMs = 5000

export default function LiveLogs({projectEndpoint}:{projectEndpoint:string}) {
  const [output,setOutput]=useState<string>()
  const [error,setError]=useState('')
  const terminal=useRef<HTMLPreElement>(null)
  const follow=useRef(true)

  useEffect(()=>{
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
  },[projectEndpoint])

  useEffect(()=>{
    if(follow.current&&terminal.current)terminal.current.scrollTop=terminal.current.scrollHeight
  },[output])

  return <div className="space-y-3 text-sm">
    <p className="text-muted-foreground">Container output refreshes every five seconds on this page. Build logs are in GitHub Actions.</p>
    {error&&<p role="status" className="text-muted-foreground">{error} Retrying…</p>}
    <pre ref={terminal} tabIndex={0} aria-label="Recent runtime output"
      onScroll={event=>{
        const view=event.currentTarget
        follow.current=view.scrollHeight-view.scrollTop-view.clientHeight<24
      }}
      className="min-h-36 max-h-80 overflow-auto whitespace-pre-wrap break-all rounded-lg border bg-black p-4 font-mono text-xs leading-relaxed text-zinc-100">
      {output||(output===''?'No runtime output yet.':error?'Waiting to reconnect…':'Loading runtime logs…')}
    </pre>
  </div>
}
