"use client"

import { useState, useMemo } from "react"
import {
  ChevronLeft,
  ChevronRight,
  Search,
  Settings,
  HelpCircle,
  BarChart3,
  Calendar,
  FileText,
  Users,
  Database,
  FolderOpen,
  Home,
  Menu,
  X,
  Filter,
  Activity,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Switch } from "@/components/ui/switch"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Input } from "@/components/ui/input"
import { Bell, Check } from "lucide-react"


type CalendarTicket = { 
  priority: string; 
  title: string;
  type: string;
  id: string;
  dueTime?: string;
}
type CalendarData = { [key: string]: CalendarTicket[] }

const calendarData: CalendarData = {
  "2025-01-03": [{ priority: "medium", title: "AI Paper Review #247", type: "AI Paper", id: "#247" }],
  "2025-01-07": [{ priority: "high", title: "Custom Task: Data Analysis", type: "Custom Task", id: "#248" }],
  "2025-01-10": [{ priority: "low", title: "Literature Review #156", type: "AI Paper", id: "#156" }],
  "2025-01-15": [
    { priority: "high", title: "AI Paper Review #247", type: "AI Paper", id: "#247" },
    { priority: "medium", title: "Custom Task: Data Analysis", type: "Custom Task", id: "#248" },
  ],
  "2025-01-20": [{ priority: "low", title: "Literature Review #156", type: "AI Paper", id: "#156" }],
  "2025-01-22": [{ priority: "critical", title: "Urgent Security Review", type: "Custom Task", id: "#301", dueTime: "2:00 PM" }],
  "2025-01-25": [
    { priority: "high", title: "Machine Learning Analysis", type: "AI Paper", id: "#302" },
    { priority: "medium", title: "Data Visualization Task", type: "Custom Task", id: "#303" },
  ],
  "2025-01-28": [{ priority: "low", title: "Documentation Review", type: "Custom Task", id: "#304" }],
}

const upcomingDeadlines = [
  {
    id: "#247",
    title: "AI Paper Review #247",
    priority: "High",
    dueDate: "Jan 17, 2025 - 2:00 PM",
    timeRemaining: "23h remaining",
    status: "upcoming",
    type: "AI Paper",
  },
  {
    id: "#248",
    title: "Custom Task: Data Analysis",
    priority: "Med",
    dueDate: "Jan 20, 2025 - 5:00 PM",
    timeRemaining: "4d 5h remaining",
    status: "upcoming",
    type: "Custom Task",
  },
  {
    id: "#156",
    title: "Literature Review #156",
    priority: "Low",
    dueDate: "Jan 22, 2025 - 12:00 PM",
    timeRemaining: "6d 2h remaining",
    status: "upcoming",
    type: "AI Paper",
  },
  {
    id: "#301",
    title: "Urgent Security Review",
    priority: "Critical",
    dueDate: "Jan 22, 2025 - 2:00 PM",
    timeRemaining: "6d 2h remaining",
    status: "upcoming",
    type: "Custom Task",
  },
]

const overdueTickets = [
  {
    id: "#198",
    title: "Peer Review #198",
    priority: "Critical",
    dueDate: "Jan 14, 2025 - 3:00 PM",
    overdueDays: "2 days overdue",
    status: "overdue",
    type: "AI Paper",
  },
  {
    id: "#205",
    title: "Data Analysis Report",
    priority: "High",
    dueDate: "Jan 15, 2025 - 1:00 PM",
    overdueDays: "1 day overdue",
    status: "overdue",
    type: "Custom Task",
  },
]

export default function CalendarPage() {
  const [currentDate, setCurrentDate] = useState(new Date(2025, 0, 16)) // January 16, 2025
  const [viewMode, setViewMode] = useState("Month")
  const [availabilityEnabled, setAvailabilityEnabled] = useState(true)
  const [isSidebarOpen, setIsSidebarOpen] = useState(true)
  const [priorityFilter, setPriorityFilter] = useState("all-priorities")
  const [typeFilter, setTypeFilter] = useState("all-types")
  const [searchQuery, setSearchQuery] = useState("")

  const monthNames = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ]

  const daysOfWeek = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"]

  // Filter tickets based on criteria
  const filteredCalendarData = useMemo(() => {
    const filteredData: CalendarData = {};
    
    Object.entries(calendarData).forEach(([date, tickets]) => {
      const filteredTickets = tickets.filter(ticket => {
        // Priority filter
        const matchesPriority = priorityFilter === "all-priorities" || 
          ticket.priority.toLowerCase() === priorityFilter.toLowerCase();
        
        // Type filter
        const matchesType = typeFilter === "all-types" || 
          ticket.type.toLowerCase().replace(" ", "-") === typeFilter.toLowerCase();
        
        // Search filter
        const matchesSearch = searchQuery === "" || 
          ticket.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          ticket.id.toLowerCase().includes(searchQuery.toLowerCase());
        
        return matchesPriority && matchesType && matchesSearch;
      });
      
      if (filteredTickets.length > 0) {
        filteredData[date] = filteredTickets;
      }
    });
    
    return filteredData;
  }, [priorityFilter, typeFilter, searchQuery]);

  // Filter upcoming deadlines
  const filteredUpcomingDeadlines = useMemo(() => {
    return upcomingDeadlines.filter(deadline => {
      const matchesPriority = priorityFilter === "all-priorities" || 
        deadline.priority.toLowerCase() === priorityFilter.toLowerCase();
      
      const matchesType = typeFilter === "all-types" || 
        deadline.type.toLowerCase().replace(" ", "-") === typeFilter.toLowerCase();
      
      const matchesSearch = searchQuery === "" || 
        deadline.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        deadline.id.toLowerCase().includes(searchQuery.toLowerCase());
      
      return matchesPriority && matchesType && matchesSearch;
    });
  }, [priorityFilter, typeFilter, searchQuery]);

  // Filter overdue tickets
  const filteredOverdueTickets = useMemo(() => {
    return overdueTickets.filter(ticket => {
      const matchesPriority = priorityFilter === "all-priorities" || 
        ticket.priority.toLowerCase() === priorityFilter.toLowerCase();
      
      const matchesType = typeFilter === "all-types" || 
        ticket.type.toLowerCase().replace(" ", "-") === typeFilter.toLowerCase();
      
      const matchesSearch = searchQuery === "" || 
        ticket.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        ticket.id.toLowerCase().includes(searchQuery.toLowerCase());
      
      return matchesPriority && matchesType && matchesSearch;
    });
  }, [priorityFilter, typeFilter, searchQuery]);

  // Clear all filters
  const clearAllFilters = () => {
    setPriorityFilter("all-priorities");
    setTypeFilter("all-types");
    setSearchQuery("");
  };

  const getDaysInMonth = (date: Date) => {
    const year = date.getFullYear()
    const month = date.getMonth()
    const firstDay = new Date(year, month, 1)
    const lastDay = new Date(year, month + 1, 0)
    const daysInMonth = lastDay.getDate()
    const startingDayOfWeek = firstDay.getDay()

    const days = []

    // Previous month's trailing days
    const prevMonth = new Date(year, month - 1, 0)
    for (let i = startingDayOfWeek - 1; i >= 0; i--) {
      days.push({
        date: prevMonth.getDate() - i,
        isCurrentMonth: false,
        fullDate: new Date(year, month - 1, prevMonth.getDate() - i),
      })
    }

    // Current month's days
    for (let day = 1; day <= daysInMonth; day++) {
      days.push({
        date: day,
        isCurrentMonth: true,
        fullDate: new Date(year, month, day),
      })
    }

    // Next month's leading days
    const remainingDays = 42 - days.length // 6 rows × 7 days
    for (let day = 1; day <= remainingDays; day++) {
      days.push({
        date: day,
        isCurrentMonth: false,
        fullDate: new Date(year, month + 1, day),
      })
    }

    return days
  }

  const getDateKey = (date: Date) => {
    return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`
  }

  const getTicketsForDate = (date: Date) => {
    const dateKey = getDateKey(date)
    return filteredCalendarData[dateKey] || []
  }

  const getPriorityColor = (priority: string) => {
    switch (priority.toLowerCase()) {
      case "high":
      case "critical":
        return "bg-[#ef4444]"
      case "medium":
      case "med":
        return "bg-[#f59e0b]"
      case "low":
        return "bg-[#22c55e]"
      default:
        return "bg-[#6b7280]"
    }
  }

  const getPriorityBadgeColor = (priority: string) => {
    switch (priority.toLowerCase()) {
      case "high":
      case "critical":
        return "bg-[#ef4444] text-white"
      case "medium":
      case "med":
        return "bg-[#f59e0b] text-white"
      case "low":
        return "bg-[#22c55e] text-white"
      default:
        return "bg-[#6b7280] text-white"
    }
  }

  const navigateMonth = (direction: "prev" | "next") => {
    setCurrentDate((prev) => {
      const newDate = new Date(prev)
      if (direction === "prev") {
        newDate.setMonth(prev.getMonth() - 1)
      } else {
        newDate.setMonth(prev.getMonth() + 1)
      }
      return newDate
    })
  }

  const isToday = (date: Date) => {
    const today = new Date(2025, 0, 16) // January 16, 2025 (simulated "today")
    return date.toDateString() === today.toDateString()
  }

  const days = getDaysInMonth(currentDate)

  return (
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
              { href: "/researcher-dashboard", icon: Home, label: "Dashboard"},
              { href: "/ticket-board", icon: FileText, label: "Overview" },
              { href: "/researcher-analytics", icon: Activity, label: "Analytics" },
              { href: "/knowledge-base", icon: Database, label: "Knowledge Base"},
              { href: "/calendar", icon: Calendar, label: "Calendar", active: true },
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
              <h1 className="text-2xl font-semibold text-[#1f2937] mb-2">My Calendar</h1>
              <p className="text-[#6b7280]">Track deadlines and manage your schedule</p>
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

        <div className="flex flex-1">
          {/* Calendar Content */}
          <div className="flex-1 p-6">
            {/* Calendar Controls */}
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2">
                  <Button variant="ghost" size="sm" onClick={() => navigateMonth("prev")} className="h-8 w-8 p-0">
                    <ChevronLeft className="w-4 h-4" />
                  </Button>
                  <h2 className="text-xl font-semibold text-[#1f2937] min-w-[140px]">
                    {monthNames[currentDate.getMonth()]} {currentDate.getFullYear()}
                  </h2>
                  <Button variant="ghost" size="sm" onClick={() => navigateMonth("next")} className="h-8 w-8 p-0">
                    <ChevronRight className="w-4 h-4" />
                  </Button>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <Select value={priorityFilter} onValueChange={setPriorityFilter}>
                  <SelectTrigger className="w-32">
                    <SelectValue placeholder="All Priorities" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all-priorities">All Priorities</SelectItem>
                    <SelectItem value="critical">Critical</SelectItem>
                    <SelectItem value="high">High</SelectItem>
                    <SelectItem value="medium">Medium</SelectItem>
                    <SelectItem value="low">Low</SelectItem>
                  </SelectContent>
                </Select>

                <Select value={typeFilter} onValueChange={setTypeFilter}>
                  <SelectTrigger className="w-32">
                    <SelectValue placeholder="All Types" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all-types">All Types</SelectItem>
                    <SelectItem value="ai-paper">AI Papers</SelectItem>
                    <SelectItem value="custom-task">Custom Tasks</SelectItem>
                  </SelectContent>
                </Select>
                <Button 
                variant="outline" 
                className="flex items-center gap-2 bg-[#2563eb] text-white hover:bg-[#1d4ed8]"
                onClick={clearAllFilters}
              >
                <X className="w-4 h-4" />
                Clear Filters
              </Button>

                <Tabs value={viewMode} onValueChange={setViewMode}>
                  <TabsList>
                    <TabsTrigger
                      value="Month"
                      className=" data-[state=active]:border-[#2563eb] "
                    >
                      Month
                    </TabsTrigger>
                    <TabsTrigger value="Week" className=" data-[state=active]:border-[#2563eb] ">Week</TabsTrigger>
                    <TabsTrigger value="Day" className=" data-[state=active]:border-[#2563eb] ">Day</TabsTrigger>
                  </TabsList>
                </Tabs>
              </div>
            </div>

            {/* Results counter */}
            {(priorityFilter !== "all-priorities" || typeFilter !== "all-types" || searchQuery !== "") && (
              <div className="text-sm text-[#6b7280] mb-4">
                Showing {Object.values(filteredCalendarData).flat().length} tickets matching your filters
              </div>
            )}

            {/* Calendar Grid */}
            <Card className="mb-6">
              <CardContent className="p-6">
                {/* Days of Week Header */}
                <div className="grid grid-cols-7 gap-1 mb-4">
                  {daysOfWeek.map((day) => (
                    <div key={day} className="text-center text-sm font-medium text-[#6b7280] py-2">
                      {day}
                    </div>
                  ))}
                </div>

                {/* Calendar Days */}
                <div className="grid grid-cols-7 gap-1">
                  {days.map((day, index) => {
                    const tickets = getTicketsForDate(day.fullDate)
                    const isCurrentDay = isToday(day.fullDate)

                    return (
                      <div
                        key={index}
                        className={`
                          min-h-[80px] p-2 border border-[#e5e7eb] rounded-lg relative
                          ${day.isCurrentMonth ? "bg-white" : "bg-[#f9fafb] text-[#9ca3af]"}
                          ${isCurrentDay ? "ring-2 ring-[#2563eb] bg-[#eff6ff]" : ""}
                          hover:bg-[#f9fafb] transition-colors cursor-pointer
                        `}
                      >
                        <div className="flex items-center justify-between mb-1">
                          <span className={`text-sm font-medium ${isCurrentDay ? "text-[#2563eb]" : ""}`}>
                            {day.date}
                          </span>
                          {isCurrentDay && <span className="text-xs text-[#2563eb] font-medium">Today</span>}
                        </div>

                        {/* Ticket indicators */}
                        <div className="space-y-1">
                          {tickets.slice(0, 3).map((ticket, ticketIndex) => (
                            <div
                              key={ticketIndex}
                              className={`w-2 h-2 rounded-full ${getPriorityColor(ticket.priority)}`}
                              title={`${ticket.title} (${ticket.priority} priority)`}
                            />
                          ))}
                          {tickets.length > 3 && (
                            <div className="text-xs text-[#6b7280]">+{tickets.length - 3} more</div>
                          )}
                        </div>
                      </div>
                    )
                  })}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Right Sidebar */}
          <div className="w-80 bg-white border-l border-[#e5e7eb] p-6 space-y-6">
            {/* Availability Toggle */}
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-lg">Availability</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-[#6b7280]">Toggle to pause new ticket assignments</span>
                  <Switch checked={availabilityEnabled} onCheckedChange={setAvailabilityEnabled} />
                </div>
              </CardContent>
            </Card>

            {/* Upcoming Deadlines */}
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-lg">Upcoming Deadlines</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {filteredUpcomingDeadlines.length > 0 ? (
                  filteredUpcomingDeadlines.map((deadline) => (
                    <div key={deadline.id} className="p-3 border border-[#e5e7eb] rounded-lg">
                      <div className="flex items-start justify-between mb-2">
                        <h4 className="font-medium text-[#1f2937] text-sm">{deadline.title}</h4>
                        <Badge className={getPriorityBadgeColor(deadline.priority)}>
                          {deadline.priority}
                        </Badge>
                      </div>
                      <p className="text-xs text-[#6b7280] mb-1">Due: {deadline.dueDate}</p>
                      <p className="text-xs text-[#f59e0b]">{deadline.timeRemaining}</p>
                    </div>
                  ))
                ) : (
                  <div className="text-center py-4 text-sm text-[#6b7280]">
                    No upcoming deadlines match your filters
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Overdue */}
            <Card>
              <CardHeader className="pb-3">
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 bg-[#ef4444] rounded-full flex items-center justify-center">
                    <span className="text-white text-xs">!</span>
                  </div>
                  <CardTitle className="text-lg text-[#ef4444]">Overdue</CardTitle>
                </div>
              </CardHeader>
              <CardContent className="space-y-3">
                {filteredOverdueTickets.length > 0 ? (
                  filteredOverdueTickets.map((ticket) => (
                    <div key={ticket.id} className="p-3 border border-[#ef4444] bg-[#fef2f2] rounded-lg">
                      <div className="flex items-start justify-between mb-2">
                        <h4 className="font-medium text-[#1f2937] text-sm">{ticket.title}</h4>
                        <Badge className="bg-[#ef4444] text-white">
                          {ticket.priority}
                        </Badge>
                      </div>
                      <p className="text-xs text-[#6b7280] mb-1">Was due: {ticket.dueDate}</p>
                      <p className="text-xs text-[#ef4444] font-medium">{ticket.overdueDays}</p>
                    </div>
                  ))
                ) : (
                  <div className="text-center py-4 text-sm text-[#6b7280]">
                    No overdue tickets match your filters
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Legend */}
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-lg">Legend</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 bg-[#22c55e] rounded-full"></div>
                  <span className="text-sm text-[#6b7280]">Low Priority</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 bg-[#f59e0b] rounded-full"></div>
                  <span className="text-sm text-[#6b7280]">Medium Priority</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 bg-[#ef4444] rounded-full"></div>
                  <span className="text-sm text-[#6b7280]">High/Critical Priority</span>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}