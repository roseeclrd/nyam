import { Button } from "@/components/ui/button"
import { ArrowRight, BookOpen } from "lucide-react"

const resources = [
  {
    level: "Middle school/Junior high school",
    title: "Climate Change and Nature Preservation Curriculum for Middle School",
    description: "Each student will help solve a real-life problem in biodiversity conservation, by engaging in group work, research and debate.",
  },
  {
    level: "High school",
    title: "Climate Change and Nature Preservation Curriculum for High School",
    description: "Each student will help solve a real-life problem in biodiversity conservation, as they analyze environmental perspectives and acquire scientific knowledge.",
  },
  {
    level: "College/University",
    title: "TiME for Conservation Course Syllabus for Undergraduates",
    description: "Immerse undergraduate students into the world of conservation biology, allowing them to actively contribute to the preservation of biodiversity hotspots through informed decision-making and engagement.",
  },
]

export function Educators() {
  return (
    <section className="py-20 bg-primary">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <p className="text-primary-foreground/80 text-sm uppercase tracking-widest mb-4">
            Get free learning activities
          </p>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-primary-foreground mb-6">
            Are you a teacher or educator?
          </h2>
          <Button variant="outline" className="border-primary-foreground/50 text-primary-foreground hover:bg-primary-foreground/10">
            View all activities <ArrowRight className="w-4 h-4 ml-2" />
          </Button>
        </div>

        <div className="grid md:grid-cols-3 gap-6 lg:gap-8 mt-12">
          {resources.map((resource) => (
            <div
              key={resource.title}
              className="bg-primary-foreground rounded-2xl p-6 hover:shadow-xl transition-shadow"
            >
              <div className="flex items-center gap-2 mb-4">
                <BookOpen className="w-5 h-5 text-primary" />
                <span className="text-sm font-medium text-primary">{resource.level}</span>
              </div>
              <h3 className="font-serif text-xl font-bold text-foreground mb-3">
                {resource.title}
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                {resource.description}
              </p>
              <Button variant="link" className="text-primary p-0 h-auto">
                View more <ArrowRight className="w-4 h-4 ml-1" />
              </Button>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
