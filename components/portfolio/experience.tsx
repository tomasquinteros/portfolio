import { Briefcase } from "lucide-react"

const experiences = [
  {
    role: "Ssr Full Stack Developer",
    company: "Grupo Consultores de Empresas",
    type: "Jornada completa",
    period: "dic. 2025 - actualidad",
    location: "Cordoba, Argentina - Hibrido",
    bullets: [
      "Trabajo con CakePHP, Docker y arquitecturas modernas para mejorar escalabilidad, mantenibilidad y confiabilidad de los sistemas.",
    ],
  },
  {
    role: "Jr Full Stack Developer",
    company: "INFORMAR ARGENTINA S.A.",
    type: "Jornada parcial",
    period: "ago. 2025 - actualidad",
    location: "Argentina - Remoto",
    bullets: [
      "Mantenimiento y migracion de aplicaciones PHP a Laravel 12.",
      "Implementacion de webscraping con DOMDocument y Selenium para resolucion de captchas v3.",
    ],
  },
  {
    role: "Jr Full Stack Developer",
    company: "Grupo Consultores de Empresas",
    type: "Jornada completa",
    period: "oct. 2024 - ago. 2025",
    location: "Cordoba, Argentina - Hibrido",
    bullets: [
      "Mantenimiento, migracion y creacion de microservicios para un sistema legacy de relaciones y liquidaciones.",
      "Disene y desarrolle microservicios de: mensajeria (mailing + WhatsApp) y renderizado de archivos digitales/manuscritos con soporte de IA.",
      "Automatice procesos manuales con bash scripting.",
    ],
  },
  {
    role: "Trainee Full Stack Developer",
    company: "Grupo Proaco",
    type: "Autonomo",
    period: "nov. 2023 - ago. 2024",
    location: "Cordoba, Argentina - Remoto",
    bullets: [
      "Cree una app de geolocalizacion para Docta Urbanizacion. Resolvi la falta de numeracion y nombres de calles mediante logica de ubicacion y UI/UX para mapeo.",
      "Marketplace construido con Laravel: funcionalidades de catalogo, transacciones y administracion.",
    ],
  },
]

export function Experience() {
  return (
    <section id="experiencia" className="px-6 py-24">
      <div className="mx-auto max-w-4xl">
        <h2 className="mb-2 font-mono text-sm text-accent">02</h2>
        <h3 className="mb-12 text-2xl font-bold tracking-tight text-foreground md:text-3xl">
          Experiencia
        </h3>

        <div className="relative flex flex-col gap-0">
          {/* Vertical line */}
          <div className="absolute left-[11px] top-2 bottom-2 w-px bg-border md:left-[11px]" />

          {experiences.map((exp, i) => (
            <div key={i} className="group relative flex gap-6 pb-12 last:pb-0">
              {/* Dot */}
              <div className="relative z-10 mt-1.5 flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full border border-border bg-background transition-colors group-hover:border-accent">
                <Briefcase size={12} className="text-muted-foreground transition-colors group-hover:text-accent" />
              </div>

              {/* Content */}
              <div className="flex-1">
                <div className="mb-1 flex flex-col gap-1 md:flex-row md:items-center md:gap-3">
                  <h4 className="font-medium text-foreground">{exp.role}</h4>
                  <span className="hidden text-muted-foreground md:inline">{"/"}</span>
                  <span className="text-sm text-accent">{exp.company}</span>
                </div>
                <div className="mb-3 flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
                  <span className="rounded-sm bg-secondary px-2 py-0.5">{exp.type}</span>
                  <span>{exp.period}</span>
                  <span className="hidden md:inline">{"--"}</span>
                  <span className="hidden md:inline">{exp.location}</span>
                </div>
                <ul className="flex flex-col gap-2">
                  {exp.bullets.map((bullet, j) => (
                    <li
                      key={j}
                      className="text-sm leading-relaxed text-muted-foreground"
                    >
                      <span className="mr-2 text-border">{">"}</span>
                      {bullet}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
