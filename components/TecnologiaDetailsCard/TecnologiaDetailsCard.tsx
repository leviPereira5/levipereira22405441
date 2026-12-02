import Image from 'next/image'
import ContadorPersonalizado from '@/components/ContadorPersonalizado/ContadorPersonalizado'

interface TecnologiaDetailsCardProps {
  title: string
  image: string
  description: string
  rating: number
}

export default function TecnologiaDetailsCard({ title, image, description, rating }: TecnologiaDetailsCardProps) {
  return (
    <article className="bg-white rounded-xl shadow-md p-4 flex flex-col items-center text-center gap-2">
      <Image src={`/tecnologias/${image}`} alt={`Logotipo do ${title}`} width={100} height={100} />
      <h2 className="text-2xl font-bold">{title}</h2>
      <p className="text-gray-600">{description}</p>
      <p className="text-yellow-500">
        {'★'.repeat(rating)}
        <span className="text-gray-300">{'★'.repeat(5 - rating)}</span>
      </p>
      <ContadorPersonalizado title={title} />
    </article>
  )
}
