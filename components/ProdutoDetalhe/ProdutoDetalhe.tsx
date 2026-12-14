import Image from 'next/image'
import { Product } from '@/models/interfaces'
import { imageUrl } from '@/lib/fetcher'

interface ProdutoDetalheProps {
  product: Product
}

export default function ProdutoDetalhe({ product }: ProdutoDetalheProps) {
  return (
    <article className="bg-white rounded-3xl ring-1 ring-slate-200 shadow-md overflow-hidden grid md:grid-cols-2 w-full">
      <div className="bg-slate-50 flex items-center justify-center p-8">
        <Image
          src={imageUrl(product.image)}
          alt={product.title}
          width={400}
          height={400}
          className="h-72 w-auto object-contain"
        />
      </div>

      <div className="flex flex-col gap-3 p-8">
        <span className="self-start text-xs font-medium px-3 py-1 rounded-full bg-indigo-100 text-indigo-700">
          {product.category}
        </span>
        <h2 className="text-3xl font-bold text-slate-900">{product.title}</h2>
        <div className="flex items-center gap-2 text-sm">
          <span className="text-amber-500">
            {'★'.repeat(Math.round(product.rating.rate))}
            <span className="text-slate-300">{'★'.repeat(5 - Math.round(product.rating.rate))}</span>
          </span>
          <span className="text-slate-500">
            {product.rating.rate} ({product.rating.count} avaliações)
          </span>
        </div>
        <p className="!my-2 text-3xl font-extrabold text-indigo-600">{Number(product.price).toFixed(2)} €</p>
        <p className="!my-0 text-slate-600 leading-relaxed text-justify">{product.description}</p>
      </div>
    </article>
  )
}
