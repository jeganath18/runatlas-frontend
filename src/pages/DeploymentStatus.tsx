import { CheckCircle2, Circle, CircleAlert, CircleStop, Loader2 } from 'lucide-react'

export function DeploymentStatus({ status, serving, build, removing }: {
  status?: string
  serving?: boolean
  build?: string
  removing?: boolean
}) {
  let label = 'Imported'
  let Icon = Circle
  let tone = 'text-muted-foreground'
  if (removing) {
    label = 'Removing'
    Icon = Loader2
  } else if (status === 'RUNNING') {
    label = serving === false ? 'Unavailable' : 'Live'
    Icon = serving === false ? CircleAlert : CheckCircle2
    tone = serving === false ? 'text-amber-500' : 'text-emerald-500'
  } else if (build === 'waiting-merge') {
    label = 'Awaiting merge'
  } else if (build === 'waiting-build' || build === 'preparing') {
    label = build === 'preparing' ? 'Preparing build' : 'Building'
    Icon = Loader2
  } else if (status === 'FAILED' || build === 'failed') {
    label = 'Failed'
    Icon = CircleAlert
    tone = 'text-red-500'
  } else if (status === 'STOPPED') {
    label = 'Stopped'
    Icon = CircleStop
  } else if (status) {
    label = 'Deploying'
    Icon = Loader2
  }
  return <span className="inline-flex w-fit shrink-0 items-center gap-1.5 rounded-full border bg-background px-2.5 py-1 text-xs font-medium">
    <Icon size={14} aria-hidden="true" className={tone + (Icon === Loader2 ? ' animate-spin motion-reduce:animate-none' : '')}/>{label}
  </span>
}
