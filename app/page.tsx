"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Code2, Zap, BarChart3, ArrowRight } from "lucide-react"

export default function Home() {
  const router = useRouter()

  useEffect(() => {
    const user = localStorage.getItem("user")
    if (user) {
      const userData = JSON.parse(user)
      if (userData.role === "admin") {
        router.push("/admin/dashboard")
      } else {
        router.push("/dashboard")
      }
    }
  }, [router])

  return (
    <main className="min-h-screen bg-background overflow-hidden">
      {/* Animated background elements */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-accent/20 rounded-full blur-3xl animate-pulse delay-1000" />
      </div>

      {/* Content */}
      <div className="relative z-10">
        {/* Navigation */}
        <nav className="flex items-center justify-between px-6 py-6 md:px-12">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center">
              <Code2 className="w-6 h-6 text-primary-foreground" />
            </div>
            <span className="text-2xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">CodeFix</span>
          </div>
          <div className="flex items-center gap-3">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => router.push("/auth/login")}
              className="text-foreground hover:text-primary"
            >
              Sign In
            </Button>
            <Button
              size="sm"
              onClick={() => router.push("/auth/register")}
              className="bg-primary hover:bg-primary/90 text-primary-foreground"
            >
              Get Started
            </Button>
          </div>
        </nav>

        {/* Hero Section */}
        <section className="max-w-6xl mx-auto px-6 md:px-12 py-20 md:py-32">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="space-y-4">
                <div className="inline-block px-4 py-2 rounded-full bg-primary/10 border border-primary/30">
                  <span className="text-sm font-semibold text-primary">Powered by AI</span>
                </div>
                <h1 className="text-5xl md:text-6xl font-bold text-foreground leading-tight">
                  Code Analysis
                  <span className="block bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                    Made Intelligent
                  </span>
                </h1>
                <p className="text-lg text-foreground/70 max-w-lg">
                  Analyze, debug, and fix code in Python, JavaScript, TypeScript, and C++. Get instant corrections and detailed insights.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <Button
                  size="lg"
                  onClick={() => router.push("/auth/register")}
                  className="bg-gradient-to-r from-primary to-accent hover:from-primary/90 hover:to-accent/90 text-primary-foreground font-semibold group"
                >
                  Start Analyzing
                  <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition" />
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  onClick={() => router.push("/auth/login")}
                  className="border-border hover:bg-card"
                >
                  Sign In
                </Button>
              </div>

              <div className="grid grid-cols-2 gap-6 pt-8 border-t border-border/50">
                <div>
                  <div className="text-2xl font-bold text-accent">4+</div>
                  <p className="text-sm text-muted-foreground">Languages Supported</p>
                </div>
                <div>
                  <div className="text-2xl font-bold text-primary">Instant</div>
                  <p className="text-sm text-muted-foreground">Analysis & Fixes</p>
                </div>
              </div>
            </div>

            {/* Code Preview Card */}
            <div className="hidden md:block">
              <div className="card-elevated rounded-2xl overflow-hidden">
                <div className="bg-gradient-to-r from-primary/20 to-accent/20 px-6 py-4 border-b border-border flex items-center gap-3">
                  <div className="w-3 h-3 rounded-full bg-red-500" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500" />
                  <div className="w-3 h-3 rounded-full bg-green-500" />
                  <span className="text-xs text-muted-foreground ml-auto font-mono">code.py</span>
                </div>
                <div className="p-6 font-mono text-sm text-muted-foreground space-y-2 max-h-96 overflow-auto bg-background/50">
                  <div><span className="text-primary">def</span> calculate(x):</div>
                  <div className="ml-4">y = x * <span className="text-accent">2</span></div>
                  <div className="ml-4">
                    <span className="text-red-500">print(y)</span>
                  </div>
                  <div className="mt-4 pt-4 border-t border-border/50">
                    <div className="text-green-500">✓ Fixed version:</div>
                  </div>
                  <div className="mt-2"><span className="text-primary">def</span> calculate(x):</div>
                  <div className="ml-4">y = x * <span className="text-accent">2</span></div>
                  <div className="ml-4">
                    <span className="text-green-500">return y</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="max-w-6xl mx-auto px-6 md:px-12 py-20">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-foreground mb-4">Powerful Features</h2>
            <p className="text-lg text-muted-foreground">Everything you need for code analysis and debugging</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="card-elevated rounded-xl p-8 hover:border-primary/50 transition group">
              <div className="w-12 h-12 bg-primary/20 rounded-lg flex items-center justify-center mb-4 group-hover:bg-primary/30 transition">
                <Code2 className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-xl font-bold text-foreground mb-2">Multi-Language</h3>
              <p className="text-muted-foreground">Support for Python, JavaScript, TypeScript, and C++</p>
            </div>

            <div className="card-elevated rounded-xl p-8 hover:border-accent/50 transition group">
              <div className="w-12 h-12 bg-accent/20 rounded-lg flex items-center justify-center mb-4 group-hover:bg-accent/30 transition">
                <Zap className="w-6 h-6 text-accent" />
              </div>
              <h3 className="text-xl font-bold text-foreground mb-2">Lightning Fast</h3>
              <p className="text-muted-foreground">Get instant analysis and corrections in seconds</p>
            </div>

            <div className="card-elevated rounded-xl p-8 hover:border-primary/50 transition group">
              <div className="w-12 h-12 bg-primary/20 rounded-lg flex items-center justify-center mb-4 group-hover:bg-primary/30 transition">
                <BarChart3 className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-xl font-bold text-foreground mb-2">Track Progress</h3>
              <p className="text-muted-foreground">View history and analytics of all code analyses</p>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="max-w-4xl mx-auto px-6 md:px-12 py-16 mb-12">
          <div className="gradient-primary rounded-2xl p-12 text-center border border-primary/20">
            <h2 className="text-3xl font-bold text-foreground mb-4">Ready to improve your code?</h2>
            <p className="text-foreground/80 mb-8">Join thousands of developers using CodeFix AI</p>
            <Button
              size="lg"
              onClick={() => router.push("/auth/register")}
              className="bg-background text-primary hover:bg-background/90 font-semibold"
            >
              Start Free Now
            </Button>
          </div>
        </section>
      </div>
    </main>
  )
}
