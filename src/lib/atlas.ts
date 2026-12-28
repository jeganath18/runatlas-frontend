export const hosted = import.meta.env.SSR || ['runatlas.tech','app.runatlas.tech'].includes(location.hostname)
export const apiBase = hosted ? 'https://api.runatlas.tech' : 'http://127.0.0.1:5001'

export async function api<T>(path: string, body?: unknown, method = body === undefined ? 'GET' : 'POST', signal?: AbortSignal): Promise<T> {
  const publicRequest = path === '/plans' || path.startsWith('/auth/github/')
  const token = publicRequest ? null : sessionStorage.getItem('atlas')
  const response = await fetch(apiBase + path, {
    method,
    signal,
    credentials: hosted && path !== '/plans' ? 'include' : 'omit',
    headers: { ...(body === undefined ? {} : { 'Content-Type': 'application/json' }), ...(token ? { Authorization: 'Bearer ' + token } : {}) },
    body: JSON.stringify(body),
  })
  if (!response.ok) {
    const result = await response.json().catch(() => null)
    if (response.status === 401 && !publicRequest && (result?.code === 'SESSION_REQUIRED' || !hosted)) {
      sessionStorage.removeItem('atlas')
      if (location.pathname !== '/login') location.replace('/login?next=' + encodeURIComponent(location.pathname))
    }
    throw Error(result?.error || (response.status === 409 ? 'This slug is taken or an operation is in progress.' : 'Request failed (' + response.status + '). Please retry.'))
  }
  return response.status === 204 ? undefined as T : response.json()
}

const encode = (bytes: Uint8Array) => btoa(String.fromCharCode(...bytes)).replace(/\+/g,'-').replace(/\//g,'_').replace(/=/g,'')
export function consoleDestination(next: string | null) {
  return next && (['/dashboard','/deployments','/repositories','/pricing'].includes(next) ||
    /^\/deployments\/[a-z][a-z0-9-]{0,60}[a-z0-9]$/.test(next)) ? next : '/repositories'
}

export async function signIn() {
  const verifier = encode(crypto.getRandomValues(new Uint8Array(32)))
  const challenge = encode(new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(verifier))))
  sessionStorage.setItem('verifier',verifier)
  sessionStorage.setItem('atlas_next',consoleDestination(new URLSearchParams(location.search).get('next')))
  location.assign(apiBase + '/auth/github/start?challenge=' + challenge + '&access=' + (hosted ? 'workflow' : 'private'))
}

export async function signOut() {
  await api('/logout',{})
  sessionStorage.removeItem('atlas')
  location.replace('/login')
}
