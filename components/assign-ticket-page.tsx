"use client"

import { useState, useEffect } from "react"
import { Search, Filter, X, Clock, Star, Award, User, Check, Users, Calendar, FileText, Tag, Building, ArrowLeft, Menu, Bell, HelpCircle, BarChart3, Database, Settings, FolderOpen, UserPlus, ChevronDown, Activity, Home } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Progress } from "@/components/ui/progress"
import { Separator } from "@/components/ui/separator"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useRouter } from "next/navigation"
import { toast, Toaster } from "sonner"
import { CheckCircle } from "lucide-react"
import { Checkbox } from "@/components/ui/checkbox"

export default function AssignTicketPage() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true)
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedField, setSelectedField] = useState("All Fields")
  const [selectedRank, setSelectedRank] = useState("All Ranks")
  const [availableOnly, setAvailableOnly] = useState(true)
  const [selectedTickets, setSelectedTickets] = useState<any[]>([])
  const router = useRouter()

  // Mock data for researchers
  const researchers = [
    {
      id: 1,
      name: "Dr. Sarah Chen",
      email: "sarah.chen@university.edu",
      xp: 2450,
      completed: 47,
      rank: "Gold",
      activeTickets: 3,
      field: "AI Research",
      status: "Available",
      slaCompliance: 95,
      avatar: "SC"
    },
    {
      id: 2,
      name: "Dr. Michael Rodriguez",
      email: "m.rodriguez@research.org",
      xp: 1890,
      completed: 32,
      rank: "Silver",
      activeTickets: 1,
      field: "Medicine",
      status: "Available",
      slaCompliance: 78,
      avatar: "MR"
    },
    {
      id: 3,
      name: "Dr. Emily Johnson",
      email: "e.johnson@tech.com",
      xp: 980,
      completed: 15,
      rank: "Bronze",
      activeTickets: 0,
      field: "Engineering",
      status: "Paused",
      slaCompliance: 92,
      avatar: "EJ"
    },
    {
      id: 4,
      name: "Dr. Alex Thompson",
      email: "alex.thompson@ai-lab.edu",
      xp: 3200,
      completed: 62,
      rank: "Gold",
      activeTickets: 2,
      field: "Computer Science",
      status: "Available",
      slaCompliance: 98,
      avatar: "AT"
    },
    {
      id: 5,
      name: "Dr. Lisa Wang",
      email: "lisa.wang@quantum.org",
      xp: 2100,
      completed: 38,
      rank: "Silver",
      activeTickets: 4,
      field: "Physics",
      status: "Available",
      slaCompliance: 89,
      avatar: "LW"
    }
  ]

  const fields = ["All Fields", "AI Research", "Medicine", "Engineering", "Computer Science", "Physics", "Data Science"]
  const ranks = ["All Ranks", "Gold", "Silver", "Bronze"]

  // Load selected tickets from sessionStorage
  useEffect(() => {
    const storedTickets = sessionStorage.getItem('selectedTicketsForAssignment')
    if (storedTickets) {
      try {
        const parsedTickets = JSON.parse(storedTickets)
        setSelectedTickets(parsedTickets)
      } catch (error) {
        console.error('Error parsing stored tickets:', error)
        router.push('/ticket-management')
      }
    } else {
      // If no tickets selected, redirect back
      router.push('/ticket-management')
    }
  }, [router])

  // Add cleanup effect to handle page refresh/navigation
  useEffect(() => {
    const handleBeforeUnload = () => {
      // Keep the data for page refreshes
      // sessionStorage will persist through refreshes
    }

    const handleRouteChange = () => {
      // Only clear if navigating away (not to ticket-management)
      if (!window.location.pathname.includes('ticket-management')) {
        sessionStorage.removeItem('selectedTicketsForAssignment')
      }
    }

    window.addEventListener('beforeunload', handleBeforeUnload)
    window.addEventListener('popstate', handleRouteChange)

    return () => {
      window.removeEventListener('beforeunload', handleBeforeUnload)
      window.removeEventListener('popstate', handleRouteChange)
    }
  }, [])

  const filteredResearchers = researchers.filter(researcher => {
    const matchesSearch = researcher.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         researcher.email.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesField = selectedField === "All Fields" || researcher.field === selectedField
    const matchesRank = selectedRank === "All Ranks" || researcher.rank === selectedRank
    const matchesAvailability = !availableOnly || researcher.status === "Available"
    
    return matchesSearch && matchesField && matchesRank && matchesAvailability
  })

  const handleAssignTicket = (researcherId: number, researcherName: string) => {
    console.log(`Assigning ${selectedTickets.length} tickets to researcher ${researcherId} - ${researcherName}`)
    
    // Create assignment data to pass back
    const assignmentData = {
      researcherId,
      researcherName,
      assignedAt: new Date().toISOString(),
      ticketIds: selectedTickets.map(ticket => ticket.id),
      ticketTitles: selectedTickets.map(ticket => ticket.title)
    }

    // Show success toast
    toast.success(`Assigned ${selectedTickets.length} ticket${selectedTickets.length > 1 ? 's' : ''} to ${researcherName}!`, {
      icon: <CheckCircle className="w-5 h-5" />,
      style: {
        backgroundColor: "#f0fdf4",
        color: "#166534",
        border: "1px solid #22c55e",
        borderRadius: "8px",
        padding: "16px",
      },
      duration: 3000,
    })

    // Clear the stored tickets and pass data back
    sessionStorage.removeItem('selectedTicketsForAssignment')
    
    // Pass data back to previous page and navigate back
    setTimeout(() => {
      sessionStorage.setItem('lastAssignment', JSON.stringify(assignmentData))
    }, 1000)
  }

  // Add a back button handler
  const handleBack = () => {
    // Keep the tickets in storage in case user wants to come back
    router.push('/ticket-management')
  }

  const clearFilters = () => {
    setSearchQuery("")
    setSelectedField("All Fields")
    setSelectedRank("All Ranks")
    setAvailableOnly(true)
  }

  // Helper functions for badge colors
  const getStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case "in progress":
        return "bg-[#2563eb] text-white"
      case "pending review":
        return "bg-[#f59e0b] text-white"
      case "open":
        return "bg-[#22c55e] text-white"
      case "overdue":
        return "bg-[#ef4444] text-white"
      default:
        return "bg-[#6b7280] text-white"
    }
  }

  const getTicketTypeColor = (type: string) => {
    switch (type.toLowerCase()) {
      case "ai paper":
        return "bg-[#2563eb] text-white"
      case "custom task":
        return "bg-[#22c55e] text-white"
      default:
        return "bg-[#6b7280] text-white"
    }
  }

  if (selectedTickets.length === 0) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-[#f9fafb]">
        <div className="text-center">
          <p className="text-[#6b7280]">Loading selected tickets...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-[#f9fafb]">
      {/* Toast Provider */}
      <Toaster position="top-right" richColors />
      
      <div className="flex bg-[#f3f4f6]">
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
                <a href="/notifications"><Bell className="w-5 h-5 text-white text-xs ml-20" /></a>
              </div>
            </div>
          </div>

          <nav className="flex-1 p-4">
            <div className="space-y-2">
              {[
              { href: "/admin-dashboard", icon: Home, label: "Dashboard"},
              { href: "/ticket-management", icon: FolderOpen, label: "Ticket Management", active: true },
              { href: "/reviewer-management", icon: Users, label: "Reviewer Management" },
              { href: "/task-templates", icon: Database, label: "Task Templates" },
              { href: "/analytics", icon: Activity, label: "Analytics" },
              { href: "/reports", icon: FileText, label: "Reports"},
              { href: "/settings-page", icon: Settings, label: "System Settings" },
              ].map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  className={`flex items-center px-3 py-2 rounded-lg ${
                    item.active
                      ? "text-[#2563eb] bg-[#374151]"
                      : "text-[#9ca3af] hover:bg-[#374151] hover:text-white"
                  } ${!isSidebarOpen && "justify-center"}`}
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

        {/* Content Area */}
        <div
          className={`flex-1 flex flex-col transition-all duration-300 ease-in-out ${
            isSidebarOpen ? "ml-64" : "ml-20"
          }`}
        >
          {/* Header */}
          <div className="bg-white border-b border-[#e5e7eb] px-6 py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <div className="flex items-center space-x-3">
                  <Button variant="ghost" size="sm" className="p-2" onClick={handleBack}>
                    <ArrowLeft className="h-4 w-4" />
                  </Button>
                  <div>
                    <h1 className="text-xl font-semibold text-[#1f2937]">
                      Assign {selectedTickets.length} Ticket{selectedTickets.length > 1 ? 's' : ''} to Researcher
                    </h1>
                    <p className="text-[#6b7280] text-sm">Manually assign selected tickets to a specific researcher</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <main className="p-6">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Left Column - Researcher Selection */}
              <div className="lg:col-span-2 space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg font-semibold text-[#1f2937]">Select Researcher</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {/* Enhanced Search and Filters */}
                    <div className="space-y-4">
                      <div className="relative">
                        <Search className="absolute left-3 top-3 h-4 w-4 text-[#6b7280]" />
                        <Input
                          placeholder="Search by name, email, or expertise..."
                          value={searchQuery}
                          onChange={(e) => setSearchQuery(e.target.value)}
                          className="pl-9"
                        />
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3 p-3 bg-gray-50 rounded-lg">
                        <div className="space-y-2">
                          <label className="text-sm font-medium text-[#374151] flex items-center gap-2">
                            <Filter className="w-4 h-4" />
                            Field
                          </label>
                          <Select value={selectedField} onValueChange={setSelectedField}>
                            <SelectTrigger className="w-full bg-white">
                              <SelectValue placeholder="All Fields" />
                            </SelectTrigger>
                            <SelectContent>
                              {fields.map(field => (
                                <SelectItem key={field} value={field}>{field}</SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </div>

                        <div className="space-y-2">
                          <label className="text-sm font-medium text-[#374151]">Rank</label>
                          <Select value={selectedRank} onValueChange={setSelectedRank}>
                            <SelectTrigger className="w-full bg-white">
                              <SelectValue placeholder="All Ranks" />
                            </SelectTrigger>
                            <SelectContent>
                              {ranks.map(rank => (
                                <SelectItem key={rank} value={rank}>{rank}</SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </div>

                        <div className="space-y-2">
                          <label className="text-sm font-medium text-[#374151]">Availability</label>
                          <div className="flex items-center gap-2 p-2 bg-white rounded-md border border-[#e5e7eb]">
                            <Checkbox
                              id="available-only"
                              checked={availableOnly}
                              onCheckedChange={(checked) => setAvailableOnly(checked as boolean)}
                              className="data-[state=checked]:bg-[#2563eb] data-[state=checked]:border-[#2563eb]"
                            />
                            <label htmlFor="available-only" className="text-sm text-[#374151] cursor-pointer">
                              Available Only
                            </label>
                          </div>
                        </div>

                        <div className="space-y-2">
                          <label className="text-sm font-medium text-[#374151] opacity-0">Actions</label>
                          <Button 
                            variant="outline" 
                            onClick={clearFilters}
                            className="w-full flex items-center gap-2 text-[#6b7280] hover:text-[#dc2e2e]"
                          >
                            <X className="w-4 h-4" />
                            Clear Filters
                          </Button>
                        </div>
                      </div>
                    </div>

                    <Separator />

                    {/* Researchers List */}
                    <div className="space-y-4">
                      {filteredResearchers.map((researcher) => (
                        <Card key={researcher.id} className={`border ${
                          researcher.status === "Available" ? "border-[#e5e7eb] hover:border-[#2563eb]" : "border-[#f3f4f6] opacity-70"
                        } transition-all duration-200 hover:shadow-md`}>
                          <CardContent className="p-4">
                            <div className="flex items-start justify-between">
                              <div className="flex items-start space-x-4">
                                <Avatar className="w-12 h-12">
                                  <AvatarFallback className="bg-[#2563eb] text-white">
                                    {researcher.avatar}
                                  </AvatarFallback>
                                </Avatar>
                                <div className="space-y-1">
                                  <div className="flex items-center gap-2">
                                    <h3 className="font-semibold text-[#1f2937]">{researcher.name}</h3>
                                    <Badge variant={researcher.status === "Available" ? "default" : "secondary"} 
                                      className={researcher.status === "Available" ? "bg-green-100 text-green-800 border-green-200" : "bg-gray-100 text-gray-800 border-gray-200"}>
                                      {researcher.status}
                                    </Badge>
                                  </div>
                                  <p className="text-sm text-[#6b7280]">{researcher.email}</p>
                                  <div className="flex items-center gap-4 text-xs text-[#6b7280]">
                                    <span className="flex items-center gap-1">
                                      <Star className="w-3 h-3 text-yellow-500" />
                                      {researcher.xp.toLocaleString()} XP
                                    </span>
                                    <span className="flex items-center gap-1">
                                      <Check className="w-3 h-3 text-green-500" />
                                      {researcher.completed} Completed
                                    </span>
                                    <span className="flex items-center gap-1">
                                      <FileText className="w-3 h-3 text-blue-500" />
                                      {researcher.activeTickets} Active
                                    </span>
                                  </div>
                                  <div className="flex items-center gap-2 mt-2">
                                    <Badge variant="outline" className={`bg-${
                                      researcher.rank === "Gold" ? "yellow" : 
                                      researcher.rank === "Silver" ? "gray" : "brown"
                                    }-50 text-${
                                      researcher.rank === "Gold" ? "yellow" : 
                                      researcher.rank === "Silver" ? "gray" : "brown"
                                    }-700 border-${
                                      researcher.rank === "Gold" ? "yellow" : 
                                      researcher.rank === "Silver" ? "gray" : "brown"
                                    }-200`}>
                                      {researcher.rank}
                                    </Badge>
                                    <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-200">
                                      {researcher.field}
                                    </Badge>
                                  </div>
                                </div>
                              </div>
                              <div className="text-right space-y-2">
                                <div className="space-y-1">
                                  <p className="text-sm text-[#6b7280]">SLA Compliance</p>
                                  <Progress value={researcher.slaCompliance} className="h-2 w-20" />
                                  <p className="text-xs text-[#6b7280]">{researcher.slaCompliance}%</p>
                                </div>
                                <Button 
                                  size="sm" 
                                  className="bg-[#2563eb] hover:bg-[#1d4ed8] text-white"
                                  disabled={researcher.status !== "Available"}
                                  onClick={() => handleAssignTicket(researcher.id, researcher.name)}
                                >
                                  Assign Ticket
                                </Button>
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      ))}
                      {filteredResearchers.length === 0 && (
                        <div className="text-center py-8 text-[#6b7280]">
                          <User className="w-12 h-12 mx-auto mb-4 text-gray-400" />
                          <p>No researchers found matching your criteria</p>
                          <Button 
                            variant="outline" 
                            className="mt-4"
                            onClick={clearFilters}
                          >
                            <X className="w-4 h-4 mr-2" />
                            Clear Filters
                          </Button>
                        </div>
                      )}
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Right Column - Ticket Details and Summary */}
              <div className="space-y-6">
                {/* Selected Tickets Details */}
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg font-semibold text-[#1f2937]">
                      Selected Tickets ({selectedTickets.length})
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-3 max-h-60 overflow-y-auto">
                      {selectedTickets.map((ticket) => (
                        <div key={ticket.id} className="p-3 bg-gray-50 rounded-lg border border-[#e5e7eb]">
                          <div className="flex items-start justify-between">
                            <div className="flex-1">
                              <h4 className="font-medium text-[#1f2937]">{ticket.title}</h4>
                              <p className="text-sm text-[#6b7280]">{ticket.subtitle}</p>
                              <div className="flex items-center gap-2 mt-2">
                                <Badge variant="secondary" className="text-xs">
                                  {ticket.id}
                                </Badge>
                                <Badge className={getTicketTypeColor(ticket.ticketType)}>
                                  {ticket.ticketType}
                                </Badge>
                                <Badge className={getStatusColor(ticket.status)}>
                                  {ticket.status}
                                </Badge>
                              </div>
                              <p className="text-xs text-[#6b7280] mt-1">
                                Deadline: {ticket.deadline} • {ticket.timeRemaining}
                              </p>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>

                    <Separator />

                    <div className="space-y-2">
                      <h4 className="font-medium text-[#374151]">Assignment Summary</h4>
                      <div className="grid grid-cols-2 gap-2 text-sm">
                        <span className="text-[#6b7280]">Total Tickets:</span>
                        <span className="font-medium">{selectedTickets.length}</span>
                        
                        <span className="text-[#6b7280]">AI Papers:</span>
                        <span className="font-medium">
                          {selectedTickets.filter(t => t.ticketType === "AI Paper").length}
                        </span>
                        
                        <span className="text-[#6b7280]">Custom Tasks:</span>
                        <span className="font-medium">
                          {selectedTickets.filter(t => t.ticketType === "Custom Task").length}
                        </span>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Assignment Summary */}
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg font-semibold text-[#1f2937]">Assignment Summary</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div className="bg-[#f9fafb] p-3 rounded-lg text-center border border-[#e5e7eb]">
                        <div className="text-2xl font-bold text-[#1f2937]">24</div>
                        <div className="text-[#6b7280]">Total Researchers</div>
                      </div>
                      <div className="bg-[#f0fdf4] p-3 rounded-lg text-center border border-green-200">
                        <div className="text-2xl font-bold text-[#1f2937]">18</div>
                        <div className="text-[#6b7280]">Available</div>
                      </div>
                      <div className="bg-[#fef3f2] p-3 rounded-lg text-center border border-red-200">
                        <div className="text-2xl font-bold text-[#1f2937]">6</div>
                        <div className="text-[#6b7280]">Paused</div>
                      </div>
                      <div className="bg-[#eff6ff] p-3 rounded-lg text-center border border-blue-200">
                        <div className="text-2xl font-bold text-[#1f2937]">8</div>
                        <div className="text-[#6b7280]">AI Research Experts</div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </main>
        </div>
      </div>
    </div>
  )
}
