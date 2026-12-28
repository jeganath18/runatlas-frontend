import { useEffect, useState, type FormEvent } from 'react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { api } from '@/lib/atlas'

type Variables = { names: string[]; activeNames?: string[]; declared?: string[]; needsRedeploy?: boolean }
const errorText = (error: unknown) => error instanceof Error ? error.message : 'Could not update environment variables.'

export default function RuntimeEnvironment({ endpoint }: { endpoint: string }) {
  const [variables, setVariables] = useState<Variables>()
  const [name, setName] = useState('')
  const [value, setValue] = useState('')
  const [busy, setBusy] = useState(false)
  const [notice, setNotice] = useState('')
  const [error, setError] = useState('')

  useEffect(() => {
    const controller = new AbortController()
    api<Variables>(endpoint, undefined, 'GET', controller.signal)
      .then(setVariables)
      .catch(error => { if (!controller.signal.aborted) setError(errorText(error)) })
    return () => controller.abort()
  }, [endpoint])

  async function change(method: 'POST' | 'DELETE', variable: string) {
    setBusy(true)
    setError('')
    setNotice('')
    try {
      const data = await api<Variables>(endpoint, method === 'POST' ? { name: variable, value } : { name: variable }, method)
      setVariables(data)
      if (method === 'POST') { setName(''); setValue('') }
      setNotice('Saved. Redeploy to apply this change.')
    } catch (error) {
      setError(errorText(error))
    } finally {
      setBusy(false)
    }
  }

  function save(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    void change('POST', name.trim())
  }

  const names = variables?.names
  const missing = variables?.declared?.filter(name => !names?.includes(name))
  return <Card id="runtime-environment" className="scroll-mt-6 space-y-4 p-5 md:p-6">
    <h2 className="text-lg font-semibold">Runtime environment variables</h2>
    <p className="text-sm text-muted-foreground">Values are encrypted at rest and available to the container after redeploy. RunAtlas shows saved names only. Your app must read these values from its environment.</p>
    {names?.length ? <ul className="divide-y">
      {names.map(item => <li key={item} className="flex flex-wrap items-center justify-between gap-2 py-2">
        <code className="break-all text-sm">{item}</code>
        <Button type="button" variant="outline" size="sm" disabled={busy} aria-label={'Remove ' + item}
          onClick={() => void change('DELETE', item)}>Remove</Button>
      </li>)}
    </ul> : names && <p className="text-sm text-muted-foreground">No variables saved.</p>}
    {variables?.needsRedeploy && <p role="status" className="text-sm">Saved values differ from the active deployment. Redeploy to apply them.</p>}
    {!!variables?.activeNames?.length && <p className="break-words text-sm text-muted-foreground">On the active deployment · {variables.activeNames.join(', ')}</p>}
    {!!missing?.length && <p className="break-words text-sm">Declared in GitHub environment templates and missing from RunAtlas · {missing.join(', ')}</p>}
    <form className="space-y-3" onSubmit={save}>
      <label className="block text-sm">Name<Input className="mt-1" autoComplete="off" spellCheck={false} placeholder="APP_SECRET"
        value={name} onChange={event => setName(event.target.value)} required maxLength={80}/></label>
      <label className="block text-sm">Value<Input className="mt-1" type="password" autoComplete="new-password"
        value={value} onChange={event => setValue(event.target.value)} maxLength={4096}/></label>
      <Button type="submit" disabled={busy || !names}>Save variable</Button>
    </form>
    {notice && <p role="status" className="text-sm">{notice}</p>}
    {error && <p role="alert" className="text-sm text-red-500">{error}</p>}
  </Card>
}
