"use client"

import { ShareLinkCard } from "./share-link-card"
import { MobileAppCard } from "./mobile-app-card"
import { TeamInviteCard } from "./team-invite-card"

export function DashboardCards() {
  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <div className="flex flex-col gap-6">
        <div className="animate-in fade-in slide-in-from-left-4 duration-700">
          <ShareLinkCard />
        </div>
        <div className="animate-in fade-in slide-in-from-left-4 duration-700 delay-150">
          <MobileAppCard />
        </div>
      </div>
      <div className="animate-in fade-in slide-in-from-right-4 duration-700 delay-300">
        <TeamInviteCard />
      </div>
    </div>
  )
}
