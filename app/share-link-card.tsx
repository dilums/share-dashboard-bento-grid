"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Copy, Check, ExternalLink } from "lucide-react"


export function ShareLinkCard() {
  const [copied, setCopied] = useState(false)

  const dashboardUrl = "dashboard.untitledui.com"

  const handleCopy = async () => {
    await navigator.clipboard.writeText(dashboardUrl)
    setCopied(true)
  
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <Card className="group transition-all duration-300 hover:shadow-lg hover:shadow-primary/5 hover:border-primary/20">
      <CardHeader>
        <div className="flex items-start justify-between">
          <div className="space-y-1">
            <CardTitle className="text-xl">Your dashboard is live</CardTitle>
            <CardDescription>Future changes will be published automatically.</CardDescription>
          </div>
          <div className="h-2 w-2 rounded-full bg-success animate-pulse-glow" />
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-2">
          <label className="text-sm font-medium text-foreground">Share link</label>
          <div className="flex gap-2">
            <div className="relative flex-1">
              <Input
                value={dashboardUrl}
                readOnly
                className="pr-10 font-mono text-sm transition-all duration-200 focus:ring-2 focus:ring-primary/20"
              />
              <Button
                size="icon"
                variant="ghost"
                className="absolute right-1 top-1/2 h-7 w-7 -translate-y-1/2 transition-all duration-200 hover:bg-primary/10"
                onClick={handleCopy}
              >
                {copied ? (
                  <Check className="h-4 w-4 text-success animate-in zoom-in duration-200" />
                ) : (
                  <Copy className="h-4 w-4 text-muted-foreground" />
                )}
              </Button>
            </div>
            <Button
              variant="outline"
              size="icon"
              className="transition-all duration-200 hover:bg-primary hover:text-primary-foreground hover:border-primary bg-transparent"
              onClick={() => window.open(`https://${dashboardUrl}`, "_blank")}
            >
              <ExternalLink className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
