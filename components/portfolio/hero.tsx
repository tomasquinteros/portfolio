import { ArrowDown } from "lucide-react"

export function Hero() {
  return (
    <section className="flex min-h-screen flex-col items-center justify-center px-6">
      <div className="mx-auto max-w-4xl">
        <p className="mb-4 font-mono text-sm text-accent">
          Hola, soy Tomas!
        </p>
        <h1 className="text-balance text-4xl font-bold leading-tight tracking-tight text-foreground md:text-6xl lg:text-7xl">
          Semi Senior<br />Full Stack Developer
        </h1>
        <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">
          Especializado en backend con PHP, Laravel y CakePHP. 
          Experiencia en migracion y modernizacion de sistemas legacy, 
          microservicios, base de datos relacionales, Docker y automatizacion de procesos.
        </p>
        <div className="mt-8 flex items-center gap-4">
          <a
            href="#experiencia"
            className="inline-flex items-center gap-2 bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
          >
            Ver experiencia
          </a>
          <a
            href="#contacto"
            className="inline-flex items-center gap-2 border border-border px-5 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-secondary"
          >
            Contacto
          </a>
        </div>
      </div>
      <a
        href="#sobre-mi"
        className="absolute bottom-10 text-muted-foreground transition-colors hover:text-foreground"
        aria-label="Scroll hacia abajo"
      >
        <ArrowDown size={20} className="animate-bounce" />
      </a>
    </section>
  )
}
