import Image from "next/image"
import { Button } from "@/components/ui/button"

const species = [
  {
    country: "Ecuador",
    name: "Giant Otter",
    status: "Endangered species",
    image: "/photos/один.png", // путь от public
    link: "See all threatened species in Ecuador >",
  },
  {
    country: "Brazil",
    name: "Northern Muriqui",
    status: "Critically Endangered",
    image: "/images/northern-muriqui.jpg",
    link: "See all threatened species in Brazil >",
  },
  {
    country: "Ecuador",
    name: "White-fronted Capuchin",
    status: "Critically Endangered",
    image: "/images/white-fronted-capuchin.jpg",
    link: "See all threatened species in Ecuador >",
  },
]

export function Species() {
  return (
    <section className="py-20 bg-card">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-4">
            Protect us now!
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            See which species you will protect in each of this year&apos;s proposed habitats.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
          {species.map((animal) => (
            <div
              key={animal.name}
              className="group relative rounded-2xl overflow-hidden aspect-[3/4]"
            >
              <Image
                src={animal.image}
                alt={animal.name}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 via-foreground/30 to-transparent" />

              <div className="absolute top-4 left-4">
                <span className="px-3 py-1 bg-accent text-accent-foreground text-xs font-semibold rounded-full uppercase">
                  Thank you
                </span>
              </div>

              <div className="absolute bottom-0 left-0 right-0 p-6">
                <p className="text-primary-foreground/70 text-xs uppercase tracking-widest mb-1">
                  {animal.country}
                </p>
                <h3 className="font-serif text-2xl font-bold text-primary-foreground mb-1">
                  {animal.name}
                </h3>
                <p className="text-accent text-sm font-medium mb-4">
                  {animal.status}
                </p>
                <Button variant="link" className="text-primary-foreground p-0 h-auto text-sm">
                  {animal.link}
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}