"use client"

import { useState, useMemo } from "react"
import { Search, Filter, Clock, Star, User, Calendar, ChevronDown, FileText, Settings, BarChart3, Database, FolderOpen, HelpCircle, Home, Users, Menu, X, Activity } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Avatar, AvatarImage, AvatarFallback } from "@radix-ui/react-avatar"
import { Bell, Check } from "lucide-react"
import Link from "next/link"

const aiGeneratedTickets = [
  {
    id: "3042",
    title: "Quantum Computing Algorithms",
    description: "Review of recent advancements in quantum algorithms",
    field: "Computer Science",
    priority: "Medium",
    xp: 120,
    deadline: "Aug 24, 2025",
    estimatedTime: "2-3 hours",
    createdAt: "2025-08-15",
  },
  {
    id: "3041",
    title: "Neural Network Optimization",
    description: "Analysis of optimization techniques for deep learning",
    field: "Machine Learning",
    priority: "High",
    xp: 150,
    deadline: "Aug 20, 2025",
    estimatedTime: "3-4 hours",
    createdAt: "2025-08-10",
  },
  {
    id: "3040",
    title: "Reinforcement Learning in Robotics",
    description: "Survey of RL applications in robotic systems",
    field: "Artificial Intelligence",
    priority: "Low",
    xp: 100,
    deadline: "Aug 28, 2025",
    estimatedTime: "2-3 hours",
    createdAt: "2025-08-05",
  },
  {
    id: "3039",
    title: "AI Ethics in Autonomous Systems",
    description: "Study on ethical considerations for AI in autonomous vehicles",
    field: "Artificial Intelligence",
    priority: "Medium",
    xp: 130,
    deadline: "Aug 30, 2025",
    estimatedTime: "2-4 hours",
    createdAt: "2025-08-01",
  },
  {
    id: "3038",
    title: "Generative AI Models",
    description: "Evaluation of generative AI for content creation",
    field: "Machine Learning",
    priority: "High",
    xp: 160,
    deadline: "Aug 25, 2025",
    estimatedTime: "3-5 hours",
    createdAt: "2025-07-28",
  },
]

const customTasks = [
  {
    id: "C182",
    title: "Research Summary: Blockchain Applications",
    description: "Create a comprehensive summary of blockchain applications",
    field: "Computer Science",
    priority: "High",
    xp: 180,
    deadline: "Aug 19, 2025",
    estimatedTime: "4-5 hours",
    createdAt: "2025-08-12",
  },
  {
    id: "C181",
    title: "Data Analysis: ML Model Performance",
    description: "Analyze performance metrics for machine learning models",
    field: "Data Science",
    priority: "Medium",
    xp: 135,
    deadline: "Aug 22, 2025",
    estimatedTime: "3-4 hours",
    createdAt: "2025-08-08",
  },
  {
    id: "C180",
    title: "Literature Review: Edge Computing",
    description: "Compile recent research on edge computing technologies",
    field: "Computer Science",
    priority: "Low",
    xp: 110,
    deadline: "Aug 24, 2025",
    estimatedTime: "3-4 hours",
    createdAt: "2025-08-03",
  },
  {
    id: "C179",
    title: "IoT Security Analysis",
    description: "Review security protocols for IoT devices",
    field: "Computer Science",
    priority: "High",
    xp: 170,
    deadline: "Aug 27, 2025",
    estimatedTime: "4-6 hours",
    createdAt: "2025-07-30",
  },
  {
    id: "C178",
    title: "Predictive Analytics for Healthcare",
    description: "Develop predictive models for patient outcomes",
    field: "Data Science",
    priority: "Medium",
    xp: 140,
    deadline: "Aug 29, 2025",
    estimatedTime: "3-5 hours",
    createdAt: "2025-07-25",
  },
]

const getPriorityColor = (priority: string) => {
  switch (priority.toLowerCase()) {
    case "high":
      return "bg-[#ef4444] text-white"
    case "medium":
      return "bg-[#f59e0b] text-white"
    case "low":
      return "bg-[#22c55e] text-white"
    default:
      return "bg-[#6b7280] text-white"
  }
}

export default function TicketBoard() {
  const [searchQuery, setSearchQuery] = useState("")
  const [activeTab, setActiveTab] = useState("all")
  const [isSidebarOpen, setIsSidebarOpen] = useState(true)
  const [showAllAiTickets, setShowAllAiTickets] = useState(false)
  const [showAllCustomTasks, setShowAllCustomTasks] = useState(false)
  
  // Filter states
  const [typeFilter, setTypeFilter] = useState("all-types")
  const [fieldFilter, setFieldFilter] = useState("all-fields")
  const [priorityFilter, setPriorityFilter] = useState("all-priorities")
  const [deadlineFilter, setDeadlineFilter] = useState("all-deadlines")
  const [sortBy, setSortBy] = useState("newest")

  // Combine all tickets for filtering
  const allTickets = useMemo(() => {
    const aiTickets = aiGeneratedTickets.map(ticket => ({ ...ticket, type: "AI Paper" }));
    const customTickets = customTasks.map(task => ({ ...task, type: "Custom Task" }));
    return [...aiTickets, ...customTickets];
  }, []);

  // Filter tickets based on all criteria
  const filteredTickets = useMemo(() => {
    return allTickets.filter(ticket => {
      // Search filter
      const matchesSearch = searchQuery === "" || 
        ticket.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        ticket.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        ticket.field.toLowerCase().includes(searchQuery.toLowerCase());
      
      // Type filter
      const matchesType = typeFilter === "all-types" || 
        (typeFilter === "ai-papers" && ticket.type === "AI Paper") ||
        (typeFilter === "custom-tasks" && ticket.type === "Custom Task");
      
      // Field filter
      const matchesField = fieldFilter === "all-fields" || 
        ticket.field.toLowerCase() === fieldFilter.toLowerCase().replace("-", " ");
      
      // Priority filter
      const matchesPriority = priorityFilter === "all-priorities" || 
        ticket.priority.toLowerCase() === priorityFilter.toLowerCase();
      
      // Deadline filter (simplified implementation)
      const today = new Date("2025-08-24");
      const ticketDeadline = new Date(ticket.deadline);
      const daysUntilDeadline = Math.floor((ticketDeadline.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
      
      const matchesDeadline = deadlineFilter === "all-deadlines" || 
        (deadlineFilter === "today" && daysUntilDeadline === 0) ||
        (deadlineFilter === "this-week" && daysUntilDeadline >= 0 && daysUntilDeadline <= 7) ||
        (deadlineFilter === "this-month" && daysUntilDeadline >= 0 && daysUntilDeadline <= 30);
      
      // Tab filter
      const matchesTab = activeTab === "all" || 
        (activeTab === "ai-generated" && ticket.type === "AI Paper") ||
        (activeTab === "custom-tasks" && ticket.type === "Custom Task");
      
      return matchesSearch && matchesType && matchesField && matchesPriority && matchesDeadline && matchesTab;
    });
  }, [allTickets, searchQuery, typeFilter, fieldFilter, priorityFilter, deadlineFilter, activeTab]);

  // Sort tickets
  const sortedTickets = useMemo(() => {
    const sorted = [...filteredTickets];
    
    switch (sortBy) {
      case "newest":
        return sorted.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
      case "oldest":
        return sorted.sort((a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime());
      case "priority":
        const priorityOrder = { High: 3, Medium: 2, Low: 1 };
        return sorted.sort((a, b) => {
          const getPriorityKey = (priority: string) =>
            priority.charAt(0).toUpperCase() + priority.slice(1).toLowerCase();
          return priorityOrder[getPriorityKey(b.priority) as keyof typeof priorityOrder] - priorityOrder[getPriorityKey(a.priority) as keyof typeof priorityOrder];
        });
      case "xp":
        return sorted.sort((a, b) => b.xp - a.xp);
      default:
        return sorted;
    }
  }, [filteredTickets, sortBy]);

  // Separate tickets back into AI and Custom categories
  const filteredAiTickets = sortedTickets.filter(ticket => ticket.type === "AI Paper");
  const filteredCustomTasks = sortedTickets.filter(ticket => ticket.type === "Custom Task");

  // Clear all filters
  const clearAllFilters = () => {
    setSearchQuery("");
    setTypeFilter("all-types");
    setFieldFilter("all-fields");
    setPriorityFilter("all-priorities");
    setDeadlineFilter("all-deadlines");
  };

  return (
    <div className="min-h-screen bg-[#f9fafb]">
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
              { href: "/ticket-board", icon: FileText, label: "Overview" , active: true },
              { href: "/researcher-analytics", icon: Activity, label: "Analytics" },
              { href: "/knowledge-base", icon: Database, label: "Knowledge Base" },
              { href: "/calendar", icon: Calendar, label: "Calendar" },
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
                <h1 className="text-3xl font-semibold text-[#1f2937] mb-2">Overview: Ticket Board</h1>
                <p className="text-[#6b7280]">Browse and claim available tickets for review.</p>
              </div>
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2">
                  <Avatar className="w-8 h-8">
                    <AvatarFallback>OM</AvatarFallback>
                  </Avatar>
                  <span className="text-sm font-medium"><a href="/researcher-profile">Oussema Mahmoudi</a></span>
                </div>
              </div>
            </div>

              {/* Filters */}
              <div className="flex items-center gap-4 m-4 mb-1">
                <Select value={typeFilter} onValueChange={setTypeFilter}>
                  <SelectTrigger className="w-48">
                    <SelectValue placeholder="All Ticket Types" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all-types">All Ticket Types</SelectItem>
                    <SelectItem value="ai-papers">AI Papers</SelectItem>
                    <SelectItem value="custom-tasks">Custom Tasks</SelectItem>
                  </SelectContent>
                </Select>

                <Select value={fieldFilter} onValueChange={setFieldFilter}>
                  <SelectTrigger className="w-48">
                    <SelectValue placeholder="All Fields" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all-fields">All Fields</SelectItem>
                    <SelectItem value="computer-science">Computer Science</SelectItem>
                    <SelectItem value="machine-learning">Machine Learning</SelectItem>
                    <SelectItem value="artificial-intelligence">Artificial Intelligence</SelectItem>
                    <SelectItem value="data-science">Data Science</SelectItem>
                  </SelectContent>
                </Select>

                <Select value={priorityFilter} onValueChange={setPriorityFilter}>
                  <SelectTrigger className="w-48">
                    <SelectValue placeholder="All Priorities" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all-priorities">All Priorities</SelectItem>
                    <SelectItem value="high">High</SelectItem>
                    <SelectItem value="medium">Medium</SelectItem>
                    <SelectItem value="low">Low</SelectItem>
                  </SelectContent>
                </Select>

                <Select value={deadlineFilter} onValueChange={setDeadlineFilter}>
                  <SelectTrigger className="w-48">
                    <SelectValue placeholder="All Deadlines" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all-deadlines">All Deadlines</SelectItem>
                    <SelectItem value="today">Today</SelectItem>
                    <SelectItem value="this-week">This Week</SelectItem>
                    <SelectItem value="this-month">This Month</SelectItem>
                  </SelectContent>
                </Select>

                <div className="flex-1">
                  <Input
                    placeholder="Search tickets..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="max-w-md"
                  />
                </div>


                <Button 
                  variant="outline" 
                  className="flex items-center gap-2 bg-[#2563eb] text-white hover:bg-[#1d4ed8] hover:text-white"
                  onClick={clearAllFilters}
                >
                  <X className="w-4 h-4" />
                  Clear Filters
                </Button>
              </div>
          </header>
          
          <div className="flex-1 p-6 overflow-y-auto">
            <div className="max-w-7xl mx-auto">
              {/* AI Generated Papers Section */}
              {filteredAiTickets.length > 0 && (
                <div className="mb-8">
                  <div className="flex items-center justify-between mb-4">
                    <h2 className="text-xl font-semibold text-[#1f2937]">AI Generated Papers</h2>
                    <div className="flex items-center gap-4">
                      <div className="flex items-center gap-2">
                        <span className="text-sm text-[#6b7280]">Sort by:</span>
                        <Select value={sortBy} onValueChange={setSortBy}>
                          <SelectTrigger className="w-32">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="newest">Newest First</SelectItem>
                            <SelectItem value="oldest">Oldest First</SelectItem>
                            <SelectItem value="priority">Priority</SelectItem>
                            <SelectItem value="xp">XP Points</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-4">
                    {filteredAiTickets.slice(0, showAllAiTickets ? filteredAiTickets.length : 3).map((ticket) => (
                      <Card key={ticket.id} className="border border-[#e5e7eb] hover:shadow-md transition-shadow">
                        <CardHeader className="pb-3">
                          <div className="flex items-start justify-between mb-2">
                            <div className="flex items-center gap-2">
                              <Badge variant="outline" className="text-xs">
                                AI Paper
                              </Badge>
                              <span className="text-xs text-[#6b7280]">ID: #{ticket.id}</span>
                            </div>
                            <Badge className={getPriorityColor(ticket.priority)}>{ticket.priority} Priority</Badge>
                          </div>
                          <CardTitle className="text-lg font-semibold text-[#1f2937] mb-1">{ticket.title}</CardTitle>
                          <p className="text-sm text-[#6b7280] line-clamp-2">{ticket.description}</p>
                        </CardHeader>
                        <CardContent className="pt-0">
                          <div className="space-y-3">
                            <div className="flex items-center gap-4 text-sm">
                              <div className="flex items-center gap-1">
                                <div className="w-3 h-3 bg-[#6b7280] rounded-full"></div>
                                <span className="text-[#6b7280]">{ticket.field}</span>
                              </div>
                              <div className="flex items-center gap-1">
                                <Star className="w-3 h-3 text-[#f59e0b]" />
                                <span className="font-medium text-[#1f2937]">{ticket.xp} XP</span>
                              </div>
                            </div>

                            <div className="flex items-center gap-4 text-sm text-[#6b7280]">
                              <div className="flex items-center gap-1">
                                <Calendar className="w-3 h-3" />
                                <span>Deadline: {ticket.deadline}</span>
                              </div>
                            </div>

                            <div className="flex items-center gap-1 text-sm text-[#6b7280]">
                              <Clock className="w-3 h-3" />
                              <span>Est. time: {ticket.estimatedTime}</span>
                            </div>

                            <Link href={`/tickets/${ticket.id}`}>
                              <Button className="w-full bg-[#2563eb] hover:bg-[#1d4ed8] text-white">
                                View & Claim
                              </Button>
                            </Link>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>

                  {filteredAiTickets.length > 3 && (
                    <div className="text-center">
                      <Button
                        variant="link"
                        className="text-[#2563eb]"
                        onClick={() => setShowAllAiTickets(!showAllAiTickets)}
                      >
                        {showAllAiTickets ? "Show Less" : "View All AI Papers"} →
                      </Button>
                    </div>
                  )}
                </div>
              )}

              {/* Custom Tasks Section */}
              {filteredCustomTasks.length > 0 && (
                <div className="mb-8">
                  <div className="flex items-center justify-between mb-4">
                    <h2 className="text-xl font-semibold text-[#1f2937]">Custom Tasks</h2>
                    <div className="flex items-center gap-4">
                      <div className="flex items-center gap-2">
                        <span className="text-sm text-[#6b7280]">Sort by:</span>
                        <Select value={sortBy} onValueChange={setSortBy}>
                          <SelectTrigger className="w-32">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="newest">Newest First</SelectItem>
                            <SelectItem value="oldest">Oldest First</SelectItem>
                            <SelectItem value="priority">Priority</SelectItem>
                            <SelectItem value="xp">XP Points</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-4">
                    {filteredCustomTasks.slice(0, showAllCustomTasks ? filteredCustomTasks.length : 3).map((task) => (
                      <Card key={task.id} className="border border-[#e5e7eb] hover:shadow-md transition-shadow">
                        <CardHeader className="pb-3">
                          <div className="flex items-start justify-between mb-2">
                            <div className="flex items-center gap-2">
                              <Badge variant="outline" className="text-xs">
                                Custom Task
                              </Badge>
                              <span className="text-xs text-[#6b7280]">ID: #{task.id}</span>
                            </div>
                            <Badge className={getPriorityColor(task.priority)}>{task.priority} Priority</Badge>
                          </div>
                          <CardTitle className="text-lg font-semibold text-[#1f2937] mb-1">{task.title}</CardTitle>
                          <p className="text-sm text-[#6b7280] line-clamp-2">{task.description}</p>
                        </CardHeader>
                        <CardContent className="pt-0">
                          <div className="space-y-3">
                            <div className="flex items-center gap-4 text-sm">
                              <div className="flex items-center gap-1">
                                <div className="w-3 h-3 bg-[#6b7280] rounded-full"></div>
                                <span className="text-[#6b7280]">{task.field}</span>
                              </div>
                              <div className="flex items-center gap-1">
                                <Star className="w-3 h-3 text-[#f59e0b]" />
                                <span className="font-medium text-[#1f2937]">{task.xp} XP</span>
                              </div>
                            </div>

                            <div className="flex items-center gap-4 text-sm text-[#6b7280]">
                              <div className="flex items-center gap-1">
                                <Calendar className="w-3 h-3" />
                                <span>Deadline: {task.deadline}</span>
                              </div>
                            </div>

                            <div className="flex items-center gap-1 text-sm text-[#6b7280]">
                              <Clock className="w-3 h-3" />
                              <span>Est. time: {task.estimatedTime}</span>
                            </div>

                            <Link href={`/tickets/${task.id}`}>
                              <Button className="w-full bg-[#22c55e] hover:bg-[#16a34a] text-white">
                                View & Claim
                              </Button>
                            </Link>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>

                  {filteredCustomTasks.length > 3 && (
                    <div className="text-center">
                      <Button
                        variant="link"
                        className="text-[#2563eb]"
                        onClick={() => setShowAllCustomTasks(!showAllCustomTasks)}
                      >
                        {showAllCustomTasks ? "Show Less" : "View All Custom Tasks"} →
                      </Button>
                    </div>
                  )}
                </div>
              )}

              {/* Empty state */}
              {filteredTickets.length === 0 && (
                <div className="text-center py-12 bg-white rounded-lg border border-dashed border-[#e5e7eb]">
                  <div className="w-16 h-16 mx-auto mb-4 bg-[#f3f4f6] rounded-full flex items-center justify-center">
                    <Search className="w-8 h-8 text-[#6b7280]" />
                  </div>
                  <h3 className="text-lg font-medium text-[#1f2937] mb-2">No tickets found</h3>
                  <p className="text-[#6b7280]">Try adjusting your search criteria or filters</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Status Bar */}
      <div
        className={`fixed bottom-0 left-0 bg-white border-t border-gray-200 px-6 py-3 flex items-center justify-between transition-all duration-300 ease-in-out ${
          isSidebarOpen ? "ml-64 w-[calc(100%-16rem)]" : "ml-20 w-[calc(100%-5rem)]"
        }`}
      >
        <div className="flex items-center justify-between max-w-7xl mx-auto w-full">
          {/* Left Section */}
          <div className="flex items-center gap-8">
            <div className="flex items-center gap-2">
              <Star className="w-4 h-4 text-[#f59e0b]" />
              <span className="text-sm font-medium text-[#1f2937]">XP Points</span>
              <span className="text-sm font-bold text-[#1f2937]">2,450</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-[#6b7280] rounded-full flex items-center justify-center">
                <div className="w-2 h-2 bg-white rounded-full"></div>
              </div>
              <span className="text-sm font-medium text-[#1f2937]">Current Rank</span>
              <span className="text-sm font-bold text-[#1f2937]">Silver</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-[#22c55e] rounded-full flex items-center justify-center">
                <div className="w-1.5 h-1.5 bg-white rounded-full"></div>
              </div>
              <span className="text-sm font-medium text-[#1f2937]">Completed Tickets</span>
              <span className="text-sm font-bold text-[#1f2937]">78</span>
            </div>
          </div>

          {/* Right Section */}
          <div className="flex items-center gap-3 ml-auto">
            <Button variant="ghost" size="sm" className="text-[#6b7280]">
              Help
            </Button>
            <a href="/researcher-dashboard"><Button className="bg-[#2563eb] hover:bg-[#1d4ed8] text-white">
              Back to Dashboard
            </Button></a>
          </div>
        </div>
      </div>
    </div>
  )
}