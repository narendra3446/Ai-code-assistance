import type { NextRequest } from "next/server"

export async function POST(request: NextRequest) {
  const { action, email, password, newPassword } = await request.json()

  try {
    const backendUrl = process.env.NEXT_PUBLIC_BACKEND_URL || "http://localhost:5000"

    if (action === "register") {
      const response = await fetch(`${backendUrl}/api/auth/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      })
      return Response.json(await response.json(), { status: response.status })
    } else if (action === "login") {
      const response = await fetch(`${backendUrl}/api/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      })
      return Response.json(await response.json(), { status: response.status })
    } else if (action === "reset-password") {
      const response = await fetch(`${backendUrl}/api/auth/reset-password`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, new_password: newPassword }),
      })
      return Response.json(await response.json(), { status: response.status })
    }
  } catch (error) {
    console.error("Auth error:", error)
    return Response.json({ error: "Auth failed" }, { status: 500 })
  }
}
