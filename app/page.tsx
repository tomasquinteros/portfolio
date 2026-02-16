import { Navbar } from "@/components/portfolio/navbar"
import { Hero } from "@/components/portfolio/hero"
import { About } from "@/components/portfolio/about"
import { Experience } from "@/components/portfolio/experience"
import { Skills } from "@/components/portfolio/skills"
import { Freelance } from "@/components/portfolio/freelance"
import { Contact } from "@/components/portfolio/contact"
import { Footer } from "@/components/portfolio/footer"

export default function Page() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <div className="mx-auto max-w-4xl px-6">
          <hr className="border-border" />
        </div>
        <About />
        <div className="mx-auto max-w-4xl px-6">
          <hr className="border-border" />
        </div>
        <Experience />
        <div className="mx-auto max-w-4xl px-6">
          <hr className="border-border" />
        </div>
        <Skills />
        <div className="mx-auto max-w-4xl px-6">
          <hr className="border-border" />
        </div>
        <Freelance />
        <div className="mx-auto max-w-4xl px-6">
          <hr className="border-border" />
        </div>
        <Contact />
      </main>
      <Footer />
    </>
  )
}
