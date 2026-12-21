import {useEffect,useState} from 'react'
import {api} from '@/lib/atlas'
import {defaultPrices,monthlyPrice,suggestedPricingRegion,type MonthlyPrices,type PricingRegion} from '@/lib/pricing'
import {Button} from '@/components/ui/button'
import {Input} from '@/components/ui/input'
import {ConsoleLayout} from '@/components/layout/ConsoleLayout'
import type {Project} from './ProjectDeploy'

type Order={id:string,slug:string,utr:string,owner:string,amount:number,state:string,submitted:number}
type Info=MonthlyPrices & {enabled:boolean,upi:string|null,payee:string|null,paidUntil:number|null,admin:boolean,orders:Order[]}
const date=(n:number)=>new Date(n).toLocaleString()
function Pricing({info,region}:{info:MonthlyPrices,region:PricingRegion}){
  return <div className="grid gap-5 md:grid-cols-3 text-left">
    {[
      ['Free','7 days','One active app. A separate seven-day trial starts when each repository first goes live. No payment required.','/login','Start free'],
      ['Monthly',monthlyPrice(info,region),'Up to three active apps. One calendar month from payment approval.','/pricing','View checkout'],
      ['Bulk','Contact us','Need more than three applications? Contact us for pricing and capacity.',info.contact?'mailto:'+info.contact+'?subject=RunAtlas%20bulk%20hosting':'','Contact sales']
    ].map(([name,cost,desc,link,label])=><section key={name} className="flex flex-col border border-current/20 rounded-2xl p-6 gap-4">
      <p className="font-medium">{name}</p><h3 className="text-3xl font-semibold">{cost}</h3>
      <p className="text-sm opacity-80 flex-1">{desc}</p><p className="text-sm">Custom domains and HTTPS included</p>
      {link&&<a className="font-medium text-blue-500" href={link}>{label} →</a>}
    </section>)}
  </div>
}
export default function Billing(){
  const [data,set]=useState<Info>()
  const [region,setRegion]=useState<PricingRegion>(suggestedPricingRegion)
  const [apps,projects]=useState<Project[]>([])
  const [name,user]=useState('')
  const [id,choose]=useState('')
  const [utr,input]=useState('')
  const [error,fail]=useState('')
  const [busy,lock]=useState(false)
  async function load(){
    const [info,p,me]=await Promise.all([api<Info>('/billing'),api<Project[]>('/projects'),api<{account:{login:string}}>('/me')])
    set(info);projects(p);user(me.account.login);choose(p[0]?.id||'')
  }
  useEffect(()=>{load().catch(e=>fail(e.message))},[])
  async function submit(route:string,body:object){
    lock(true);fail('')
    try{await api('/billing/'+route,body);input('');await load()}catch(e){fail((e as Error).message)}finally{lock(false)}
  }
  const pay=region==='india'&&data?.enabled&&data.upi&&data.payee?'upi://pay?'+new URLSearchParams({pa:data.upi,pn:data.payee,am:String(data.amount),cu:'INR',tn:'RunAtlas '+name}).toString().replace(/\+/g,'%20'):''
  return <ConsoleLayout name={name} email="" plan="free"><div className="mx-auto max-w-5xl space-y-7">
    <h1 className="text-3xl font-bold">Plans & payments</h1>
    <label className="flex items-center gap-3 text-sm">Billing region<select className="rounded border bg-background px-3 py-2" value={region} onChange={event=>setRegion(event.target.value as PricingRegion)}>
      <option value="india">India · INR</option>
      <option value="international">International · USD</option>
    </select></label>
    <Pricing info={data||defaultPrices} region={region}/>
    <p>Each new app gets 256 MiB RAM and 0.33 CPU. On expiry we remove the app, deployment history and domain routing. Your GitHub repository and packages stay in your account.</p>
    {error&&<p role="alert" className="text-red-500">{error}</p>}
    {data&&<section className="rounded-xl border p-6 space-y-4">
      <h2 className="text-xl font-semibold">Monthly access · {monthlyPrice(data,region)}</h2>
      {data.paidUntil&&data.paidUntil>Date.now()&&<p>Paid through {date(data.paidUntil)}</p>}
      {region==='international'?<div className="space-y-3">
        <p>Contact us for international payment instructions. Your month starts after we verify payment.</p>
        {data.contact&&<a className="inline-flex rounded-md bg-primary px-4 py-2 text-primary-foreground" href={'mailto:'+data.contact+'?subject='+encodeURIComponent('RunAtlas international monthly plan · '+monthlyPrice(data,'international'))}>Request payment instructions</a>}
      </div>:!apps.length?<a href="/repositories" className="underline">Import an app before checkout</a>:pay?<>
        <p>Pay {data.payee} at <strong>{data.upi}</strong>. Verify the recipient in your UPI app before paying. Approval is manual. Pay before expiry to allow time for review.</p>
        <a className="inline-flex px-4 py-2 rounded-md bg-blue-600 text-white" href={pay}>Pay {monthlyPrice(data,region)} by UPI</a>
        <form className="flex flex-wrap gap-3" onSubmit={e=>{e.preventDefault();submit(id+'/submit',{utr})}}>
          <Input className="max-w-xs" aria-label="UPI reference" required inputMode="numeric" pattern="[0-9]{12}" placeholder="12-digit UPI reference" value={utr} onChange={e=>input(e.target.value.trim())}/>
          <Button disabled={busy}>Submit for review</Button>
        </form>
        <p className="text-sm text-muted-foreground">Never enter a UPI PIN here. Contact {data.contact} for payment support.</p>
      </>:<p>Contact {data.contact} for availability before paying.</p>}
    </section>}
    {data?.orders.slice().reverse().map(o=><section key={o.id} className="rounded-lg p-4 border space-y-2">
      <p>{o.slug} · ₹{o.amount} · {o.state} · {date(o.submitted)}</p>
      <p>UPI reference {o.utr}</p>
      {data.admin&&o.state==='pending'&&<div className="flex flex-wrap gap-3">
        <p className="w-full">Account {o.owner}. Verify the exact credit in your bank before approval.</p>
        {['approve','reject'].map(decision=><Button key={decision} disabled={busy} onClick={()=>{if(confirm(decision+' ₹'+o.amount+' for '+o.owner+' (UTR '+o.utr+')?'))submit(o.id+'/review',{decision})}}>{decision==='approve'?'Verified in bank · Approve':'Reject'}</Button>)}
      </div>}
    </section>)}
  </div></ConsoleLayout>
}
