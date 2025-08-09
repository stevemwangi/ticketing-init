"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { LayoutDashboard, Ticket, BarChart, MessageSquare, Settings, HelpCircle, User, LogOut } from "lucide-react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { useAuth } from "@/contexts/AuthContext"

export function Sidebar() {
  const pathname = usePathname()
  const { logout } = useAuth()

  const menuItems = [
    { icon: LayoutDashboard, label: "Dashboard", href: "/dashboard" },
    { icon: Ticket, label: "Tickets", href: "/tickets" },
    { icon: BarChart, label: "Reports", href: "/reports" },
    { icon: MessageSquare, label: "Messages", href: "/messages" },
    { icon: User, label: "My Account", href: "/my-account" },
    { icon: Settings, label: "Settings", href: "/settings" },
    { icon: HelpCircle, label: "Help & Support", href: "/support" },
  ]

  return (
    <div className="w-64 h-full bg-white shadow-md flex flex-col">
      <div className="p-4 border-b">
        <h1 className="text-2xl font-bold bg-gradient-to-r from-orange-500 to-violet-500 bg-clip-text text-transparent">
          Ticketing System
        </h1>
      </div>
      <div className="flex-1 overflow-y-auto p-4">
        <nav className="space-y-2">
          {menuItems.map((item) => (
            <Link key={item.href} href={item.href} passHref>
              <Button
                variant="ghost"
                className={cn(
                  "w-full justify-start",
                  pathname === item.href ? "bg-orange-100 text-orange-700" : "hover:bg-orange-50",
                )}
              >
                <item.icon className="mr-2 h-4 w-4" />
                {item.label}
              </Button>
            </Link>
          ))}
        </nav>
      </div>
      <div className="p-4 border-t">
        <Button
          variant="ghost"
          className="w-full justify-start text-red-500 hover:bg-red-50 hover:text-red-600"
          onClick={logout}
        >
          <LogOut className="mr-2 h-4 w-4" />
          Logout
        </Button>
      </div>
    </div>
  )
}

