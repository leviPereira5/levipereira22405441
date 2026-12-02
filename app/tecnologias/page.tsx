import tecnologias from '@/app/data/tecnologias.json'
import TecnologiaCard from '@/components/TecnologiaCard/TecnologiaCard'

export default function page() {
  return (
    <>
      <h2 className="text-2xl font-bold mb-4 text-center">Tecnologias Exploradas</h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {tecnologias.map((tecnologia, i) => (
          <TecnologiaCard key={i} title={tecnologia.title} image={tecnologia.image} index={i} />
        ))}
      </div>
    </>
  )
}
