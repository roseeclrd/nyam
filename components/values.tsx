import { Users, Eye, Heart, Globe } from "lucide-react"

const values = [
  {
    icon: Users,
    title: "Crowdfunded",
    description: "The money to buy land and preserve biodiversity is crowdfunded.",
  },
  {
    icon: Eye,
    title: "Transparent",
    description: "100% of all crowdfunded donations goes directly to purchase and protect critical habitats.",
  },
  {
    icon: Heart,
    title: "Inclusive",
    description: "Everyone can vote for the conservation project they want to prioritize.",
  },
  {
    icon: Globe,
    title: "Globally local",
    description: "We always partner with local organizations and make sure that land stays in the hands of Indigenous peoples.",
  },
]

export function Values() {
  return (
    <section className="py-20 bg-secondary">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground">
            Our Values
          </h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {values.map((value) => (
            <div key={value.title} className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-6">
                <value.icon className="w-8 h-8 text-primary" />
              </div>
              <h3 className="font-serif text-xl font-bold text-foreground mb-3">
                {value.title}
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                {value.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
