'use client'

import Link from 'next/link'
import { useParams } from 'next/navigation'
import useSWR from 'swr'
import { fetcher, API_URL } from '@/lib/fetcher'
import { Product } from '@/models/interfaces'
import ProdutoDetalhe from '@/components/ProdutoDetalhe/ProdutoDetalhe'

export default function ProdutoPage() {
  // useParams lê o [id] do URL, ex: /produtos/3 -> id = "3"
  const { id } = useParams<{ id: string }>()

  const { data: product, error, isLoading } = useSWR<Product>(
    `${API_URL}/products/${id}`,
    fetcher
  )

  if (error) return <p className="p-4 rounded-xl bg-rose-50 text-rose-700">Erro: {error.message}</p>
  if (isLoading) return <p className="text-slate-500 animate-pulse">A carregar produto...</p>
  if (!product) return <p className="text-slate-500">Produto não encontrado.</p>

  return (
    <div className="flex flex-col gap-6">
      <Link
        href="/produtos"
        className="self-start text-sm font-medium text-indigo-600 hover:text-indigo-800 transition-colors"
      >
        ← Voltar aos produtos
      </Link>
      <ProdutoDetalhe product={product} />
    </div>
  )
}
