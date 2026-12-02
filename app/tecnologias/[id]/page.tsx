import tecnologias from '@/app/data/tecnologias.json'
import TecnologiaDetailsCard from '@/components/TecnologiaDetailsCard/TecnologiaDetailsCard'

export default async function page({ params }: { params: Promise<{ id: string }> }) {

  const { id } = await params
  const tecnologia = tecnologias[Number(id)]

  return <TecnologiaDetailsCard {...tecnologia} />
}
