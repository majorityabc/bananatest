"use client"

import type React from "react"

import { useState, useCallback } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Label } from "@/components/ui/label"
import { Upload, ImageIcon, Sparkles, Copy, X, ArrowRight } from "lucide-react"
import { BananaIcon } from "./banana-icon"

export function ImageEditor() {
  const [uploadedImage, setUploadedImage] = useState<string | null>(null)
  const [uploadedFile, setUploadedFile] = useState<File | null>(null)
  const [prompt, setPrompt] = useState("")
  const [model, setModel] = useState("nano-banana")
  const [mode, setMode] = useState<"image-to-image" | "text-to-image">("image-to-image")
  const [isGenerating, setIsGenerating] = useState(false)
  const [generatedImage, setGeneratedImage] = useState<string | null>(null)
  const [generatedText, setGeneratedText] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)

  const handleImageUpload = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      setUploadedFile(file)
      const reader = new FileReader()
      reader.onload = (e) => {
        setUploadedImage(e.target?.result as string)
      }
      reader.readAsDataURL(file)
    }
  }, [])

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    const file = e.dataTransfer.files[0]
    if (file && file.type.startsWith("image/")) {
      setUploadedFile(file)
      const reader = new FileReader()
      reader.onload = (e) => {
        setUploadedImage(e.target?.result as string)
      }
      reader.readAsDataURL(file)
    }
  }, [])

  const handleGenerate = async () => {
    setError(null)
    setGeneratedImage(null)
    setGeneratedText(null)
    setIsGenerating(true)

    try {
      if (mode === "text-to-image") throw new Error("Text-to-image is not implemented yet.")
      if (mode === "image-to-image" && !uploadedFile) throw new Error("Please upload an image first.")
      if (!prompt.trim()) throw new Error("Please enter a prompt.")

      const formData = new FormData()
      formData.set("prompt", prompt.trim())
      if (uploadedFile) formData.set("image", uploadedFile)

      const response = await fetch("/api/generate", { method: "POST", body: formData })
      const data = await response.json().catch(() => null)
      if (!response.ok) throw new Error(data?.error || "Generation failed.")

      const image =
        typeof data?.image === "string"
          ? data.image
          : typeof data?.image?.url === "string"
            ? data.image.url
            : null
      const text = typeof data?.text === "string" ? data.text : null

      setGeneratedImage(image)
      setGeneratedText(text ?? (image ? null : data?.message ? JSON.stringify(data.message, null, 2) : null))
    } catch (e: any) {
      setError(e?.message || "Something went wrong.")
    } finally {
      setIsGenerating(false)
    }
  }

  return (
    <section id="generator" className="py-20 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-sm font-semibold text-primary uppercase tracking-wide mb-2">Get Started</h2>
          <h3 className="text-4xl font-bold text-foreground mb-4">Try The AI Editor</h3>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Experience the power of nano-banana&apos;s natural language image editing. Transform any photo with simple
            text commands
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Input Panel */}
          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-card-foreground">
                <Sparkles className="w-5 h-5 text-primary" />
                Prompt Engine
              </CardTitle>
              <p className="text-sm text-muted-foreground">Transform your image with AI-powered editing</p>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Mode Toggle */}
              <div className="flex gap-2 p-1 bg-secondary rounded-lg">
                <button
                  onClick={() => setMode("image-to-image")}
                  className={`flex-1 py-2 px-4 rounded-md text-sm font-medium transition-colors ${
                    mode === "image-to-image"
                      ? "bg-background text-foreground"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  Image to Image
                </button>
                <button
                  onClick={() => setMode("text-to-image")}
                  className={`flex-1 py-2 px-4 rounded-md text-sm font-medium transition-colors ${
                    mode === "text-to-image"
                      ? "bg-background text-foreground"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  Text to Image
                </button>
              </div>

              {/* Model Selection */}
              <div className="space-y-2">
                <Label className="text-foreground">AI Model Selection</Label>
                <Select value={model} onValueChange={setModel}>
                  <SelectTrigger className="bg-secondary border-border text-foreground">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="bg-popover border-border">
                    <SelectItem value="nano-banana">
                      <div className="flex items-center gap-2">
                        <BananaIcon className="w-4 h-4" />
                        Nano Banana
                      </div>
                    </SelectItem>
                    <SelectItem value="nano-banana-pro">
                      <div className="flex items-center gap-2">
                        <BananaIcon className="w-4 h-4" />
                        Nano Banana Pro
                      </div>
                    </SelectItem>
                    <SelectItem value="seedream">SeeDream 4</SelectItem>
                  </SelectContent>
                </Select>
                <p className="text-xs text-muted-foreground">
                  Different models offer unique characteristics and styles
                </p>
              </div>

              {/* Image Upload */}
              {mode === "image-to-image" && (
                <div className="space-y-2">
                  <Label className="text-foreground">Reference Image</Label>
                  <div
                    onDrop={handleDrop}
                    onDragOver={(e) => e.preventDefault()}
                    className="relative border-2 border-dashed border-border rounded-lg p-8 text-center hover:border-primary/50 transition-colors"
                  >
                    {uploadedImage ? (
                      <div className="relative">
                        <img
                          src={uploadedImage || "/placeholder.svg"}
                          alt="Uploaded"
                          className="max-h-48 mx-auto rounded-lg"
                        />
                        <button
                          onClick={() => {
                            setUploadedImage(null)
                            setUploadedFile(null)
                          }}
                          className="absolute top-2 right-2 p-1 bg-background/80 rounded-full hover:bg-background"
                        >
                          <X className="w-4 h-4 text-foreground" />
                        </button>
                      </div>
                    ) : (
                      <>
                        <Upload className="w-10 h-10 mx-auto text-muted-foreground mb-4" />
                        <p className="text-muted-foreground mb-2">Drag and drop or click to upload</p>
                        <p className="text-xs text-muted-foreground">Max 10MB</p>
                        <input
                          type="file"
                          accept="image/*"
                          onChange={handleImageUpload}
                          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                        />
                      </>
                    )}
                  </div>
                </div>
              )}

              {/* Prompt Input */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <Label className="text-foreground">Main Prompt</Label>
                  <button className="text-muted-foreground hover:text-foreground">
                    <Copy className="w-4 h-4" />
                  </button>
                </div>
                <Textarea
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                  placeholder="Describe how you want to transform your image..."
                  className="min-h-[120px] bg-secondary border-border text-foreground placeholder:text-muted-foreground"
                />
              </div>

              <Button
                onClick={handleGenerate}
                disabled={
                  isGenerating ||
                  !prompt.trim() ||
                  (mode === "image-to-image" && (!uploadedImage || !uploadedFile))
                }
                className="w-full bg-primary text-primary-foreground hover:bg-primary/90"
              >
                {isGenerating ? (
                  <>
                    <div className="w-4 h-4 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin mr-2" />
                    Generating...
                  </>
                ) : (
                  <>
                    Generate Now
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </>
                )}
              </Button>
              {error ? <p className="text-sm text-destructive">{error}</p> : null}
            </CardContent>
          </Card>

          {/* Output Panel */}
          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-card-foreground">
                <ImageIcon className="w-5 h-5 text-primary" />
                Output Gallery
              </CardTitle>
              <p className="text-sm text-muted-foreground">Your ultra-fast AI creations appear here instantly</p>
            </CardHeader>
            <CardContent>
              <div className="aspect-square rounded-lg bg-secondary flex items-center justify-center overflow-hidden">
                {generatedImage ? (
                  <img
                    src={generatedImage || "/placeholder.svg"}
                    alt="Generated"
                    className="w-full h-full object-cover"
                  />
                ) : generatedText ? (
                  <div className="text-left p-6 overflow-auto w-full h-full">
                    <p className="text-sm text-foreground whitespace-pre-wrap">{generatedText}</p>
                  </div>
                ) : (
                  <div className="text-center p-8">
                    <BananaIcon className="w-16 h-16 mx-auto mb-4 opacity-50" />
                    <p className="text-muted-foreground font-medium mb-2">Ready for instant generation</p>
                    <p className="text-sm text-muted-foreground">Enter your prompt and unleash the power</p>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
