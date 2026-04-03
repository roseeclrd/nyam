import { Sprout, Bus, Shield  } from "lucide-react"

const steps = [
{
    icon: Sprout,
    value: "28",
    label: "Факторов незаконного сноса и повреждения деревьев, особенно в Алатауском и Бостандыкском районах.",
    description: "Должны быть восстановлены 4 650 деревьев для компенсации ущерба природе.",
  },
  {
    icon: Bus,
    value: "1,000,000",
    label: " Автомобилей ежедневно выезжают на дороги мегаполиса",
    description: "Увеличивается загрязнение воздуха, пробок и выбросов вредных веществ, что ухудшает здоровье людей и состояние экосистемы города.",
  },
  {
    icon: Shield,
    value: "7,889",
    label: "Уголовных правонарушений за 2025 год было зафиксировано",
    description: "Жители чувствуют себя менее защищёнными, особенно ночью.",
  },
]

export function HowItWorks() {
  return (
    <section className="py-20 bg-card">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-3 gap-8 lg:gap-12">
          {steps.map((step) => (
            <div key={step.label} className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-6">
                <step.icon className="w-8 h-8 text-primary" />
              </div>
              <h3 className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-2">
                {step.value}
              </h3>
              <p className="text-lg font-semibold text-primary mb-2">
                {step.label}
              </p>
              <p className="text-muted-foreground text-sm max-w-xs mx-auto">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}