import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Volume2, Heart } from "lucide-react"

function formatNumber(num: number): string {
  return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",")
}

const habitats = [
  {
    name: "IKIAM Reserve",
    country: "Ecuador",
    image: "/images/ikiam-reserve.jpg",
    raised: 3483,
    goal: 50000,
    votes: 19,
  },
  {
    name: "Río Roberto",
    country: "Ecuador",
    image: "/images/rio-roberto.jpg",
    raised: 2566,
    goal: 105000,
    votes: 14,
  },
  {
    name: "Rocha Bros",
    country: "Brazil",
    image: "/images/rocha-bros.jpg",
    raised: 2566,
    goal: 100000,
    votes: 14,
  },
]

export function Habitats() {
  return (
  <section className="py-20 bg-secondary">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-12">
        <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-4">
          Save this year&apos;s threatened habitats
        </h2>
      </div>

      <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
        {habitats.map((habitat) => (
          <div
            key={habitat.name}
              className="bg-card rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow"
            >
              <div className="relative h-56">
                <Image
                  src={habitat.image}
                  alt={habitat.name}
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4">
                  <h3 className="text-xl font-bold text-primary-foreground">{habitat.name}</h3>
                  <p className="text-primary-foreground/80 text-sm">{habitat.country}</p>
                </div>
              </div>

              <div className="p-5">
                <div className="mb-4">
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-muted-foreground">Funds raised this year:</span>
                    <span className="font-semibold text-foreground">
                      ${formatNumber(habitat.raised)} out of ${formatNumber(habitat.goal)}
                    </span>
                  </div>
                  <div className="w-full h-2 bg-secondary rounded-full overflow-hidden">
                    <div
                      className="h-full bg-primary rounded-full transition-all duration-500"
                      style={{ width: `${(habitat.raised / habitat.goal) * 100}%` }}
                    />
                  </div>
                </div>

                <div className="flex items-center gap-3 mb-4">
                  <button className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors">
                    <Volume2 className="w-4 h-4" />
                    Listen to the habitat
                  </button>
                </div>

                <div className="flex items-center gap-3">
                  <Button className="flex-1 bg-primary hover:bg-primary/90 text-primary-foreground">
                    Donate
                  </Button>
                  <Button variant="outline" size="icon">
                    <Heart className="w-4 h-4" />
                  </Button>
                </div>

                <p className="text-center text-sm text-muted-foreground mt-3">
                  {habitat.votes} votes this year!
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
