"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Send, Smartphone } from "lucide-react"
import { QRCodeDisplay } from "./qr-code-display"

export function MobileAppCard() {
  const [phoneNumber, setPhoneNumber] = useState("")
  const [countryCode, setCountryCode] = useState("US")
  const [isSending, setIsSending] = useState(false)


  const handleSendSMS = async () => {
    if (!phoneNumber) return

    setIsSending(true)
    // Simulate sending SMS
    await new Promise((resolve) => setTimeout(resolve, 1500))
    setIsSending(false)

  
    setPhoneNumber("")
  }

  return (
    <Card className="group transition-all duration-300 hover:shadow-lg hover:shadow-primary/5 hover:border-primary/20">
      <CardHeader>
        <div className="flex items-center gap-2">
          <Smartphone className="h-5 w-5 text-primary" />
          <CardTitle className="text-xl">Get the mobile app</CardTitle>
        </div>
        <CardDescription>Access your dashboard on the go with our app.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-2">
          <label className="text-sm font-medium text-foreground">Send link via SMS</label>
          <div className="flex gap-2">
            <Select value={countryCode} onValueChange={setCountryCode}>
              <SelectTrigger className="w-24 transition-all duration-200 focus:ring-2 focus:ring-primary/20">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="US">🇺🇸 US</SelectItem>
                <SelectItem value="UK">🇬🇧 UK</SelectItem>
                <SelectItem value="CA">🇨🇦 CA</SelectItem>
                <SelectItem value="AU">🇦🇺 AU</SelectItem>
              </SelectContent>
            </Select>
            <Input
              placeholder="+1 (555) 000-0000"
              value={phoneNumber}
              onChange={(e) => setPhoneNumber(e.target.value)}
              className="flex-1 transition-all duration-200 focus:ring-2 focus:ring-primary/20"
            />
            <Button
              onClick={handleSendSMS}
              disabled={!phoneNumber || isSending}
              className="transition-all duration-200 hover:scale-105 active:scale-95"
            >
              {isSending ? (
                <div className="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
              ) : (
                <Send className="h-4 w-4" />
              )}
            </Button>
          </div>
        </div>

        <div className="space-y-4">
          <div className="text-center">
            <p className="text-sm font-medium text-muted-foreground">OR scan to open</p>
          </div>

          <QRCodeDisplay />

          <div className="flex items-center justify-center gap-3">
            <Button
              variant="outline"
              className="flex-1 transition-all duration-200 hover:bg-foreground hover:text-background bg-transparent"
              onClick={() => window.open("https://play.google.com", "_blank")}
            >
              <svg className="mr-2 h-5 w-5" viewBox="0 0 24 24" fill="currentColor">
                <path d="M3,20.5V3.5C3,2.91 3.34,2.39 3.84,2.15L13.69,12L3.84,21.85C3.34,21.6 3,21.09 3,20.5M16.81,15.12L6.05,21.34L14.54,12.85L16.81,15.12M20.16,10.81C20.5,11.08 20.75,11.5 20.75,12C20.75,12.5 20.53,12.9 20.18,13.18L17.89,14.5L15.39,12L17.89,9.5L20.16,10.81M6.05,2.66L16.81,8.88L14.54,11.15L6.05,2.66Z" />
              </svg>
              Google Play
            </Button>
            <Button
              variant="outline"
              className="flex-1 transition-all duration-200 hover:bg-foreground hover:text-background bg-transparent"
              onClick={() => window.open("https://apps.apple.com", "_blank")}
            >
              <svg className="mr-2 h-5 w-5" viewBox="0 0 24 24" fill="currentColor">
                <path d="M18.71,19.5C17.88,20.74 17,21.95 15.66,21.97C14.32,22 13.89,21.18 12.37,21.18C10.84,21.18 10.37,21.95 9.1,22C7.79,22.05 6.8,20.68 5.96,19.47C4.25,17 2.94,12.45 4.7,9.39C5.57,7.87 7.13,6.91 8.82,6.88C10.1,6.86 11.32,7.75 12.11,7.75C12.89,7.75 14.37,6.68 15.92,6.84C16.57,6.87 18.39,7.1 19.56,8.82C19.47,8.88 17.39,10.1 17.41,12.63C17.44,15.65 20.06,16.66 20.09,16.67C20.06,16.74 19.67,18.11 18.71,19.5M13,3.5C13.73,2.67 14.94,2.04 15.94,2C16.07,3.17 15.6,4.35 14.9,5.19C14.21,6.04 13.07,6.7 11.95,6.61C11.8,5.46 12.36,4.26 13,3.5Z" />
              </svg>
              App Store
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
