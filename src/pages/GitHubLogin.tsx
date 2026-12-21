import { useEffect, useState } from 'react'
import { Github, ArrowLeft } from 'lucide-react'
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
        {location.search.includes('access=invite')&&<p role="alert" className="mb-4">This GitHub account is not on the early access list.</p>}
        {location.search.includes('access=permissions')&&<p role="alert" className="mb-4">GitHub did not grant repository and workflow access. Sign in again and review the permissions.</p>}
        <Button disabled={!ready||busy} onClick={()=>{setError('');void signIn().catch(()=>setError('Could not start GitHub sign-in. Try again.'))}} className="w-full bg-white text-black hover:bg-zinc-200"><Github className="mr-2 h-4 w-4"/> {busy?'Signing in…':'Continue with GitHub'}</Button>
        <p className="mt-3 text-sm leading-relaxed text-zinc-400">{hosted
          ? 'GitHub will ask for read and write access to repositories and workflows. RunAtlas opens build pull requests on repos you import. You review and merge each pull request on GitHub.'
          : 'GitHub will ask for repository access so RunAtlas can import your public and private repositories.'}</p>
        {ready===false&&<p className="mt-6 text-sm text-amber-200 bg-amber-500/10 p-4 rounded-lg">GitHub login is being configured. This page checks automatically.</p>}
        {error&&<p role="alert" className="mt-4 text-red-400">{error}</p>}
      </section>
    </div>
  </main>
}
