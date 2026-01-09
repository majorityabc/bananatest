import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { BananaIcon } from "./banana-icon"
import { Zap } from "lucide-react"

const showcaseItems = [
  {
    image: "/ai-generated-mountain-landscape-with-snow-peaks.jpg",
    title: "Ultra-Fast Mountain Generation",
    description: "Created in 0.8 seconds with Nano Banana's optimized neural engine",
  },
  {
    image: "/ai-generated-beautiful-garden-with-flowers.jpg",
    title: "Instant Garden Creation",
    description: "Complex scene rendered in milliseconds using Nano Banana technology",
  },
  {
    image: "/ai-generated-tropical-beach-sunset.jpg",
    title: "Real-time Beach Synthesis",
    description: "Nano Banana delivers photorealistic results at lightning speed",
  },
  {
    image: "/ai-generated-northern-lights-aurora.jpg",
    title: "Rapid Aurora Generation",
    description: "Advanced effects processed instantly with Nano Banana AI",
  },
]

export function Showcase() {
  return (
    <section id="showcase" className="py-20 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-sm font-semibold text-primary uppercase tracking-wide mb-2">Showcase</h2>
          <h3 className="text-4xl font-bold text-foreground mb-4">Lightning-Fast AI Creations</h3>
          <p className="text-muted-foreground">See what Nano Banana generates in milliseconds</p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {showcaseItems.map((item, index) => (
            <Card
              key={index}
              className="bg-card border-border overflow-hidden group hover:border-primary/50 transition-colors"
            >
              <div className="aspect-video relative overflow-hidden">
                <img
                  src={item.image || "/placeholder.svg"}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-4 left-4 flex items-center gap-2 px-3 py-1.5 bg-background/80 backdrop-blur-sm rounded-full">
                  <BananaIcon className="w-4 h-4" />
                  <span className="text-xs font-medium text-foreground">Nano Banana Speed</span>
                </div>
              </div>
              <CardContent className="p-6">
                <h4 className="text-lg font-semibold text-card-foreground mb-2">{item.title}</h4>
                <p className="text-muted-foreground text-sm">{item.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <p className="text-muted-foreground mb-4">Experience the power of Nano Banana yourself</p>
          <Button asChild className="bg-primary text-primary-foreground hover:bg-primary/90">
            <a href="#generator" className="flex items-center gap-2">
              <Zap className="w-4 h-4" />
              Try Nano Banana Generator
            </a>
          </Button>
        </div>
      </div>
    </section>
  )
}
