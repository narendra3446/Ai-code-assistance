"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

interface AnalysisResultProps {
  errors: string | string[]
  correctedCode: string
  explanation: string
  language: string
  onSave?: () => void
}

export function AnalysisResult({ errors, correctedCode, explanation, language, onSave }: AnalysisResultProps) {
  const handleCopyCode = () => {
    navigator.clipboard.writeText(correctedCode)
  }

  const errorText = Array.isArray(errors) ? errors.join('\n') : errors

  return (
    <div className="space-y-4">
      <Card>
        <CardHeader>
          <CardTitle>Error Analysis</CardTitle>
          <CardDescription>Issues found in your code</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="p-3 rounded-lg bg-destructive/10 border border-destructive/30">
            <p className="text-sm whitespace-pre-wrap font-mono text-foreground">{errorText}</p>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Corrected Code</CardTitle>
          <CardDescription>Your error-free code is ready</CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="p-3 rounded-lg bg-primary/10 border border-primary/30 font-mono text-sm overflow-x-auto max-h-96">
            <pre className="text-xs whitespace-pre-wrap break-words">{correctedCode}</pre>
          </div>
          <Button onClick={handleCopyCode} variant="outline" className="w-full">
            Copy Code
          </Button>
        </CardContent>
      </Card>

      {explanation && (
        <Card>
          <CardHeader>
            <CardTitle>Summary</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-foreground">{explanation}</p>
          </CardContent>
        </Card>
      )}

      {onSave && (
        <Button onClick={onSave} className="w-full">
          Save to History
        </Button>
      )}
    </div>
  )
}
