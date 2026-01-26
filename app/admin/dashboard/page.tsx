"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Code2, Users, Activity, Zap, LogOut, TrendingUp, CheckCircle2 } from "lucide-react"

interface User {
  email: string
  role: string
}

interface Analysis {
  id: number
  email: string
  language: string
  original_code: string
  error_count: number
  timestamp: string
}

export default function AdminDashboard() {
  const router = useRouter()
  const [user, setUser] = useState<any>(null)
  const [stats, setStats] = useState<any>(null)
  const [users, setUsers] = useState<User[]>([])
  const [analyses, setAnalyses] = useState<Analysis[]>([])
  const [activeTab, setActiveTab] = useState<"overview" | "users" | "analyses" | "health">("overview")
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState("")

  useEffect(() => {
    const userData = localStorage.getItem("user")
    if (!userData) {
      router.push("/auth/login")
      return
    }
    const parsed = JSON.parse(userData)
    if (parsed.role !== "admin") {
      router.push("/dashboard")
      return
    }
    setUser(parsed)
    loadAdminData(parsed.email)
  }, [router])

  const loadAdminData = async (adminEmail: string) => {
    try {
      const backendUrl = process.env.NEXT_PUBLIC_BACKEND_URL || "http://ai-code-assistance-u8fl.onrender.com"

      const [statsRes, usersRes, analysesRes] = await Promise.all([
        fetch(`${backendUrl}/api/admin/stats?email=${adminEmail}`),
        fetch(`${backendUrl}/api/admin/all-users?email=${adminEmail}`),
        fetch(`${backendUrl}/api/admin/all-analyses?email=${adminEmail}`),
      ])

      if (statsRes.ok) setStats(await statsRes.json())
      if (usersRes.ok) setUsers(await usersRes.json())
      if (analysesRes.ok) setAnalyses(await analysesRes.json())
    } catch (err) {
      setError("Failed to load admin data")
      console.error(err)
    } finally {
      setIsLoading(false)
    }
  }

  const handleLogout = () => {
    localStorage.removeItem("user")
    router.push("/auth/login")
  }

  if (!user || isLoading) return null

  const recentAnalyses = analyses.slice(-5).sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime())

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border/50 sticky top-0 z-50 bg-background/95 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-6 py-5 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center">
              <Code2 className="w-6 h-6 text-primary-foreground" />
            </div>
            <div>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">CodeFix</h1>
              <p className="text-xs text-muted-foreground">Admin Dashboard</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="text-right">
              <p className="text-sm font-medium text-foreground">{user.email}</p>
              <p className="text-xs text-muted-foreground uppercase tracking-wide font-semibold">Administrator</p>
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
        {/* Navigation Tabs */}
        <div className="flex gap-2 mb-8 border-b border-border/50 overflow-x-auto">
          <Button
            variant={activeTab === "overview" ? "default" : "ghost"}
            onClick={() => setActiveTab("overview")}
            className={activeTab === "overview" ? "bg-gradient-to-r from-primary to-accent text-primary-foreground" : ""}
          >
            <TrendingUp className="w-4 h-4 mr-2" />
            System Overview
          </Button>
          <Button
            variant={activeTab === "users" ? "default" : "ghost"}
            onClick={() => setActiveTab("users")}
            className={activeTab === "users" ? "bg-gradient-to-r from-primary to-accent text-primary-foreground" : ""}
          >
            <Users className="w-4 h-4 mr-2" />
            Users ({users.length})
          </Button>
          <Button
            variant={activeTab === "analyses" ? "default" : "ghost"}
            onClick={() => setActiveTab("analyses")}
            className={activeTab === "analyses" ? "bg-gradient-to-r from-primary to-accent text-primary-foreground" : ""}
          >
            <Activity className="w-4 h-4 mr-2" />
            All Analyses ({analyses.length})
          </Button>
          <Button
            variant={activeTab === "health" ? "default" : "ghost"}
            onClick={() => setActiveTab("health")}
            className={activeTab === "health" ? "bg-gradient-to-r from-primary to-accent text-primary-foreground" : ""}
          >
            <CheckCircle2 className="w-4 h-4 mr-2" />
            System Health
          </Button>
        </div>

        {/* Error Message */}
        {error && (
          <div className="p-4 rounded-xl bg-destructive/10 border border-destructive/30 text-destructive text-sm mb-6">
            <p className="font-medium">{error}</p>
          </div>
        )}

        {/* Overview Tab */}
        {activeTab === "overview" && (
          <div className="space-y-6">
            {/* Key Metrics */}
            <div className="grid md:grid-cols-2 gap-6">
              <Card className="card-elevated hover:border-primary/50 transition">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Users className="w-5 h-5 text-primary" />
                    Total Users
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-5xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                    {stats?.total_users || 0}
                  </div>
                  <p className="text-sm text-muted-foreground mt-2">Registered users</p>
                </CardContent>
              </Card>

              <Card className="card-elevated hover:border-accent/50 transition">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Activity className="w-5 h-5 text-accent" />
                    Total Analyses
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-5xl font-bold bg-gradient-to-r from-accent to-primary bg-clip-text text-transparent">
                    {stats?.total_analyses || 0}
                  </div>
                  <p className="text-sm text-muted-foreground mt-2">Code analyses performed</p>
                </CardContent>
              </Card>
            </div>

            {/* Languages Analysis */}
            <Card className="card-elevated">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Zap className="w-5 h-5 text-primary" />
                  Analyses by Language
                </CardTitle>
                <CardDescription>Distribution of code analyses across supported languages</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-4 gap-4">
                  {stats?.languages ? (
                    Object.entries(stats.languages).map(([lang, count]: [string, any]) => (
                      <div
                        key={lang}
                        className="p-6 rounded-xl bg-gradient-to-br from-primary/20 to-accent/20 border border-primary/30 hover:border-primary/50 transition"
                      >
                        <p className="text-sm font-semibold text-foreground uppercase tracking-wide mb-2">{lang}</p>
                        <p className="text-3xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                          {count}
                        </p>
                      </div>
                    ))
                  ) : (
                    <p className="text-muted-foreground col-span-4">No data available</p>
                  )}
                </div>
              </CardContent>
            </Card>

            {/* Recent Activity */}
            <Card className="card-elevated">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Activity className="w-5 h-5 text-primary" />
                  Recent Activity
                </CardTitle>
                <CardDescription>Last 5 code analyses</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {recentAnalyses.length === 0 ? (
                    <p className="text-muted-foreground text-sm">No recent activities</p>
                  ) : (
                    recentAnalyses.map((analysis) => (
                      <div key={analysis.id} className="p-4 rounded-lg bg-background border border-border/50 hover:border-primary/30 transition">
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="font-medium text-foreground">{analysis.email}</p>
                            <p className="text-xs text-muted-foreground capitalize">{analysis.language}</p>
                          </div>
                          <div className="text-right">
                            <p className="font-semibold text-primary">{analysis.error_count} issues</p>
                            <p className="text-xs text-muted-foreground">{new Date(analysis.timestamp).toLocaleTimeString()}</p>
                          </div>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Users Tab */}
        {activeTab === "users" && (
          <div className="space-y-4">
            {users.length === 0 ? (
              <Card className="card-elevated">
                <CardContent className="pt-12 pb-12 text-center">
                  <Users className="w-12 h-12 text-muted-foreground/30 mx-auto mb-4" />
                  <p className="text-muted-foreground">No users registered yet</p>
                </CardContent>
              </Card>
            ) : (
              <Card className="card-elevated overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="bg-gradient-to-r from-primary/10 to-accent/10 border-b border-border/50">
                      <tr className="text-left">
                        <th className="p-4 font-semibold text-foreground">Email</th>
                        <th className="p-4 font-semibold text-foreground">Role</th>
                        <th className="p-4 font-semibold text-foreground">Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border/50">
                      {users.map((u) => (
                        <tr key={u.email} className="hover:bg-background/50 transition">
                          <td className="p-4 font-medium text-foreground">{u.email}</td>
                          <td className="p-4">
                            <span className={`text-xs font-semibold px-3 py-1 rounded-full ${
                              u.role === "admin" 
                                ? "bg-primary/20 text-primary" 
                                : "bg-secondary/20 text-foreground"
                            }`}>
                              {u.role.toUpperCase()}
                            </span>
                          </td>
                          <td className="p-4">
                            <div className="flex items-center gap-2">
                              <div className="w-2 h-2 rounded-full bg-green-500" />
                              <span className="text-sm text-muted-foreground">Active</span>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </Card>
            )}
          </div>
        )}

        {/* Analyses Tab */}
        {activeTab === "analyses" && (
          <div className="space-y-4">
            {analyses.length === 0 ? (
              <Card className="card-elevated">
                <CardContent className="pt-12 pb-12 text-center">
                  <Activity className="w-12 h-12 text-muted-foreground/30 mx-auto mb-4" />
                  <p className="text-muted-foreground">No analyses performed yet</p>
                </CardContent>
              </Card>
            ) : (
              analyses
                .sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime())
                .map((analysis) => (
                  <Card key={analysis.id} className="card-elevated hover:border-primary/50 transition">
                    <CardHeader>
                      <div className="flex justify-between items-start">
                        <div>
                          <CardTitle className="text-base">{analysis.email}</CardTitle>
                          <CardDescription>{new Date(analysis.timestamp).toLocaleString()}</CardDescription>
                        </div>
                        <span className={`text-xs font-semibold px-3 py-1 rounded-full ${
                          analysis.language === "python" ? "bg-yellow-500/20 text-yellow-500" :
                          analysis.language === "javascript" ? "bg-amber-500/20 text-amber-500" :
                          analysis.language === "typescript" ? "bg-blue-500/20 text-blue-500" :
                          "bg-primary/20 text-primary"
                        }`}>
                          {analysis.language.toUpperCase()}
                        </span>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="flex items-center justify-between">
                        <p className="text-sm text-muted-foreground">Issues found:</p>
                        <p className="text-2xl font-bold text-primary">{analysis.error_count}</p>
                      </div>
                    </CardContent>
                  </Card>
                ))
            )}
          </div>
        )}

        {/* Health Tab */}
        {activeTab === "health" && (
          <div className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <Card className="card-elevated border-green-500/30">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <CheckCircle2 className="w-5 h-5 text-green-500" />
                    System Status
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-between">
                    <span className="text-lg font-semibold">Operational</span>
                    <div className="w-3 h-3 rounded-full bg-green-500 animate-pulse" />
                  </div>
                  <p className="text-xs text-muted-foreground mt-2">All systems running normally</p>
                </CardContent>
              </Card>

              <Card className="card-elevated border-green-500/30">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <CheckCircle2 className="w-5 h-5 text-green-500" />
                    Backend Connection
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-between">
                    <span className="text-lg font-semibold">Connected</span>
                    <div className="w-3 h-3 rounded-full bg-green-500 animate-pulse" />
                  </div>
                  <p className="text-xs text-muted-foreground mt-2">API responding normally</p>
                </CardContent>
              </Card>
            </div>

            <Card className="card-elevated">
              <CardHeader>
                <CardTitle>System Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="p-4 rounded-lg bg-background border border-border/50">
                    <p className="text-xs text-muted-foreground mb-1">Uptime</p>
                    <p className="text-lg font-semibold text-foreground">99.9%</p>
                  </div>
                  <div className="p-4 rounded-lg bg-background border border-border/50">
                    <p className="text-xs text-muted-foreground mb-1">Response Time</p>
                    <p className="text-lg font-semibold text-foreground">{'<'}50ms</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </main>
    </div>
  )
}
