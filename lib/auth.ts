// Authentication utilities for user management
export interface User {
  id: string
  email: string
  password: string
  role: "user" | "admin"
  createdAt: string
}

export interface AnalysisRecord {
  id: string
  userId: string
  code: string
  language: string
  errors: string
  correctedCode: string
  createdAt: string
}

// In-memory storage (in production, use a real database)
const STORAGE_KEY_USERS = "codefix_users"
const STORAGE_KEY_ANALYSES = "codefix_analyses"

export function getStoredUsers(): User[] {
  if (typeof window === "undefined") return []
  const data = localStorage.getItem(STORAGE_KEY_USERS)
  return data ? JSON.parse(data) : []
}

export function saveUser(user: User) {
  if (typeof window === "undefined") return
  const users = getStoredUsers()
  const exists = users.find((u) => u.email === user.email)
  if (!exists) {
    users.push(user)
    localStorage.setItem(STORAGE_KEY_USERS, JSON.stringify(users))
  }
}

export function getUser(email: string, password: string): User | null {
  const users = getStoredUsers()
  return users.find((u) => u.email === email && u.password === password) || null
}

export function getUserById(id: string): User | null {
  const users = getStoredUsers()
  return users.find((u) => u.id === id) || null
}

export function getStoredAnalyses(): AnalysisRecord[] {
  if (typeof window === "undefined") return []
  const data = localStorage.getItem(STORAGE_KEY_ANALYSES)
  return data ? JSON.parse(data) : []
}

export function saveAnalysis(analysis: AnalysisRecord) {
  if (typeof window === "undefined") return
  const analyses = getStoredAnalyses()
  analyses.push(analysis)
  localStorage.setItem(STORAGE_KEY_ANALYSES, JSON.stringify(analyses))
}

export function getUserAnalyses(userId: string): AnalysisRecord[] {
  const analyses = getStoredAnalyses()
  return analyses.filter((a) => a.userId === userId)
}

export function getSystemStats() {
  const users = getStoredUsers()
  const analyses = getStoredAnalyses()
  return {
    totalUsers: users.length,
    totalAnalyses: analyses.length,
    analysissByLanguage: {
      python: analyses.filter((a) => a.language === "python").length,
      javascript: analyses.filter((a) => a.language === "javascript").length,
      typescript: analyses.filter((a) => a.language === "typescript").length,
      cpp: analyses.filter((a) => a.language === "c++").length,
    },
  }
}
