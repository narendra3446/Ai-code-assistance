import type { NextRequest } from "next/server"

export async function POST(request: NextRequest) {
  try {
    const { code, language } = await request.json()

    if (!code || !language) {
      return Response.json({ error: "Code and language are required" }, { status: 400 })
    }

    // Call Python backend
    const backendUrl = process.env.NEXT_PUBLIC_BACKEND_URL || "http://localhost:5000"
    const token = request.headers.get("Authorization") || ""

    const response = await fetch(`${backendUrl}/api/analyze`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: token,
      },
      body: JSON.stringify({ code, language }),
    })

    if (!response.ok) {
      throw new Error(`Backend error: ${response.status}`)
    }

    const data = await response.json()
    return Response.json(data)
  } catch (error) {
    console.error("Analysis error:", error)
    return Response.json({ error: "Failed to analyze code" }, { status: 500 })
  }
}
