import { ArrowUpRight, Check } from 'lucide-react'
import { defaultPrices, monthlyPrice, type MonthlyPrices } from '@/lib/pricing'

const included = [
  'GitHub import and build PRs for public and private repos',
  'GitHub Actions builds and images in your GitHub Container Registry',
  'Mumbai ARM64 hosting with HTTP readiness checks',
  'RunAtlas subdomain, custom domains, and automatic HTTPS',
  'Runtime logs and automatic cleanup at expiry',
]

export function IncludedServices() {
  return <section aria-labelledby="included-services" className="mt-7 rounded-xl border bg-muted/30 p-5 md:p-6">
    <h3 id="included-services" className="text-lg font-semibold">Included with Free and Monthly</h3>
    <ul className="mt-4 grid gap-3 text-sm sm:grid-cols-2">
      {included.map(service=><li key={service} className="flex items-start gap-2">
        <Check className="mt-0.5 shrink-0" size={15} aria-hidden="true"/>{service}
      </li>)}
    </ul>
    <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
      Each container gets 256 MiB RAM and 0.33 vCPU. Apps run without persistent storage or outbound network access.
      GitHub Actions and GHCR follow your GitHub account’s quotas and billing.
    </p>
  </section>
}

const competitors = [
  {plan:'Vercel Pro',price:'$20 / month',detail:'Platform fee includes one deploying seat and $20 in usage credit. Extra seats and usage can add to the bill.',url:'https://vercel.com/docs/plans/pro-plan'},
  {plan:'Render Starter',price:'$7 / service / month',detail:'0.5 CPU and 512 MB RAM per paid service. Three Starter services cost $21/month for compute.',url:'https://render.com/pricing'},
  {plan:'Railway Hobby',price:'$5 / month minimum',detail:'Includes $5 in resource usage. Additional usage is metered.',url:'https://docs.railway.com/pricing/plans'},
  {plan:'Fly.io Machines',price:'Usage-based',detail:'Compute depends on the machine size, region, and running time. Storage and network usage have separate rates.',url:'https://docs.fly.io/about/pricing'},
]

export function PricingComparison({prices=defaultPrices}:{prices?:MonthlyPrices}) {
  return <section id="pricing" aria-labelledby="compare-cost" className="scroll-mt-20 space-y-4">
    <h2 id="compare-cost" className="text-2xl font-semibold tracking-tight">Compare hosting prices</h2>
    <p className="text-sm text-muted-foreground">Published entry prices use different billing units and resource limits. Rates checked December 2026.</p>
    <div tabIndex={0} role="region" aria-label="Hosting price comparison" className="overflow-x-auto rounded-xl border">
      <table className="w-full min-w-[36rem] text-left text-sm">
        <thead className="bg-muted/50 text-muted-foreground">
          <tr><th scope="col" className="px-4 py-3 font-medium">Plan</th><th scope="col" className="px-4 py-3 font-medium">Price</th><th scope="col" className="px-4 py-3 font-medium">How it’s billed</th></tr>
        </thead>
        <tbody className="divide-y">
          <tr className="bg-muted/30">
            <th scope="row" className="px-4 py-3 font-semibold">RunAtlas Monthly</th>
            <td className="whitespace-nowrap px-4 py-3 font-semibold">{monthlyPrice(prices,'india')} / {monthlyPrice(prices,'international')} per month</td>
            <td className="px-4 py-3">Up to three active apps per account for one calendar month. Each app gets 256 MiB RAM and 0.33 vCPU.</td>
          </tr>
          {competitors.map(({plan,price,detail,url})=><tr key={plan}>
            <th scope="row" className="px-4 py-3 font-medium"><a href={url} className="inline-flex items-center gap-1 underline-offset-4 hover:underline">{plan} <ArrowUpRight size={13} className="shrink-0" aria-hidden="true"/></a></th>
            <td className="whitespace-nowrap px-4 py-3">{price}</td>
            <td className="px-4 py-3 text-muted-foreground">{detail}</td>
          </tr>)}
        </tbody>
      </table>
    </div>
  </section>
}
