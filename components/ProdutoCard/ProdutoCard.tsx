import Image from 'next/image'
import Link from 'next/link'
import { Product } from '@/models/interfaces'
import { imageUrl } from '@/lib/fetcher'

interface ProdutoCardProps {
  product: Product
  textoBotao: string
  onClickBotao: () => void
  variante?: 'adicionar' | 'remover'
}

export default function ProdutoCard({ product, textoBotao, onClickBotao, variante = 'adicionar' }: ProdutoCardProps) {
  const corBotao =
    variante === 'remover'
      ? 'bg-rose-50 text-rose-600 hover:bg-rose-100'
      : 'bg-indigo-600 text-white hover:bg-indigo-700'

  return (
    <article className="group bg-white rounded-2xl ring-1 ring-slate-200 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-200 overflow-hidden flex flex-col">
      <div className="relative bg-slate-50 flex items-center justify-center p-4">
        <span className="absolute top-3 left-3 text-xs font-medium px-2 py-0.5 rounded-full bg-indigo-100 text-indigo-700">
          {product.category}
        </span>
        <Image
          src={imageUrl(product.image)}
          alt={product.title}
          width={200}
          height={200}
          className="h-40 w-auto object-contain group-hover:scale-105 transition-transform duration-300"
        />
      </div>

      <div className="flex flex-col gap-1 p-4 flex-1">
        <h3 className="font-semibold text-slate-800 leading-snug line-clamp-2">{product.title}</h3>
        <div className="flex items-center gap-1 text-sm text-amber-500">
          ★ <span className="text-slate-500">{product.rating.rate}</span>
        </div>
        <p className="!my-1 text-xl font-bold text-slate-900">{Number(product.price).toFixed(2)} €</p>

        <div className="flex gap-2 mt-auto pt-2">
          <Link
            href={`/produtos/${product.id}`}
            className="flex-1 text-center px-3 py-2 rounded-lg text-sm font-medium bg-slate-100 text-slate-700 hover:bg-slate-200 transition-colors"
          >
            + info
          </Link>
          <button
            onClick={onClickBotao}
            className={`flex-1 px-3 py-2 rounded-lg text-sm font-medium transition-colors cursor-pointer ${corBotao}`}
          >
            {textoBotao}
          </button>
        </div>
      </div>
    </article>
  )
}
