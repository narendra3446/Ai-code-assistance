"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { CodeEditor } from "@/components/code-editor"
import { AnalysisResult } from "@/components/analysis-result"
import { Code2, BarChart3, LogOut, History, Zap } from "lucide-react"

interface Analysis {
  id: number
  email: string
  language: string
  original_code: string
  corrected_code: string
  errors: string[]
  error_count: number
  timestamp: string
  status: string
}
console.log("BACKEND URL:", process.env.NEXT_PUBLIC_BACKEND_URL);


export default function Dashboard() {
  const router = useRouter()
  const [user, setUser] = useState<any>(null)
  const [activeTab, setActiveTab] = useState<"analyze" | "history">("analyze")
  const [analysisResult, setAnalysisResult] = useState<any>(null)
  const [currentLanguage, setCurrentLanguage] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [userAnalyses, setUserAnalyses] = useState<Analysis[]>([])
  const [error, setError] = useState("")

  useEffect(() => {
    const userData = localStorage.getItem("user")
    if (!userData) {
      router.push("/login")
      return
    }
    const parsedUser = JSON.parse(userData)
    setUser(parsedUser)
    fetchAnalyses(parsedUser.email)
  }, [router])

  const fetchAnalyses = async (email: string) => {
    try {
      const backendUrl = "https://ai-code-assistance-qc7b.onrender.com"
      const response = await fetch(`${backendUrl}/api/user-analyses?email=${email}`)
      if (response.ok) {
        const data = await response.json()
        setUserAnalyses(data)
      }
    } catch (err) {
      console.error("Failed to fetch analyses:", err)
    }
  }

  const handleLogout = () => {
    localStorage.removeItem("user")
    router.push("/login")
  }

  const handleAnalyze = async (code: string, language: string) => {
    setCurrentLanguage(language)
    setIsLoading(true)
    setError("")

    try {
      const backendUrl = "https://ai-code-assistance-qc7b.onrender.com"

      const response = await fetch(`${backendUrl}/api/analyze-code`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ code, language, email: user.email }),
      })

      if (!response.ok) {
        throw new Error("Analysis failed")
      }

      const data = await response.json()
      setAnalysisResult(data)

      // Refresh analyses list
      fetchAnalyses(user.email)
    } catch (err) {
      setError("Failed to analyze code. Make sure the backend is running.")
      console.error("Analysis error:", err)
    } finally {
      setIsLoading(false)
    }
  }

  if (!user) return null

  const pythonCount = userAnalyses.filter((a) => a.language === "python").length
  const jsCount = userAnalyses.filter((a) => a.language === "javascript").length
  const tsCount = userAnalyses.filter((a) => a.language === "typescript").length
  const cppCount = userAnalyses.filter((a) => a.language === "cpp").length

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border/50 sticky top-0 z-50 bg-background/95 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-6 py-5 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center">
              <Code2 className="w-6 h-6 text-primary-foreground" />
            </div>
            <h1 className="text-2xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">CodeFix</h1>
          </div>
          <div className="flex items-center gap-4">
            <div className="text-right">
              <p className="text-sm font-medium text-foreground">{user.email}</p>
              <p className="text-xs text-muted-foreground capitalize">{user.role}</p>
            </div>
            <Button
              onClick={handleLogout}
              size="sm"
              variant="outline"
              className="border-border/50 hover:bg-destructive/10 hover:text-destructive hover:border-destructive/30 bg-transparent"
            >
              <LogOut className="w-4 h-4 mr-2" />
              Logout
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-6 py-8">
        {/* Stats Grid */}
        <div className="grid md:grid-cols-4 gap-4 mb-8">
          <Card className="card-elevated hover:border-primary/50 transition">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Total Analyses</p>
                  <div className="text-3xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                    {userAnalyses.length}
                  </div>
                </div>
                <Zap className="w-10 h-10 text-primary/30" />
              </div>
            </CardContent>
          </Card>

          <Card className="card-elevated hover:border-accent/50 transition">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Python</p>
                  <div className="text-3xl font-bold text-yellow-500">{pythonCount}</div>
                </div>
                <Code2 className="w-10 h-10 text-yellow-500/30" />
              </div>
            </CardContent>
          </Card>

          <Card className="card-elevated hover:border-primary/50 transition">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">JavaScript</p>
                  <div className="text-3xl font-bold text-amber-500">{jsCount}</div>
                </div>
                <Code2 className="w-10 h-10 text-amber-500/30" />
              </div>
            </CardContent>
          </Card>

          <Card className="card-elevated hover:border-primary/50 transition">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">TypeScript</p>
                  <div className="text-3xl font-bold text-blue-500">{tsCount}</div>
                </div>
                <Code2 className="w-10 h-10 text-blue-500/30" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Tabs */}
        <div className="flex gap-2 mb-6 border-b border-border/50">
          <Button
            variant={activeTab === "analyze" ? "default" : "ghost"}
            onClick={() => setActiveTab("analyze")}
            className={activeTab === "analyze" ? "bg-gradient-to-r from-primary to-accent text-primary-foreground" : ""}
          >
            <Zap className="w-4 h-4 mr-2" />
            Analyze Code
          </Button>
          <Button
            variant={activeTab === "history" ? "default" : "ghost"}
            onClick={() => setActiveTab("history")}
            className={activeTab === "history" ? "bg-gradient-to-r from-primary to-accent text-primary-foreground" : ""}
          >
            <History className="w-4 h-4 mr-2" />
            History ({userAnalyses.length})
          </Button>
        </div>

        {/* Error Message */}
        {error && (
          <div className="p-4 rounded-xl bg-destructive/10 border border-destructive/30 text-destructive text-sm mb-6">
            <p className="font-medium">{error}</p>
          </div>
        )}

        {/* Content */}
        {activeTab === "analyze" ? (
          <div className="grid lg:grid-cols-2 gap-6">
            <CodeEditor onAnalyze={handleAnalyze} isLoading={isLoading} />
            {analysisResult && (
              <AnalysisResult
                errors={analysisResult.errors.join("\n")}
                correctedCode={analysisResult.corrected_code}
                explanation={`Found ${analysisResult.error_count} issue(s)`}
                language={currentLanguage}
              />
            )}
          </div>
        ) : (
          <div className="space-y-4">
            {userAnalyses.length === 0 ? (
              <Card className="card-elevated">
                <CardContent className="pt-12 pb-12 text-center">
                  <BarChart3 className="w-12 h-12 text-muted-foreground/30 mx-auto mb-4" />
                  <p className="text-muted-foreground mb-2">No analysis history yet</p>
                  <p className="text-sm text-muted-foreground/70">Start by analyzing some code to see it here</p>
                </CardContent>
              </Card>
            ) : (
              userAnalyses
                .sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime())
                .map((analysis) => (
                  <Card key={analysis.id} className="card-elevated hover:border-primary/50 transition">
                    <CardHeader>
                      <div className="flex justify-between items-start">
                        <div>
                          <CardTitle className="text-base capitalize flex items-center gap-2">
                            {analysis.language}
                            <span className={`text-xs px-2 py-1 rounded-full font-medium ${
                              analysis.language === "python" ? "bg-yellow-500/20 text-yellow-500" :
                              analysis.language === "javascript" ? "bg-amber-500/20 text-amber-500" :
                              analysis.language === "typescript" ? "bg-blue-500/20 text-blue-500" :
                              "bg-primary/20 text-primary"
                            }`}>
                              {analysis.language}
                            </span>
                          </CardTitle>
                          <CardDescription>
                            {new Date(analysis.timestamp).toLocaleDateString()} at {new Date(analysis.timestamp).toLocaleTimeString()}
                          </CardDescription>
                        </div>
                        <div className="text-right">
                          <p className="text-2xl font-bold text-primary">{analysis.error_count}</p>
                          <p className="text-xs text-muted-foreground">issue{analysis.error_count !== 1 ? "s" : ""}</p>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <div>
                        <p className="text-xs font-semibold text-foreground mb-2 uppercase tracking-wide">Original Code:</p>
                        <div className="p-3 rounded-lg bg-background border border-border/50 text-muted-foreground font-mono text-xs overflow-x-auto max-h-20">
                          <pre>{analysis.original_code.substring(0, 150)}{analysis.original_code.length > 150 ? "..." : ""}</pre>
                        </div>
                      </div>
                      <div>
                        <p className="text-xs font-semibold text-foreground mb-2 uppercase tracking-wide">Issues Found:</p>
                        <div className="p-3 rounded-lg bg-destructive/5 border border-destructive/20 text-foreground font-mono text-xs overflow-x-auto max-h-20">
                          <pre>{Array.isArray(analysis.errors) ? analysis.errors.join("\n") : analysis.errors}</pre>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))
            )}
          </div>
        )}
      </main>
    </div>
  )
}


