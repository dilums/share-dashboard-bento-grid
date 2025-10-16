"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Progress } from "@/components/ui/progress"
import { X, ChevronDown, Mail, Crown, Clock, Sparkles } from "lucide-react"


type TeamMember = {
  id: string
  email: string
  name?: string
  avatar?: string
  role: "admin" | "pending"
  initials: string
}

export function TeamInviteCard() {
  const [email, setEmail] = useState("")
  const [isInviting, setIsInviting] = useState(false)


  const [teamMembers, setTeamMembers] = useState<TeamMember[]>([
    { id: "1", email: "emma@untitledui.com", initials: "E", role: "pending", avatar: "/avatars/1.jpg",},
    { id: "2", email: "caitlyn@untitledui.com", initials: "C", role: "pending",avatar: "/avatars/2.jpg", },
    { id: "3", email: "liamay@untitledui.com", initials: "L", role: "pending", avatar: "/avatars/3.jpg",},
    { id: "4", email: "frankie@untitledui.com", initials: "F", role: "admin",avatar: "/avatars/4.jpg",},
    {
      id: "5",
      email: "mathilde@untitledui.com",
      name: "Mathilde Lewis",
      avatar: "/avatars/0.jpg",
      initials: "ML",
      role: "admin",
    },
    {
      id: "6",
      email: "sienna@untitledui.com",
      name: "Sienna Hewitt",
      initials: "SH",
      role: "admin",
      avatar: "/avatars/8.jpg",
    },
  ])

  const seatsUsed = teamMembers.length
  const totalSeats = 5
  const seatsProgress = (seatsUsed / totalSeats) * 100

  const handleInvite = async () => {
    if (!email || !email.includes("@")) return

    setIsInviting(true)
    await new Promise((resolve) => setTimeout(resolve, 1000))

    const newMember: TeamMember = {
      id: Date.now().toString(),
      email,
      initials: email[0].toUpperCase(),
      role: "pending",
    }

    setTeamMembers([newMember, ...teamMembers])
    setEmail("")
    setIsInviting(false)

    
  }

  const handleRemoveMember = (id: string) => {
    setTeamMembers(teamMembers.filter((m) => m.id !== id))
    
  }

  const handleRoleChange = (id: string, newRole: "admin" | "pending") => {
    setTeamMembers(teamMembers.map((m) => (m.id === id ? { ...m, role: newRole } : m)))
   
  }

  return (
    <Card className="h-full group transition-all duration-300 hover:shadow-lg hover:shadow-primary/5 hover:border-primary/20">
      <CardHeader>
        <div className="flex items-start justify-between">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <CardTitle className="text-xl">Invite team members</CardTitle>
              <Sparkles className="h-4 w-4 text-primary animate-pulse" />
            </div>
            <CardDescription>We&apos;ll email them instructions and a link to create an account.</CardDescription>
          </div>
          <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-foreground">
            <X className="h-4 w-4" />
          </Button>
        </div>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-2">
          <label className="text-sm font-medium text-foreground">Invite email</label>
          <div className="flex gap-2">
            <div className="relative flex-1">
              <Mail className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                type="email"
                placeholder="Enter email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleInvite()}
                className="pl-10 transition-all duration-200 focus:ring-2 focus:ring-primary/20"
              />
            </div>
            <Button
              onClick={handleInvite}
              disabled={!email || isInviting}
              className="transition-all duration-200 hover:scale-105 active:scale-95"
            >
              {isInviting ? (
                <div className="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
              ) : (
                "Send invite"
              )}
            </Button>
          </div>
        </div>

        <div className="space-y-3 max-h-96 overflow-y-auto pr-2">
          {teamMembers.map((member, index) => (
            <div
              key={member.id}
              className="flex items-center gap-3 rounded-lg border border-border bg-card p-3 transition-all duration-200 hover:border-primary/30 hover:bg-accent/50 animate-in fade-in slide-in-from-top-2"
              style={{ animationDelay: `${index * 50}ms` }}
            >
              <Avatar className="h-10 w-10 transition-all duration-200 hover:scale-110">
                <AvatarImage src={member.avatar || "/placeholder.svg"} />
                <AvatarFallback className="bg-primary/10 text-primary font-medium">{member.initials}</AvatarFallback>
              </Avatar>

              <div className="flex-1 min-w-0">
                {member.name && <p className="text-sm font-medium text-foreground truncate">{member.name}</p>}
                <p className="text-sm text-muted-foreground truncate">{member.email}</p>
              </div>

              <div className="flex items-center gap-2">
                {member.role === "pending" ? (
                  <Badge variant="secondary" className="gap-1 animate-pulse">
                    <Clock className="h-3 w-3" />
                    Pending
                  </Badge>
                ) : (
                  <Badge variant="default" className="gap-1 bg-primary/10 text-primary hover:bg-primary/20">
                    <Crown className="h-3 w-3" />
                    Admin
                  </Badge>
                )}

                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="h-8 text-muted-foreground hover:text-foreground transition-all duration-200"
                    >
                      Can edit
                      <ChevronDown className="ml-1 h-3 w-3" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" className="w-40">
                    <DropdownMenuItem onClick={() => handleRoleChange(member.id, "admin")}>Make admin</DropdownMenuItem>
                    <DropdownMenuItem onClick={() => handleRoleChange(member.id, "pending")}>
                      Revoke access
                    </DropdownMenuItem>
                    <DropdownMenuItem
                      onClick={() => handleRemoveMember(member.id)}
                      className="text-destructive focus:text-destructive"
                    >
                      Remove
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            </div>
          ))}
        </div>

        <div className="space-y-3 rounded-lg border border-border bg-accent/30 p-4 transition-all duration-300 hover:border-primary/30">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="rounded-lg bg-primary/10 p-2">
                <Crown className="h-4 w-4 text-primary" />
              </div>
              <div>
                <p className="text-sm font-medium text-foreground">Enterprise license</p>
                <p className="text-xs text-muted-foreground">Upgrade your account to add more users.</p>
              </div>
            </div>
            <Button variant="link" className="text-primary hover:text-primary/80 transition-all duration-200">
              Upgrade
            </Button>
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">Seats used</span>
              <span className="font-medium text-foreground">
                {seatsUsed}/{totalSeats} seats
              </span>
            </div>
            <Progress value={seatsProgress} className="h-2 transition-all duration-500" />
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
