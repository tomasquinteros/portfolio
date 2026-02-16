export function About() {
  return (
    <section id="sobre-mi" className="px-6 py-24">
      <div className="mx-auto max-w-4xl">
        <h2 className="mb-2 font-mono text-sm text-accent">01</h2>
        <h3 className="mb-8 text-2xl font-bold tracking-tight text-foreground md:text-3xl">
          Sobre mi
        </h3>
        <div className="grid gap-8 md:grid-cols-2">
          <div className="flex flex-col gap-4">
            <p className="leading-relaxed text-muted-foreground">
              Semi Senior Full Stack Developer especializado en backend con PHP, con solida 
              experiencia en desarrollo, migracion y mantenimiento de sistemas empresariales.
            </p>
            <p className="leading-relaxed text-muted-foreground">
              Actualmente trabajo en el diseño, modernizacion y soporte de aplicaciones criticas,
              incluyendo la migracion de sistemas legacy a arquitecturas modernas basadas en 
              Laravel y CakePHP, asi como la implementacion de microservicios para mensajeria, 
              automatizacion y procesamiento de datos.
            </p>
          </div>
          <div className="flex flex-col gap-4">
            <p className="leading-relaxed text-muted-foreground">
              Tengo experiencia practica gestionando entornos containerizados con Docker, 
              bases de datos relacionales como MySQL y configuracion de servidores web con nginx, 
              asegurando entornos reproducibles y estables para desarrollo y produccion.
            </p>
            <p className="leading-relaxed text-muted-foreground">
              Ademas, realizo trabajos freelance enfocados en desarrollo backend, incluyendo 
              integracion de APIs, seeding de bases de datos, automatizacion de procesos y 
              migracion de aplicaciones legacy a Laravel.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
