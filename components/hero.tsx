import Image from "next/image"
import { Button } from "@/components/ui/button"

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <Image
          src="/images/hero-earth.jpg"
          alt="Rainforest canopy"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-b from-foreground/60 via-foreground/40 to-foreground/70" />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto pt-20">
        <p className="text-primary-foreground/80 text-sm uppercase tracking-widest mb-4 font-medium">
         Транспорт, Экология, Безопасность
        </p>
        <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl font-bold text-primary-foreground mb-6 text-balance">
          Экология Алматы
        </h1>
        <p className="text-primary-foreground/90 text-lg md:text-xl max-w-2xl mx-auto mb-10 text-pretty">
          Мы объединяем людей, чтобы сохранять природу и редкие виды Алматы через совместные проекты.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button size="lg"  variant="outline" className="bg-[#f7f3dc] text-[#056608] hover:bg-[#CFF2D8] px-8 py-6 text-lg transition-colors duration-300">
            Игра природы
          </Button>
          <Button size="lg"  variant="outline" className="bg-[#f7f3dc] text-[#056608] hover:bg-[#CFF2D8] px-8 py-6 text-lg transition-colors duration-300">
            ИИ Помощник 
          </Button>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-primary-foreground/50 rounded-full flex items-start justify-center p-2">
          <div className="w-1.5 h-3 bg-primary-foreground/50 rounded-full" />
        </div>
      </div>
    </section>
  )
}
