import Image from 'next/image'
import tecnologias from '@/app/data/tecnologias.json'

interface Tecnologia {
  title: string
  image: string
  description: string
  rating: number
}

export default function page() {

  // converte o JSON num array de objetos JS
  const listaTecnologias: Tecnologia[] = JSON.parse(JSON.stringify(tecnologias))

  return (
    <>
      <h2 className="text-2xl font-bold mb-4 text-center">Tecnologias Exploradas</h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {listaTecnologias.map((tecnologia, i) => {
          return (
            <article
              key={i}
              className="bg-white rounded-xl shadow-md p-4 flex flex-col items-center text-center gap-2 hover:shadow-lg transition-shadow"
            >
              <Image
                src={`/tecnologias/${tecnologia.image}`}
                alt={`Logotipo do ${tecnologia.title}`}
                width={64}
                height={64}
              />
              <h3 className="text-lg font-semibold">{tecnologia.title}</h3>
              <p className="text-sm text-gray-600">{tecnologia.description}</p>
              <p className="text-yellow-500" aria-label={`Rating: ${tecnologia.rating} de 5`}>
                {'★'.repeat(tecnologia.rating)}
                <span className="text-gray-300">{'★'.repeat(5 - tecnologia.rating)}</span>
              </p>
            </article>
          )
        })}
      </div>
    </>
  )
}
