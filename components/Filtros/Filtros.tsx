import { Category } from '@/models/interfaces'

interface FiltrosProps {
  search: string
  onSearchChange: (value: string) => void

  sort: string
  onSortChange: (value: string) => void

  categoria: string
  onCategoriaChange: (value: string) => void
  categorias?: Category[] // ? porque pode ainda não ter chegado da API
}

const campo =
  'p-2.5 rounded-xl bg-white ring-1 ring-slate-200 text-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition'

export default function Filtros({
  search, onSearchChange,
  sort, onSortChange,
  categoria, onCategoriaChange, categorias,
}: FiltrosProps) {
  return (
    <div className="flex flex-wrap gap-3 mb-6">
      <div className="relative flex-1 min-w-52">
        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">🔍</span>
        <input
          type="text"
          placeholder="Pesquisar produto..."
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
          className={`${campo} w-full pl-10`}
        />
      </div>

      <select value={sort} onChange={(e) => onSortChange(e.target.value)} className={campo}>
        <option value="nome-asc">Nome (A-Z)</option>
        <option value="nome-desc">Nome (Z-A)</option>
        <option value="preco-asc">Preço (crescente)</option>
        <option value="preco-desc">Preço (decrescente)</option>
      </select>

      <select value={categoria} onChange={(e) => onCategoriaChange(e.target.value)} className={campo}>
        <option value="">Todas as categorias</option>
        {categorias?.map((c) => (
          <option key={c.id} value={c.id}>
            {c.name}
          </option>
        ))}
      </select>
    </div>
  )
}
