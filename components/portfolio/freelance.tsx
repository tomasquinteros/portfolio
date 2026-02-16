import { Code2 } from "lucide-react"

const freelanceWork = [
  "Consumo e integracion de APIs/endpoints para sistemas externos.",
  "Seeding de bases de datos con Laravel para entornos de desarrollo y produccion.",
  "Migracion de aplicacion de gimnasio de PHP plano a Laravel.",
  "Automatizacion de procesos y desarrollo backend a medida.",
]

export function Freelance() {
  return (
    <section className="px-6 py-24">
      <div className="mx-auto max-w-4xl">
        <h2 className="mb-2 font-mono text-sm text-accent">04</h2>
        <h3 className="mb-8 text-2xl font-bold tracking-tight text-foreground md:text-3xl">
          Freelance
        </h3>
        <p className="mb-8 leading-relaxed text-muted-foreground">
          Ademas de mi trabajo en relacion de dependencia, realizo proyectos freelance 
          enfocados en desarrollo backend y modernizacion de sistemas.
        </p>
        <ul className="flex flex-col gap-4">
          {freelanceWork.map((item, i) => (
            <li key={i} className="flex items-start gap-3 text-sm leading-relaxed text-muted-foreground">
              <Code2 size={16} className="mt-0.5 flex-shrink-0 text-accent" />
              {item}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
