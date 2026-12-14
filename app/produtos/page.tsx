'use client'

import { useEffect, useState } from 'react'
import useSWR from 'swr'
import { fetcher, API_URL } from '@/lib/fetcher'
import { Product, BuyResponse, Category } from '@/models/interfaces'
import ProdutoCard from '@/components/ProdutoCard/ProdutoCard'
import Filtros from '@/components/Filtros/Filtros'

export default function ProdutosPage() {
  // ---------- 1. Categorias ----------
  const [categoria, setCategoria] = useState('') // '' = todas

  const { data: categorias } = useSWR<Category[]>(
    `${API_URL}/categories`,
    fetcher
  )

  // ---------- 2. Produtos (da categoria escolhida, ou todos) ----------
  const urlProdutos = categoria
    ? `${API_URL}/products?category_id=${categoria}`
    : `${API_URL}/products`

  const { data: products, error, isLoading } = useSWR<Product[]>(
    urlProdutos,
    fetcher,
    { keepPreviousData: true } // mantém a lista antiga enquanto carrega a nova
  )

  // ---------- 3. Pesquisa e ordenação ----------
  const [search, setSearch] = useState('')
  const [sort, setSort] = useState('nome-asc')
  const [filteredData, setFilteredData] = useState<Product[]>([])

  useEffect(() => {
    if (!products) return

    const filtrados = products.filter((p) =>
      p.title.toLowerCase().includes(search.toLowerCase())
    )

    // [...filtrados] cria uma cópia, porque o .sort() altera o array original
    const ordenados = [...filtrados].sort((a, b) => {
      switch (sort) {
        case 'nome-asc':   return a.title.localeCompare(b.title)
        case 'nome-desc':  return b.title.localeCompare(a.title)
        case 'preco-asc':  return Number(a.price) - Number(b.price)
        case 'preco-desc': return Number(b.price) - Number(a.price)
        default:           return 0
      }
    })

    setFilteredData(ordenados)
  }, [products, search, sort])

  // ---------- 4. Carrinho (guardado na localStorage) ----------
  const [cart, setCart] = useState<Product[]>([])

  useEffect(() => {
    const guardado = localStorage.getItem('cart')
    if (guardado) setCart(JSON.parse(guardado))
  }, [])

  function atualizarCart(novoCart: Product[]) {
    setCart(novoCart)
    localStorage.setItem('cart', JSON.stringify(novoCart))
  }

  function adicionarAoCart(product: Product) {
    atualizarCart([...cart, product])
  }

  function removerDoCart(index: number) {
    atualizarCart(cart.filter((_, i) => i !== index))
  }

  const total = cart.reduce((soma, p) => soma + Number(p.price), 0)

  // ---------- 5. Comprar ----------
  const [estudante, setEstudante] = useState(false)
  const [cupao, setCupao] = useState('')
  const [resposta, setResposta] = useState<BuyResponse | null>(null)
  const [erroCompra, setErroCompra] = useState('')

  async function comprar() {
    setErroCompra('')
    setResposta(null)

    try {
      const res = await fetch(`${API_URL}/buy`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          products: cart.map((p) => p.id), // a API só quer os ids
          student: estudante,
          coupon: cupao,
          name: '',
        }),
      })

      const data = await res.json()

      if (!res.ok) {
        throw new Error(data.error || `Erro ${res.status}`)
      }

      setResposta(data)
      atualizarCart([]) // esvazia o carrinho depois de comprar
    } catch (e) {
      setErroCompra(e instanceof Error ? e.message : 'Erro ao comprar')
    }
  }

  // ---------- Render ----------
  // (os return antecipados vêm DEPOIS de todos os hooks)
  if (error) return <p className="p-4 rounded-xl bg-rose-50 text-rose-700">Erro: {error.message}</p>
  if (isLoading) return <p className="text-slate-500 animate-pulse">A carregar produtos...</p>
  if (!products) return <p className="text-slate-500">Não há produtos.</p>

  return (
    <div className="grid lg:grid-cols-[1fr_320px] gap-8 items-start">
      {/* ===== Lista de produtos ===== */}
      <section>
        <div className="mb-6">
          <h2 className="text-3xl font-extrabold text-slate-900">DEISI Shop</h2>
          <p className="!mt-1 text-slate-500">{filteredData.length} produtos disponíveis</p>
        </div>

        <Filtros
          search={search}
          onSearchChange={setSearch}
          sort={sort}
          onSortChange={setSort}
          categoria={categoria}
          onCategoriaChange={setCategoria}
          categorias={categorias}
        />

        {filteredData.length === 0 && (
          <p className="text-center py-12 text-slate-500">Nenhum produto encontrado.</p>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
          {filteredData.map((p) => (
            <ProdutoCard
              key={p.id}
              product={p}
              textoBotao="+ Carrinho"
              onClickBotao={() => adicionarAoCart(p)}
            />
          ))}
        </div>
      </section>

      {/* ===== Carrinho ===== */}
      <aside className="lg:sticky lg:top-6 bg-white rounded-2xl ring-1 ring-slate-200 shadow-sm p-5 flex flex-col gap-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-bold text-slate-900">🛒 Carrinho</h2>
          <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-indigo-600 text-white">
            {cart.length}
          </span>
        </div>

        {cart.length === 0 ? (
          <p className="!my-0 text-center py-6 text-slate-400">O carrinho está vazio.</p>
        ) : (
          <ul className="!m-0 !list-none flex flex-col divide-y divide-slate-100 max-h-80 overflow-y-auto">
            {cart.map((p, i) => (
              <li key={`${p.id}-${i}`} className="!mt-0 flex items-center gap-3 py-2">
                <span className="flex-1 text-sm text-slate-700 line-clamp-1">{p.title}</span>
                <span className="text-sm font-semibold text-slate-900">{Number(p.price).toFixed(2)} €</span>
                <button
                  onClick={() => removerDoCart(i)}
                  className="w-7 h-7 rounded-full text-rose-500 hover:bg-rose-50 cursor-pointer"
                  aria-label={`Remover ${p.title}`}
                >
                  ✕
                </button>
              </li>
            ))}
          </ul>
        )}

        <div className="flex items-center justify-between border-t border-slate-200 pt-4">
          <span className="text-slate-500">Total</span>
          <span className="text-2xl font-extrabold text-slate-900">{total.toFixed(2)} €</span>
        </div>

        {/* ===== Comprar ===== */}
        <label className="flex items-center gap-2 text-sm text-slate-700 cursor-pointer">
          <input
            type="checkbox"
            checked={estudante}
            onChange={(e) => setEstudante(e.target.checked)}
            className="w-4 h-4 accent-indigo-600"
          />
          Sou estudante DEISI
        </label>

        <input
          type="text"
          placeholder="Cupão de desconto"
          value={cupao}
          onChange={(e) => setCupao(e.target.value)}
          className="p-2.5 rounded-xl ring-1 ring-slate-200 text-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-500"
        />

        <button
          onClick={comprar}
          disabled={cart.length === 0}
          className="py-3 rounded-xl font-semibold bg-emerald-500 text-white hover:bg-emerald-600 shadow-sm transition-colors cursor-pointer disabled:bg-slate-200 disabled:text-slate-400 disabled:cursor-not-allowed"
        >
          Comprar
        </button>

        {erroCompra && <p className="!my-0 p-3 rounded-xl bg-rose-50 text-rose-700 text-sm">{erroCompra}</p>}

        {resposta && (
          <div className="p-4 rounded-xl bg-emerald-50 ring-1 ring-emerald-200 text-sm text-emerald-900">
            <p className="!mt-0 font-semibold">{resposta.message}</p>
            <p className="!my-1">Total a pagar: <strong>{resposta.totalCost} €</strong></p>
            <p className="!mb-0">Referência: <strong>{resposta.reference}</strong></p>
          </div>
        )}
      </aside>
    </div>
  )
}
