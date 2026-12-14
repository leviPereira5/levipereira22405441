export const API_URL = 'https://deisishop.pw.deisi.ulusofona.pt'

export async function fetcher(url: string) {
  const res = await fetch(url)

  if (!res.ok) {
    throw new Error(`Erro ${res.status}: ${res.statusText}`)
  }

  return res.json()
}

export function imageUrl(path: string | null) {
  return path ? `${API_URL}${path}` : '/next.svg'
}
