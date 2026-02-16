const skillGroups = [
  {
    title: "Backend",
    skills: ["PHP", "Laravel", "CakePHP", "MySQL", "API REST", "Microservicios"],
  },
  {
    title: "Frontend",
    skills: ["HTML", "CSS", "JavaScript", "React", "Next.js", "Tailwind CSS"],
  },
  {
    title: "DevOps & Tools",
    skills: ["Docker", "Nginx", "Git", "Bash Scripting", "Linux"],
  },
  {
    title: "Otros",
    skills: ["Web Scraping", "Selenium", "DOMDocument", "Integracion IA", "SCRUM", "Patrones de Diseño"],
  },
]

export function Skills() {
  return (
    <section id="skills" className="px-6 py-24">
      <div className="mx-auto max-w-4xl">
        <h2 className="mb-2 font-mono text-sm text-accent">03</h2>
        <h3 className="mb-12 text-2xl font-bold tracking-tight text-foreground md:text-3xl">
          Skills & Tecnologias
        </h3>

        <div className="grid gap-8 md:grid-cols-2">
          {skillGroups.map((group) => (
            <div key={group.title} className="flex flex-col gap-4">
              <h4 className="font-mono text-sm font-medium text-foreground">
                {group.title}
              </h4>
              <div className="flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <span
                    key={skill}
                    className="border border-border bg-card px-3 py-1.5 text-xs text-muted-foreground transition-colors hover:border-accent hover:text-foreground"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
