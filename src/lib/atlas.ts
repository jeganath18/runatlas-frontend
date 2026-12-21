export const hosted = import.meta.env.SSR || ['runatlas.tech','app.runatlas.tech'].includes(location.hostname)
export const apiBase = hosted ? 'https://api.runatlas.tech' : 'http://127.0.0.1:5001'

export async function api<T>(path: string, body?: unknown): Promise<T> {
  const token = sessionStorage.getItem('atlas')
  const response = await fetch(apiBase + path, {
    method: body === undefined ? 'GET' : 'POST',
    headers: { 'Content-Type': 'application/json', ...(token ? { Authorization: 'Bearer ' + token } : {}) },
    body: JSON.stringify(body),
  })
  if (response.status === 401 && token) {
    sessionStorage.removeItem('atlas')
    location.replace('/login')
  }
  if (!response.ok) {
    const result = await response.json().catch(() => null)
    throw Error(result?.error || (response.status === 409 ? 'This slug is taken or an operation is in progress.' : 'Request failed (' + response.status + '). Please retry.'))
  }
  return response.status === 204 ? undefined as T : response.json()
}

const encode = (bytes: Uint8Array) => btoa(String.fromCharCode(...bytes)).replace(/\+/g,'-').replace(/\//g,'_').replace(/=/g,'')
export async function signIn(privateAccess: boolean, workflow=false) {
  const verifier = encode(crypto.getRandomValues(new Uint8Array(32)))
  const challenge = encode(new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(verifier))))
  sessionStorage.setItem('verifier',verifier)
  location.assign(apiBase + '/auth/github/start?challenge=' + challenge + '&access=' + (workflow ? 'workflow' : privateAccess ? 'private' : 'public'))
}

export async function signOut() {
  try { await api('/logout',{}) } finally { sessionStorage.clear(); location.replace('/') }
}
