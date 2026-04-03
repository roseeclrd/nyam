import { Header } from "@/components/header"
import { Hero } from "@/components/hero"
import { Stats } from "@/components/stats"
import { Habitats } from "@/components/habitats"
import { HowItWorks } from "@/components/how-it-works"
import { Educators } from "@/components/educators"
import { Species } from "@/components/species"
import { Values } from "@/components/values"
import { Newsletter } from "@/components/newsletter"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <main>
      <Header />
      <Hero />
      <Stats />
      <Habitats />
      <HowItWorks />
      <Educators />
      <Species />
      <Values />
      <Newsletter />
      <Footer />
    </main>
  )
}
