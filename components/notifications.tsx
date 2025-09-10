"use client"

import { useState } from "react"
import { Bell, CheckCircle, Clock, MessageSquare, Award, Settings, Filter, BarChart3, Calendar, Database, FileText, FolderOpen, HelpCircle, Home, Users, Search, Menu } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Switch } from "@/components/ui/switch"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarImage, AvatarFallback } from "@radix-ui/react-avatar"

interface Notification {
  id: string
  type: "task" | "assignment" | "deadline" | "admin" | "achievement" | "system"
  title: string
  message: string
  timestamp: string
  isRead: boolean
  actions?: { label: string; variant?: "default" | "outline" }[]
}

const mockNotifications: Notification[] = [
  {
    id: "1",
    type: "task",
    title: "New custom task available",
    message:
      'A new high-priority custom task "Deep Learning Algorithm Review" has been added to the available tickets.',
    timestamp: "10 minutes ago",
    isRead: false,
    actions: [{ label: "View Task" }, { label: "Dismiss", variant: "outline" }],
  },
  {
    id: "2",
    type: "assignment",
    title: "You've been assigned a client ticket",
    message:
      'Admin has assigned you ticket #2839 "Machine Learning Dataset Analysis". Please review it as soon as possible.',
    timestamp: "1 hour ago",
    isRead: false,
    actions: [{ label: "Open Ticket" }, { label: "Dismiss", variant: "outline" }],
  },
  {
    id: "3",
    type: "deadline",
    title: "Deadline approaching in 12h",
    message:
      'Ticket #2845 "Quantum Computing Review" is due in 12 hours. Please ensure timely completion to maintain your SLA.',
    timestamp: "3 hours ago",
    isRead: false,
    actions: [{ label: "View Ticket" }, { label: "Dismiss", variant: "outline" }],
  },
  {
    id: "4",
    type: "admin",
    title: "Admin message",
    message:
      'Your submission for ticket #2810 "Neural Network Architecture" has been approved with excellent feedback. Great work!',
    timestamp: "Yesterday at 14:20",
    isRead: true,
    actions: [{ label: "View Message" }, { label: "Dismiss", variant: "outline" }],
  },
  {
    id: "5",
    type: "achievement",
    title: "XP bonus awarded",
    message:
      "You've received a 50 XP bonus for completing 5 consecutive tasks before deadline. Keep up the great work!",
    timestamp: "2 days ago",
    isRead: true,
    actions: [{ label: "View Profile" }, { label: "Dismiss", variant: "outline" }],
  },
  {
    id: "6",
    type: "system",
    title: "System update completed",
    message: "The platform has been updated with new features and improvements. Check out the latest changes.",
    timestamp: "3 days ago",
    isRead: true,
    actions: [{ label: "See Changes" }, { label: "Dismiss", variant: "outline" }],
  },
]

const getNotificationIcon = (type: string) => {
  switch (type) {
    case "task":
      return <Bell className="h-5 w-5 text-blue-500" />
    case "assignment":
      return <CheckCircle className="h-5 w-5 text-green-500" />
    case "deadline":
      return <Clock className="h-5 w-5 text-orange-500" />
    case "admin":
      return <MessageSquare className="h-5 w-5 text-gray-600" />
    case "achievement":
      return <Award className="h-5 w-5 text-green-500" />
    case "system":
      return <Settings className="h-5 w-5 text-gray-500" />
    default:
      return <Bell className="h-5 w-5 text-gray-500" />
  }
}

const getNotificationBgColor = (type: string) => {
  switch (type) {
    case "task":
      return "bg-blue-50"
    case "assignment":
      return "bg-green-50"
    case "deadline":
      return "bg-orange-50"
    case "admin":
      return "bg-gray-50"
    case "achievement":
      return "bg-green-50"
    case "system":
      return "bg-gray-50"
    default:
      return "bg-gray-50"
  }
}

export default function NotificationsPage() {
  const [notifications, setNotifications] = useState(mockNotifications)
  const [preferences, setPreferences] = useState({
    newTickets: true,
    assignments: true,
    deadlines: true,
    statusUpdates: true,
    adminMessages: true,
    achievements: true,
    systemUpdates: false,
    weeklyReport: true,
  })
  const [deliveryMethod, setDeliveryMethod] = useState("both")
  const [isSidebarOpen, setIsSidebarOpen] = useState(true)

  const unreadCount = notifications.filter((n) => !n.isRead).length

  const markAllAsRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, isRead: true })))
  }

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Sidebar */}
      <div
        className={`fixed top-0 left-0 h-screen bg-[#1f2937] text-white flex flex-col transition-all duration-300 ease-in-out ${
          isSidebarOpen ? "w-64" : "w-20"
        }`}
      >
        <div className="p-4 border-b border-[#374151]">
          <div className="flex items-center">
            <button onClick={() => setIsSidebarOpen(!isSidebarOpen)} className="p-2 rounded-md hover:bg-[#374151]">
              <Menu className="w-5 h-5 text-white" />
            </button>
            <div
              className={`flex items-center overflow-hidden transition-all duration-300 ease-in-out ${
                isSidebarOpen ? "w-full opacity-100 ml-2" : "w-0 opacity-0 ml-0"
              }`}
            >
            <span className="font-semibold whitespace-nowrap">ETKAN AI</span>
              <a href="/notifications"><Bell className="w-5 h-5 text-[#2563eb]  text-xs ml-20" /></a>
            </div>
          </div>
        </div>

        <nav className="flex-1 p-4">
          <div className="space-y-2">
            {[
              { href: "/researcher-dashboard", icon: Home, label: "Dashboard"},
              { href: "/ticket-board", icon: FileText, label: "Overview" },
              { href: "/researcher-analytics", icon: BarChart3, label: "Analytics"},
              { href: "/knowledge-base", icon: Database, label: "Knowledge Base"},
              { href: "/calendar", icon: Calendar, label: "Calendar"},
            ].map((item) => (
              <a
                key={item.label}
                href={item.href}
              >
                <item.icon className="w-4 h-4 flex-shrink-0" />
                <span
                  className={`overflow-hidden whitespace-nowrap transition-all duration-200 ${
                    isSidebarOpen ? "w-auto ml-3" : "w-0 ml-0"
                  }`}
                >
                  {item.label}
                </span>
              </a>
            ))}
          </div>
        </nav>

        <div className="p-4 border-t border-[#374151]">
          <a
            href="#"
            className={`flex items-center px-3 py-2 rounded-lg text-[#9ca3af] hover:bg-[#374151] hover:text-white ${
              !isSidebarOpen && "justify-center"
            }`}
          >
            <HelpCircle className="w-4 h-4 flex-shrink-0" />
            <span
              className={`overflow-hidden whitespace-nowrap transition-all duration-200 ${
                isSidebarOpen ? "w-auto ml-3" : "w-0 ml-0"
              }`}
            >
              Help
            </span>
          </a>
        </div>
      </div>

      {/* Main Content */}
      <div
        className={`flex-1 flex flex-col transition-all duration-300 ease-in-out ${
          isSidebarOpen ? "ml-64" : "ml-20"
        }`}
      >
        {/* Header */}
          <header className="bg-white border-b border-[#e5e7eb] px-6 py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <h1 className="text-3xl font-semibold text-[#1f2937] mb-2">Notifiactions</h1>
              </div>
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2">
                  <Avatar className="w-8 h-8">
                    <AvatarImage src="/professional-man-researcher.png" />
                    <AvatarFallback>DM</AvatarFallback>
                  </Avatar>
                  <span className="text-sm font-medium"><a href="/researcher-profile">David Miller</a></span>
                </div>
              </div>
            </div>
          </header>

        <div className="flex-1 p-6">
          <div className="max-w-4xl mx-auto">
            {/* Recent Notifications */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 mb-8">
              <div className="p-6 border-b border-gray-200">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <h2 className="text-lg font-semibold">Recent Notifications</h2>
                    <Badge variant="secondary">{unreadCount} New</Badge>
                  </div>
                  <span className="text-sm text-gray-500">Last updated: Aug 15, 2025 - 15:33</span>
                </div>
              </div>

              <div className="divide-y divide-gray-200">
                {notifications.map((notification) => (
                  <div key={notification.id} className={`p-6 ${!notification.isRead ? "bg-blue-50" : ""}`}>
                    <div className="flex gap-4">
                      <div className={`p-2 rounded-full ${getNotificationBgColor(notification.type)}`}>
                        {getNotificationIcon(notification.type)}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-start justify-between">
                          <div>
                            <h3 className="font-medium text-gray-900">{notification.title}</h3>
                            <p className="text-gray-600 mt-1">{notification.message}</p>
                          </div>
                          <div className="flex items-center gap-2">
                            <span className="text-sm text-gray-500">{notification.timestamp}</span>
                            {!notification.isRead && <div className="w-2 h-2 bg-blue-500 rounded-full"></div>}
                          </div>
                        </div>
                        {notification.actions && (
                          <div className="flex gap-2 mt-4">
                            {notification.actions.map((action, index) => (
                              <Button key={index} size="sm" variant={action.variant || "default"}>
                                {action.label}
                              </Button>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Notification Preferences */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200">
              <div className="p-6 border-b border-gray-200">
                <h2 className="text-lg font-semibold">Notification Preferences</h2>
              </div>

              <div className="p-6">
                <div className="grid grid-cols-2 gap-8">
                  <div>
                    <h3 className="font-medium text-gray-900 mb-4">Ticket Notifications</h3>
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-gray-700">New available tickets</span>
                        <Switch
                          checked={preferences.newTickets}
                          onCheckedChange={(checked) => setPreferences((prev) => ({ ...prev, newTickets: checked }))}
                        />
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-gray-700">Ticket assignments</span>
                        <Switch
                          checked={preferences.assignments}
                          onCheckedChange={(checked) => setPreferences((prev) => ({ ...prev, assignments: checked }))}
                        />
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-gray-700">Deadline reminders</span>
                        <Switch
                          checked={preferences.deadlines}
                          onCheckedChange={(checked) => setPreferences((prev) => ({ ...prev, deadlines: checked }))}
                        />
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-gray-700">Status updates</span>
                        <Switch
                          checked={preferences.statusUpdates}
                          onCheckedChange={(checked) => setPreferences((prev) => ({ ...prev, statusUpdates: checked }))}
                        />
                      </div>
                    </div>
                  </div>

                  <div>
                    <h3 className="font-medium text-gray-900 mb-4">System Notifications</h3>
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-gray-700">Admin messages</span>
                        <Switch
                          checked={preferences.adminMessages}
                          onCheckedChange={(checked) => setPreferences((prev) => ({ ...prev, adminMessages: checked }))}
                        />
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-gray-700">XP and achievements</span>
                        <Switch
                          checked={preferences.achievements}
                          onCheckedChange={(checked) => setPreferences((prev) => ({ ...prev, achievements: checked }))}
                        />
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-gray-700">System updates</span>
                        <Switch
                          checked={preferences.systemUpdates}
                          onCheckedChange={(checked) => setPreferences((prev) => ({ ...prev, systemUpdates: checked }))}
                        />
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-gray-700">Weekly performance summary</span>
                        <Switch
                          checked={preferences.weeklyReport}
                          onCheckedChange={(checked) => setPreferences((prev) => ({ ...prev, weeklyReport: checked }))}
                        />
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-8 pt-6 border-t border-gray-200">
                  <h3 className="font-medium text-gray-900 mb-4">Notification Delivery</h3>
                  <div className="flex gap-4">
                    <Button
                      variant={deliveryMethod === "app" ? "default" : "outline"}
                      size="sm"
                      onClick={() => setDeliveryMethod("app")}
                    >
                      In-App
                    </Button>
                    <Button
                      variant={deliveryMethod === "email" ? "default" : "outline"}
                      size="sm"
                      onClick={() => setDeliveryMethod("email")}
                    >
                      Email
                    </Button>
                    <Button
                      variant={deliveryMethod === "both" ? "default" : "outline"}
                      size="sm"
                      onClick={() => setDeliveryMethod("both")}
                    >
                      Both
                    </Button>
                  </div>
                </div>

                <div className="mt-6 flex justify-end">
                  <Button>Save Preferences</Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}