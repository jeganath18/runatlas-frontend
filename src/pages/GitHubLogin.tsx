import { useEffect, useState } from 'react'
import { Github, ArrowLeft, LockKeyhole } from 'lucide-react'
import { api, signIn, hosted, consoleDestination } from '@/lib/atlas'
import { Button } from '@/components/ui/button'

export default function GitHubLogin(){
  const [ready,setReady]=useState<boolean>()
  const [error,setError]=useState('')
  const [busy,setBusy]=useState(false)
  useEffect(()=>{
    if(location.pathname==='/auth/callback'){
      const code=location.hash.slice(1)
      history.replaceState(null,'','/login')
      const verifier=sessionStorage.getItem('verifier')
      sessionStorage.removeItem('verifier')
      setBusy(true)
      const destination=consoleDestination(sessionStorage.getItem('atlas_next'))
      sessionStorage.removeItem('atlas_next')
      api<{token?:string}>('/auth/github/exchange',{code,verifier}).then(({token})=>{
        if(token)sessionStorage.setItem('atlas',token)
        else sessionStorage.removeItem('atlas')
        location.replace(destination)
      }).catch(()=>{setError('This sign-in expired. Try again.');setBusy(false)})
    }
    const refresh=()=>api<{configured:boolean}>('/auth/github/status').then(r=>setReady(r.configured)).catch(()=>setReady(false))
    refresh()
    const id=setInterval(refresh,5000)
    return ()=>clearInterval(id)
  },[])
  return <main className="min-h-screen bg-[#000000] text-white grid place-items-center px-5">
    <div className="w-full max-w-md">
      <a href="/" className="inline-flex items-center gap-2 text-sm text-zinc-400 hover:text-white mb-6"><ArrowLeft size={15}/> Back to runatlas</a>
      <section className="rounded-2xl border border-white/10 bg-[#0a0a0a] p-8 shadow-xl">
        <img src="/runatlas-white.png" alt="runatlas" className="h-10 mb-8"/>
        <h1 className="text-3xl font-semibold tracking-tight">Sign in to runatlas</h1>
        <p className="text-sm text-zinc-400 mt-3 mb-7">Choose which repositories you want to deploy.</p>
        {hosted&&<p className="mb-4 text-sm text-blue-200">Start free for seven days per app. Private repositories require separate GitHub permission.</p>}
        {location.search.includes('access=invite')&&<p role="alert" className="mb-4">This GitHub account is not on the early access list.</p>}
        <Button disabled={!ready||busy} onClick={()=>signIn(false)} className="w-full bg-white text-black hover:bg-zinc-200"><Github className="mr-2 h-4 w-4"/> {busy?'Signing in…':'Continue with GitHub'}</Button>
        <p className="text-xs mt-2 text-zinc-400">Public repositories only</p>
        <Button disabled={!ready||busy} onClick={()=>signIn(true)} variant="outline" className="mt-6 w-full bg-transparent border-white/20"><LockKeyhole className="mr-2 h-4 w-4"/>Include private repositories</Button>
        <p className="text-xs leading-5 mt-2 text-zinc-400">GitHub grants read and write access with the repo scope. Use this to import your own private repositories.</p>
        {hosted&&<><Button disabled={!ready||busy} onClick={()=>signIn(true,true)} variant="outline" className="mt-5 w-full bg-transparent">Enable build pull requests</Button>
        <p className="mt-2 text-xs text-zinc-400">Requests repo and workflow write access. You choose whether to create and merge the workflow PR.</p></>}
        {ready===false&&<p className="mt-6 text-sm text-amber-200 bg-amber-500/10 p-4 rounded-lg">GitHub login is being configured. This page checks automatically.</p>}
        {error&&<p role="alert" className="mt-4 text-red-400">{error}</p>}
      </section>
    </div>
  </main>
}
