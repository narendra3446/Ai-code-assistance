"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

interface CodeEditorProps {
  onAnalyze: (code: string, language: string) => void
  isLoading?: boolean
}

export function CodeEditor({ onAnalyze, isLoading }: CodeEditorProps) {
  const [code, setCode] = useState("")
  const [language, setLanguage] = useState("python")

  const handleAnalyze = () => {
    if (code.trim()) {
      onAnalyze(code, language)
    }
  }

  const languages = [
    { value: "python", label: "Python" },
    { value: "javascript", label: "JavaScript" },
    { value: "typescript", label: "TypeScript" },
    { value: "cpp", label: "C++" },
  ]

  return (
    <Card className="h-full flex flex-col">
      <CardHeader>
        <CardTitle>Code Editor</CardTitle>
        <CardDescription>Paste your code here for analysis</CardDescription>
      </CardHeader>
      <CardContent className="flex-1 flex flex-col gap-4">
        <div className="flex gap-2 items-end">
          <div className="flex-1">
            <label className="text-sm font-medium text-foreground block mb-2">Language</label>
            <select
              value={language}
              onChange={(e) => setLanguage(e.target.value)}
              className="w-full px-3 py-2 rounded-md border border-input bg-background text-foreground"
              disabled={isLoading}
            >
              {languages.map((lang) => (
                <option key={lang.value} value={lang.value}>
                  {lang.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="flex-1 flex flex-col">
          <label className="text-sm font-medium text-foreground mb-2">Code</label>
          <textarea
            value={code}
            onChange={(e) => setCode(e.target.value)}
            placeholder="Paste your code here..."
            className="flex-1 p-3 rounded-md border border-input bg-background text-foreground font-mono text-sm resize-none"
            disabled={isLoading}
          />
        </div>

        <Button onClick={handleAnalyze} disabled={!code.trim() || isLoading} className="w-full">
          {isLoading ? "Analyzing..." : "Analyze Code"}
        </Button>
      </CardContent>
    </Card>
  )
}
