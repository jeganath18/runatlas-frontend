import {useEffect,useState} from 'react'
import {api} from '@/lib/atlas'
import {defaultPrices,monthlyPrice,suggestedPricingRegion,type MonthlyPrices,type PricingRegion} from '@/lib/pricing'
import {Button} from '@/components/ui/button'
import {Input} from '@/components/ui/input'
import {ConsoleLayout} from '@/components/layout/ConsoleLayout'
import type {Project} from './ProjectDeploy'
import { Check } from 'lucide-react'
import { IncludedServices, PricingComparison } from './PricingDetails'

type Order={id:string,slug:string,utr:string,owner:string,amount:number,state:string,submitted:number}
type Info=MonthlyPrices & {enabled:boolean,upi:string|null,payee:string|null,paidUntil:number|null,testUntil?:number,admin:boolean,orders:Order[],
  gateway?:{enabled:boolean,international:boolean,available:boolean,test?:boolean,last:{currency:string,amount:number,state:string}|null}}
const date=(n:number)=>new Date(n).toLocaleString()
function Pricing({info,region}:{info:MonthlyPrices,region:PricingRegion}){
  const plans=[
    {name:'Free Trial',cost:region==='india'?'₹0':'$0',period:'/ 7 days',features:['1 active app','Trial starts at the repo’s first successful launch','No payment required'],link:'/repositories',label:'Import a repository'},
    {name:'Monthly',cost:monthlyPrice(info,region),period:'/ month',features:['Up to 3 active apps','One calendar month from payment',region==='india'?'UPI in India':'International card checkout'],link:'#checkout',label:'Go to checkout'},
    {name:'Bulk',cost:'Custom',features:['4+ containers','Higher capacity by arrangement'],link:info.contact?'mailto:'+info.contact+'?subject=RunAtlas%20bulk%20hosting':'',label:'Contact sales'},
  ]
  return <div className="grid gap-4 md:grid-cols-3">
    {plans.map(({name,cost,period,features,link,label})=><section key={name} className={'flex flex-col gap-4 rounded-xl border p-5 md:p-6 '+(name==='Monthly'?'border-foreground/50 bg-muted/40':'')}>
      <h2 className="font-medium">{name}</h2>
      <p className="text-3xl font-semibold tracking-tight">{cost} <span className="text-sm font-normal text-muted-foreground">{period}</span></p>
      {link&&<Button asChild variant={name==='Monthly'?'default':'outline'}><a href={link}>{label}</a></Button>}
      <ul className="space-y-3 border-t pt-4 text-sm">
        {features.map(feature=><li key={feature} className="flex items-start gap-2"><Check className="mt-0.5 shrink-0" size={15} aria-hidden="true"/>{feature}</li>)}
      </ul>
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
  const gateway=data?.gateway
  async function load(){
    const [info,p,me]=await Promise.all([api<Info>('/billing'),api<Project[]>('/projects'),api<{account:{login:string}}>('/me')])
    set(info);projects(p);user(me.account.login);choose(p[0]?.id||'')
  }
  useEffect(()=>{load().catch(e=>fail(e.message))},[])
  useEffect(()=>{
    if(gateway?.last?.state!=='pending')return
    const controller=new AbortController()
    const timer=setInterval(()=>{
      if(!document.hidden)void api<Info>('/billing',undefined,'GET',controller.signal).then(set).catch(()=>{})
    },5000)
    return ()=>{clearInterval(timer);controller.abort()}
  },[gateway?.last?.state])
  async function openCheckout(){
    lock(true);fail('')
    try{
      const {url}=await api<{url:string}>('/billing/razorpay/checkout',{currency:region==='india'?'INR':'USD'})
      location.assign(url)
    }catch(e){fail((e as Error).message);lock(false)}
  }
  async function submit(route:string,body:object){
    lock(true);fail('')
    try{await api('/billing/'+route,body);input('');await load()}catch(e){fail((e as Error).message)}finally{lock(false)}
  }
  const pay=region==='india'&&data?.enabled&&data.upi&&data.payee?'upi://pay?'+new URLSearchParams({pa:data.upi,pn:data.payee,am:String(data.amount),cu:'INR',tn:'RunAtlas '+name}).toString().replace(/\+/g,'%20'):''
  return <ConsoleLayout name={name} email="" plan={Math.max(data?.paidUntil??0,data?.testUntil??0)>Date.now()?'monthly':'free'}><div className="mx-auto max-w-5xl space-y-7">
    <header className="flex flex-wrap items-end justify-between gap-4">
    <div><h1 className="text-3xl font-semibold tracking-tight">Plans &amp; payments</h1><p className="mt-1 text-sm text-muted-foreground">Container hosting in Mumbai with custom domains on Free and Monthly.</p></div>
    <label className="flex items-center gap-3 text-sm">Billing region<select className="rounded-md border bg-background px-3 py-2" value={region} onChange={event=>setRegion(event.target.value as PricingRegion)}>
      <option value="india">India · INR</option>
      <option value="international">International · USD</option>
    </select></label></header>
    <Pricing info={data||defaultPrices} region={region}/>
    <IncludedServices/>
    {error&&<p role="alert" className="text-red-500">{error}</p>}
    <div id="checkout" className="scroll-mt-20">
    {data&&<section className="rounded-xl border p-6 space-y-4">
      <h2 className="text-xl font-semibold">Monthly access · {monthlyPrice(data,region)}</h2>
      {data.paidUntil&&data.paidUntil>Date.now()&&<p>Paid through {date(data.paidUntil)}</p>}
      {gateway?.test&&<p className="rounded-md border px-3 py-2 text-sm"><strong>Razorpay test mode.</strong> Use test payment details. A successful test unlocks Monthly test access for your admin account without a charge.</p>}
      {gateway?.test&&data.testUntil&&<p role="status">Monthly test access is active through {date(data.testUntil)}. Up to three active apps are included.</p>}
      {gateway?.last?.state==='pending'&&<p role="status">A {gateway.last.currency} checkout is open. This page updates after Razorpay confirms payment.</p>}
      {gateway?.enabled&&(region==='india'||gateway.international)?<>
        <p>{region==='india'?'Pay with UPI or an eligible card.':'Pay in USD with an eligible international card.'} This is a one-time payment for one month.</p>
        {gateway.available?<Button disabled={busy} onClick={openCheckout}>{busy?'Opening checkout…':gateway.test?`Test ${monthlyPrice(data,region)} checkout`:`Pay ${monthlyPrice(data,region)} with Razorpay`}</Button>
          :<p>No monthly checkout capacity is available right now.</p>}
      </>:region==='international'?<p>International card checkout is currently unavailable.</p>
      :!apps.length&&!gateway?.enabled?<a href="/repositories" className="underline">Import an app to use manual UPI checkout</a>:pay?<>
        <p>Pay {data.payee} at <strong>{data.upi}</strong>. Verify the recipient in your UPI app before paying. Approval is manual. Pay before expiry to allow time for review.</p>
        <Button asChild><a href={pay}>Pay {monthlyPrice(data,region)} by UPI</a></Button>
        <form className="flex flex-wrap gap-3" onSubmit={e=>{e.preventDefault();submit(id+'/submit',{utr})}}>
          <Input className="max-w-xs" aria-label="UPI reference" required inputMode="numeric" pattern="[0-9]{12}" placeholder="12-digit UPI reference" value={utr} onChange={e=>input(e.target.value.trim())}/>
          <Button disabled={busy}>Submit for review</Button>
        </form>
        <p className="text-sm text-muted-foreground">Never enter a UPI PIN here. Contact {data.contact} for payment support.</p>
      </>:<p>Contact {data.contact} for availability before paying.</p>}
    </section>}
    </div>
    {data?.orders.slice().reverse().map(o=><section key={o.id} className="rounded-lg p-4 border space-y-2">
      <p>{o.slug} · ₹{o.amount} · {o.state} · {date(o.submitted)}</p>
      <p>UPI reference {o.utr}</p>
      {data.admin&&o.state==='pending'&&<div className="flex flex-wrap gap-3">
        <p className="w-full">Account {o.owner}. Verify the exact credit in your bank before approval.</p>
        {['approve','reject'].map(decision=><Button key={decision} disabled={busy} onClick={()=>{if(confirm(decision+' ₹'+o.amount+' for '+o.owner+' (UTR '+o.utr+')?'))submit(o.id+'/review',{decision})}}>{decision==='approve'?'Verified in bank · Approve':'Reject'}</Button>)}
      </div>}
    </section>)}
    <PricingComparison prices={data}/>
  </div></ConsoleLayout>
}
