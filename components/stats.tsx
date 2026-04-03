import { Sprout, Bus, Shield  } from "lucide-react"

const stats = [
{
  icon: Sprout,
  value: "19",
  label: "Экопостов контролируют качество воздуха в Алматы",
  description: "Система мониторинга позволяет отслеживать уровень загрязнения и принимать меры для его снижения.",
},
{
  icon: Bus,
  value: "2,400+",
  label: "Автобусов ежедневно обслуживают маршруты Алматы",
  description: "Развитая система общественного транспорта помогает снизить нагрузку на дороги и уменьшить выбросы.",
},
{
  icon: Shield,
  value: "−13%",
  label: "Снижение уровня преступности за 2025 год",
  description: "Повышение безопасности связано с усилением контроля и развитием систем видеонаблюдения.",
},
]

export function Stats() {
  return (
    <section className="py-20 bg-card">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-3 gap-8 lg:gap-12">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-6">
                <stat.icon className="w-8 h-8 text-primary" />
              </div>
              <h3 className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-2">
                {stat.value}
              </h3>
              <p className="text-lg font-semibold text-primary mb-2">{stat.label}</p>
              <p className="text-muted-foreground text-sm max-w-xs mx-auto">
                {stat.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
