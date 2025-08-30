export async function apiFetch(path:string, opts?:RequestInit){
  const res = await fetch(`/api${path}`, { headers: { 'content-type':'application/json' }, ...opts })
  if(!res.ok) throw new Error(await res.text())
  return res.json()
}
