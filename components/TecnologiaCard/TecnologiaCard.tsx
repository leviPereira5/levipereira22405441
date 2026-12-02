import Image from 'next/image'
import Link from 'next/link'
import ContadorPersonalizado from '@/components/ContadorPersonalizado/ContadorPersonalizado'

interface TecnologiaCardProps {
  title: string
  image: string
  index: number
}

export default function TecnologiaCard({ title, image, index }: TecnologiaCardProps) {
  return (
    <article className="bg-white rounded-xl shadow-md p-4 flex flex-col items-center text-center gap-2">
      <Link href={`/tecnologias/${index}`} className="flex flex-col items-center gap-2">
        <Image src={`/tecnologias/${image}`} alt={`Logotipo do ${title}`} width={64} height={64} />
        <h3 className="text-lg font-semibold">{title}</h3>
      </Link>
      <ContadorPersonalizado title={title} />
    </article>
  )
}
