// Necessário por causa do cacheComponents:
// o useParams precisa de uma "Suspense boundary" e o loading.tsx cria uma.
export default function Loading() {
  return <p className="text-slate-500 animate-pulse">A carregar...</p>
}
