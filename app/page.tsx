import './style.css'
import { DashboardCards } from "./dashboard-cards"
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Share Dashboard Bento Grid",
  description: "demo by @DilumSanjaya",
};

export default function Page() {
  return (
    <div className="min-h-screen bg-background p-4 md:p-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8 animate-in fade-in slide-in-from-top-4 duration-700">
          <h1 className="text-4xl font-bold tracking-tight text-foreground">Dashboard Settings</h1>
          <p className="mt-2 text-muted-foreground">Manage your dashboard, invite team members, and share your app</p>
        </div>
        <DashboardCards />
      </div>
    </div>
  )
}
