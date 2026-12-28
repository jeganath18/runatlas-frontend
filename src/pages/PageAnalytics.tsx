import { useEffect, useState } from 'react'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { api } from '@/lib/atlas'

type Page = { path: string; clicks: number }
const snippet = '<script defer src="/.well-known/runatlas/analytics.js"></script>'

export default function PageAnalytics({ endpoint }: { endpoint: string }) {
  const [pages, setPages] = useState<Page[]>()
  const [error, setError] = useState('')
  const [updated, refresh] = useState(0)
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    const controller = new AbortController()
    api<{ pages: Page[] }>(endpoint, undefined, 'GET', controller.signal)
      .then(({ pages }) => { setPages(pages); setError('') })
      .catch(() => { if (!controller.signal.aborted) setError('Could not load page analytics.') })
    return () => controller.abort()
  }, [endpoint, updated])

  return <Card className="min-w-0 space-y-4 p-5 md:p-6">
    <div className="flex flex-wrap items-center justify-between gap-2">
      <div><h2 className="text-lg font-semibold">Page analytics</h2><p className="text-sm text-muted-foreground">Clicks by path · last 7 days</p></div>
      <Button variant="outline" size="sm" onClick={() => refresh(value => value + 1)}>Refresh</Button>
    </div>
    {error ? <p role="alert" className="text-sm">{error}</p> : pages?.length ? <table className="w-full text-left text-sm">
      <thead><tr className="border-b"><th scope="col" className="py-2">Page</th><th scope="col" className="py-2 text-right">Clicks</th></tr></thead>
      <tbody className="divide-y">{pages.map(({ path, clicks }) => <tr key={path}><th scope="row" className="break-all py-2 pr-3 font-normal">{path}</th><td className="py-2 text-right tabular-nums">{clicks.toLocaleString()}</td></tr>)}</tbody>
    </table> : <p className="text-sm text-muted-foreground">{pages ? 'No clicks recorded yet.' : 'Loading page analytics…'}</p>}
    <details open={pages?.length === 0} className="space-y-3 text-sm">
      <summary className="cursor-pointer">Enable click tracking</summary>
      <p className="text-muted-foreground">Add this script to your app’s shared HTML layout and redeploy. It counts clicks on links, buttons, and inputs by page path.</p>
      <pre className="overflow-x-auto rounded border p-2 text-xs"><code>{snippet}</code></pre>
      <Button variant="outline" size="sm" onClick={() => {
        void navigator.clipboard?.writeText(snippet).then(() => setCopied(true)).catch(() => setCopied(false))
      }}>{copied ? 'Copied' : 'Copy script'}</Button>
    </details>
  </Card>
}
