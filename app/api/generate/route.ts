import { NextResponse } from "next/server"

export const runtime = "nodejs"

function fileToDataUrl(file: File) {
  return file.arrayBuffer().then((buffer) => {
    const mimeType = file.type || "application/octet-stream"
    const base64 = Buffer.from(buffer).toString("base64")
    return `data:${mimeType};base64,${base64}`
  })
}

function extractAssistantTextAndImage(message: any): { text: string | null; image: string | null } {
  const content = message?.content
  if (!content) return { text: null, image: null }

  if (typeof content === "string") return { text: content, image: null }

  if (!Array.isArray(content)) return { text: JSON.stringify(content), image: null }

  let textParts: string[] = []
  let image: string | null = null

  for (const part of content) {
    if (!part) continue
    if ((part.type === "text" || part.type === "output_text") && typeof part.text === "string") {
      textParts.push(part.text)
    }

    if (part.type === "image_url") {
      if (typeof part.image_url === "string") image = part.image_url
      if (typeof part.image_url?.url === "string") image = part.image_url.url
      if (typeof part.url === "string") image = part.url
    }

    if (part.type === "image") {
      if (typeof part.image?.url === "string") image = part.image.url
      if (typeof part.url === "string") image = part.url
    }
  }

  const text = textParts.length ? textParts.join("\n") : null
  return { text, image }
}

function findImageUrlInText(text: string): string | null {
  const markdownMatch = text.match(/!\[[^\]]*\]\(([^)]+)\)/)
  if (markdownMatch?.[1]) return markdownMatch[1]

  const dataUrlMatch = text.match(/data:image\/[a-zA-Z0-9.+-]+;base64,[A-Za-z0-9+/=]+/)
  if (dataUrlMatch?.[0]) return dataUrlMatch[0]

  const urlMatch = text.match(/https?:\/\/\S+/)
  if (urlMatch?.[0]) return urlMatch[0].replace(/[),.]+$/, "")

  return null
}

function extractImageFromCompletion(completion: any): string | null {
  const message = completion?.choices?.[0]?.message

  if (typeof message?.image_url?.url === "string") return message.image_url.url
  if (typeof message?.image_url === "string") return message.image_url
  if (typeof message?.image?.url === "string") return message.image.url
  if (typeof message?.image === "string") return message.image
  if (typeof message?.url === "string") return message.url

  const images = completion?.images ?? message?.images ?? completion?.data
  if (Array.isArray(images) && images.length) {
    const first = images[0]
    if (typeof first === "string") return first
    if (typeof first?.url === "string") return first.url
    if (typeof first?.image_url?.url === "string") return first.image_url.url
    if (typeof first?.b64_json === "string") return `data:image/png;base64,${first.b64_json}`
  }

  const content = message?.content
  if (typeof content === "string") return findImageUrlInText(content)
  if (Array.isArray(content)) {
    for (const part of content) {
      if (!part) continue
      if (typeof part?.image_url?.url === "string") return part.image_url.url
      if (typeof part?.image_url === "string") return part.image_url
      if (typeof part?.image?.url === "string") return part.image.url
      if (typeof part?.url === "string") return part.url
    }
  }

  if (typeof content === "string") {
    const trimmed = content.trim()
    if (trimmed.startsWith("{") || trimmed.startsWith("[")) {
      try {
        const parsed = JSON.parse(trimmed)
        return extractImageFromCompletion({ choices: [{ message: { content: parsed } }] })
      } catch {
        // ignore
      }
    }
  }

  return null
}

export async function POST(request: Request) {
  const apiKey = process.env.OPENROUTER_API_KEY
  if (!apiKey) return NextResponse.json({ error: "Missing OPENROUTER_API_KEY" }, { status: 500 })

  const formData = await request.formData()
  const prompt = String(formData.get("prompt") ?? "").trim()
  const imageFile = formData.get("image")

  if (!prompt) return NextResponse.json({ error: "Missing prompt" }, { status: 400 })
  if (!(imageFile instanceof File)) return NextResponse.json({ error: "Missing image file" }, { status: 400 })
  if (!imageFile.type.startsWith("image/")) return NextResponse.json({ error: "Unsupported image type" }, { status: 400 })

  const imageUrl = await fileToDataUrl(imageFile)

  const payload = {
    model: "google/gemini-2.5-flash-image",
    messages: [
      {
        role: "user",
        content: [
          { type: "text", text: prompt },
          { type: "image_url", image_url: { url: imageUrl } },
        ],
      },
    ],
  }

  const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
      ...(process.env.OPENROUTER_SITE_URL ? { "HTTP-Referer": process.env.OPENROUTER_SITE_URL } : {}),
      ...(process.env.OPENROUTER_SITE_NAME ? { "X-Title": process.env.OPENROUTER_SITE_NAME } : {}),
    },
    body: JSON.stringify(payload),
  })

  const responseText = await response.text()
  if (!response.ok) {
    return NextResponse.json(
      {
        error: "OpenRouter request failed",
        status: response.status,
        details: responseText,
      },
      { status: 502 },
    )
  }

  const completion = JSON.parse(responseText)
  const message = completion?.choices?.[0]?.message
  const extracted = extractAssistantTextAndImage(message)
  const image = extracted.image ?? extractImageFromCompletion(completion)
  const text =
    extracted.text ??
    (typeof message?.content === "string" ? message.content : message?.content ? JSON.stringify(message.content) : null)

  return NextResponse.json({
    text,
    image,
    message,
    usage: completion?.usage ?? null,
  })
}
