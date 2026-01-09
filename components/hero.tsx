import Link from "next/link"
import { BananaIcon, BananaDecoration } from "./banana-icon"
import { Button } from "@/components/ui/button"
import { ArrowRight, Sparkles } from "lucide-react"

export function Hero() {
  return (
    <section className="relative pt-32 pb-20 px-4 overflow-hidden">
      <BananaDecoration className="top-20 left-10 rotate-12" />
      <BananaDecoration className="top-40 right-20 -rotate-45" />
      <BananaDecoration className="bottom-10 left-1/4 rotate-90" />

      <div className="max-w-5xl mx-auto text-center relative z-10">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-8">
          <span className="text-2xl">🍌</span>
          <span className="text-primary font-medium">The AI model that outperforms Flux Kontext</span>
          <Link href="#generator" className="text-primary hover:underline flex items-center gap-1">
            Try Now <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <h1 className="text-5xl md:text-7xl font-bold text-foreground mb-6 text-balance">Nano Banana</h1>

        <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto mb-10 text-pretty leading-relaxed">
          Transform any image with simple text prompts. Nano-banana&apos;s advanced model delivers consistent character
          editing and scene preservation that surpasses Flux Kontext. Experience the future of AI image editing.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button
            asChild
            size="lg"
            className="bg-primary text-primary-foreground hover:bg-primary/90 text-lg px-8 py-6"
          >
            <Link href="#generator" className="flex items-center gap-2">
              Start Editing
              <BananaIcon className="w-5 h-5" />
            </Link>
          </Button>
          <Button
            asChild
            variant="outline"
            size="lg"
            className="border-border text-foreground hover:bg-secondary text-lg px-8 py-6 bg-transparent"
          >
            <Link href="#showcase">View Examples</Link>
          </Button>
        </div>

        <div className="flex items-center justify-center gap-8 mt-12 text-muted-foreground">
          <div className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-primary" />
            <span>One-shot editing</span>
          </div>
          <div className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-primary" />
            <span>Multi-image support</span>
          </div>
          <div className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-primary" />
            <span>Natural language</span>
          </div>
        </div>
      </div>
    </section>
  )
}
