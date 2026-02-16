import { Github, Linkedin, Mail } from "lucide-react"

const links = [
  {
    label: "GitHub",
    href: "https://github.com/tomasquinteros",
    icon: Github,
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/tomasquinteros-dev/",
    icon: Linkedin,
  },
  {
    label: "Email",
    href: "mailto:tomassaidquinteros@gmail.com",
    icon: Mail,
  },
]

export function Contact() {
  return (
    <section id="contacto" className="px-6 py-24">
      <div className="mx-auto max-w-4xl text-center">
        <h2 className="mb-2 font-mono text-sm text-accent">05</h2>
        <h3 className="mb-4 text-2xl font-bold tracking-tight text-foreground md:text-3xl">
          Contacto
        </h3>
        <p className="mx-auto mb-10 max-w-md leading-relaxed text-muted-foreground">
          Si tenes un proyecto en mente, necesitas modernizar un sistema o 
          queres charlar sobre desarrollo, no dudes en escribirme.
        </p>

        <div className="flex items-center justify-center gap-6">
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col items-center gap-2"
              aria-label={link.label}
            >
              <div className="flex h-12 w-12 items-center justify-center border border-border bg-card text-muted-foreground transition-colors group-hover:border-accent group-hover:text-accent">
                <link.icon size={20} />
              </div>
              <span className="text-xs text-muted-foreground transition-colors group-hover:text-foreground">
                {link.label}
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
