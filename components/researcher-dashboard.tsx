"use client"

import {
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
  Eye,
  Upload,
  Pause,
  MoreHorizontal,
  Menu,
  ChevronDown,
  X,
  Activity,
} from "lucide-react"
import { useState, useMemo, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Input } from "@/components/ui/input"
import { Bell, Check } from "lucide-react"

export function ResearcherDashboard() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true)
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false)
  const [activePeriod, setActivePeriod] = useState("This Month")
  const [showAllTickets, setShowAllTickets] = useState(false)
  const [searchQuery, setSearchQuery] = useState("")
  const [typeFilter, setTypeFilter] = useState("all-types")
  const [priorityFilter, setPriorityFilter] = useState("all-priorities")
  const [statusFilter, setStatusFilter] = useState("all-statuses")
  const [isMobile, setIsMobile] = useState(false)

  // Check screen size on mount and resize
  useEffect(() => {
    const checkIfMobile = () => {
      setIsMobile(window.innerWidth < 768)
      if (window.innerWidth < 768) {
        setIsSidebarOpen(false)
      } else {
        setIsSidebarOpen(true)
      }
    }
    
    checkIfMobile()
    window.addEventListener('resize', checkIfMobile)
    
    return () => {
      window.removeEventListener('resize', checkIfMobile)
    }
  }, [])

  // Toggle sidebar with different behavior for mobile vs desktop
  const toggleSidebar = () => {
    if (isMobile) {
      setIsMobileSidebarOpen(!isMobileSidebarOpen)
    } else {
      setIsSidebarOpen(!isSidebarOpen)
    }
  }

  // Close mobile sidebar when clicking on a link
  const closeMobileSidebar = () => {
    if (isMobile) {
      setIsMobileSidebarOpen(false)
    }
  }

  // Sample data for active tickets
  const allActiveTickets = [
    {
      id: "#2845",
      title: "Quantum Computing Review",
      type: "AI Paper",
      priority: "Medium",
      deadline: "Aug 20, 2025",
      status: "In Progress",
      createdAt: "2025-08-15",
    },
    {
      id: "#2839",
      title: "Machine Learning Dataset Analysis",
      type: "Custom Task",
      priority: "High",
      deadline: "Aug 18, 2025",
      status: "In Progress",
      createdAt: "2025-08-10",
    },
    {
      id: "#2832",
      title: "Neural Network Architecture Review",
      type: "AI Paper",
      priority: "Low",
      deadline: "Aug 23, 2025",
      status: "Pending Review",
      createdAt: "2025-08-05",
    },
    {
      id: "#2831",
      title: "Blockchain Implementation Report",
      type: "Custom Task",
      priority: "High",
      deadline: "Aug 25, 2025",
      status: "In Progress",
      createdAt: "2025-08-01",
    },
    {
      id: "#2830",
      title: "Cloud Computing Security Assessment",
      type: "AI Paper",
      priority: "Medium",
      deadline: "Aug 28, 2025",
      status: "Pending Review",
      createdAt: "2025-07-28",
    },
    {
      id: "#2829",
      title: "Natural Language Processing Research",
      type: "AI Paper",
      priority: "High",
      deadline: "Aug 30, 2025",
      status: "In Progress",
      createdAt: "2025-07-25",
    },
    {
      id: "#2828",
      title: "Computer Vision Implementation",
      type: "Custom Task",
      priority: "Low",
      deadline: "Sep 01, 2025",
      status: "Pending Review",
      createdAt: "2025-07-20",
    },
  ]

  // Filter tickets based on criteria
  const filteredTickets = useMemo(() => {
    return allActiveTickets.filter(ticket => {
      // Search filter
      const matchesSearch = searchQuery === "" || 
        ticket.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        ticket.id.toLowerCase().includes(searchQuery.toLowerCase());
      
      // Type filter
      const matchesType = typeFilter === "all-types" || 
        (typeFilter === "ai-papers" && ticket.type === "AI Paper") ||
        (typeFilter === "custom-tasks" && ticket.type === "Custom Task");
      
      // Priority filter
      const matchesPriority = priorityFilter === "all-priorities" || 
        ticket.priority.toLowerCase() === priorityFilter.toLowerCase();
      
      // Status filter
      const matchesStatus = statusFilter === "all-statuses" || 
        ticket.status.toLowerCase().replace(" ", "-") === statusFilter.toLowerCase();
      
      return matchesSearch && matchesType && matchesPriority && matchesStatus;
    });
  }, [allActiveTickets, searchQuery, typeFilter, priorityFilter, statusFilter])

  // Get tickets to display based on showAll state
  const displayedTickets = showAllTickets ? filteredTickets : filteredTickets.slice(0, 3);

  // Clear all filters
  const clearAllFilters = () => {
    setSearchQuery("");
    setTypeFilter("all-types");
    setPriorityFilter("all-priorities");
    setStatusFilter("all-statuses");
  };

  // Performance data based on active period
  const performanceData = useMemo(() => {
    const baseData = {
      xpPoints: 2450,
      currentRank: "Silver",
      slaCompliance: 98,
      ticketsCompleted: 78,
      accuracyRate: 95,
      ticketsByType: { aiPapers: 25, customTasks: 15 },
    };

    switch (activePeriod) {
      case "This Week":
        return {
          ...baseData,
          xpPoints: 2450 + 120,
          slaCompliance: 96,
          ticketsCompleted: 5,
          ticketsByType: { aiPapers: 3, customTasks: 2 },
        };
      case "This Month":
        return {
          ...baseData,
          xpPoints: 2450,
          slaCompliance: 98,
          ticketsCompleted: 12,
          ticketsByType: { aiPapers: 8, customTasks: 4 },
        };
      case "All Time":
        return {
          ...baseData,
          xpPoints: 2450,
          slaCompliance: 97,
          ticketsCompleted: 78,
          ticketsByType: { aiPapers: 52, customTasks: 26 },
        };
      default:
        return baseData;
    }
  }, [activePeriod]);

  // Data for visualizations
  const ticketTypeData = [
    { type: 'AI Papers', count: performanceData.ticketsByType.aiPapers, color: '#2563eb' },
    { type: 'Custom Tasks', count: performanceData.ticketsByType.customTasks, color: '#22c55e' },
  ];

  // Performance data based on active period
  const performanceChartData = useMemo(() => {
    switch (activePeriod) {
      case "This Week":
        return [
          { period: 'Mon', tickets: 3, xp: 45 },
          { period: 'Tue', tickets: 5, xp: 75 },
          { period: 'Wed', tickets: 2, xp: 30 },
          { period: 'Thu', tickets: 4, xp: 60 },
          { period: 'Fri', tickets: 6, xp: 90 },
          { period: 'Sat', tickets: 1, xp: 15 },
          { period: 'Sun', tickets: 3, xp: 45 },
        ];
      case "This Month":
        return [
          { period: 'Week 1', tickets: 12, xp: 180 },
          { period: 'Week 2', tickets: 15, xp: 225 },
          { period: 'Week 3', tickets: 18, xp: 270 },
          { period: 'Week 4', tickets: 10, xp: 150 },
        ];
      case "All Time":
        return [
          { period: '2023 Q1', tickets: 45, xp: 675 },
          { period: '2023 Q2', tickets: 52, xp: 780 },
          { period: '2023 Q3', tickets: 48, xp: 720 },
          { period: '2023 Q4', tickets: 55, xp: 825 },
          { period: '2024 Q1', tickets: 60, xp: 900 },
          { period: '2024 Q2', tickets: 65, xp: 975 },
          { period: '2024 Q3', tickets: 70, xp: 1050 },
          { period: '2024 Q4', tickets: 75, xp: 1125 },
          { period: '2025 Q1', tickets: 80, xp: 1200 },
          { period: '2025 Q2', tickets: 85, xp: 1275 },
        ];
      default:
        return [
          { period: 'Mon', tickets: 3, xp: 45 },
          { period: 'Tue', tickets: 5, xp: 75 },
          { period: 'Wed', tickets: 2, xp: 30 },
          { period: 'Thu', tickets: 4, xp: 60 },
          { period: 'Fri', tickets: 6, xp: 90 },
          { period: 'Sat', tickets: 1, xp: 15 },
          { period: 'Sun', tickets: 3, xp: 45 },
        ];
    }
  }, [activePeriod]);

  // Get max values for scaling
  const maxTickets = useMemo(() => Math.max(...performanceChartData.map(item => item.tickets)), [performanceChartData]);
  const maxXp = useMemo(() => Math.max(...performanceChartData.map(item => item.xp)), [performanceChartData]);

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "High":
        return "bg-[#ef4444] text-white"
      case "Medium":
        return "bg-[#f59e0b] text-white"
      case "Low":
        return "bg-[#22c55e] text-white"
      default:
        return "bg-[#6b7280] text-white"
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "In Progress":
        return "bg-[#2563eb] text-white"
      case "Pending Review":
        return "bg-[#f59e0b] text-white"
      default:
        return "bg-[#6b7280] text-white"
    }
  }

  return (
    <div className="flex bg-[#f3f4f6] min-h-screen">
      {/* Sidebar Overlay for Mobile */}
      {isMobile && isMobileSidebarOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-40 md:hidden"
          onClick={() => setIsMobileSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <div
        className={`fixed top-0 left-0 h-screen bg-[#1f2937] text-white flex flex-col transition-all duration-300 ease-in-out z-50 ${
          isMobile 
            ? (isMobileSidebarOpen ? "w-64 translate-x-0" : "-translate-x-full") 
            : (isSidebarOpen ? "w-64" : "w-20")
        }`}
      >
        <div className="p-4 border-b border-[#374151]">
          <div className="flex items-center">
            <button onClick={toggleSidebar} className="p-2 rounded-md hover:bg-[#374151]">
              <Menu className="w-5 h-5 text-white" />
            </button>
            <div
              className={`flex items-center overflow-hidden transition-all duration-300 ease-in-out ${
                (isMobile && isMobileSidebarOpen) || (!isMobile && isSidebarOpen) ? "w-full opacity-100 ml-2" : "w-0 opacity-0 ml-0"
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
              { href: "/researcher-dashboard", icon: Home, label: "Dashboard", active: true },
              { href: "/ticket-board", icon: FileText, label: "Overview" },
              { href: "/researcher-analytics", icon: Activity, label: "Analytics" },
              { href: "/knowledge-base", icon: Database, label: "Knowledge Base" },
              { href: "/calendar", icon: Calendar, label: "Calendar" },
            ].map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={closeMobileSidebar}
                className={`flex items-center px-3 py-2 rounded-lg ${
                  item.active
                    ? "text-[#2563eb] bg-[#374151]"
                    : "text-[#9ca3af] hover:bg-[#374151] hover:text-white"
                } ${(!isMobile && !isSidebarOpen) && "justify-center"}`}
              >
                <item.icon className="w-4 h-4 flex-shrink-0" />
                <span
                  className={`overflow-hidden whitespace-nowrap transition-all duration-200 ${
                    (isMobile && isMobileSidebarOpen) || (!isMobile && isSidebarOpen) ? "w-auto ml-3" : "w-0 ml-0"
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
            onClick={closeMobileSidebar}
            className={`flex items-center px-3 py-2 rounded-lg text-[#9ca3af] hover:bg-[#374151] hover:text-white ${
              (!isMobile && !isSidebarOpen) && "justify-center"
            }`}
          >
            <HelpCircle className="w-4 h-4 flex-shrink-0" />
            <span
              className={`overflow-hidden whitespace-nowrap transition-all duration-200 ${
                (isMobile && isMobileSidebarOpen) || (!isMobile && isSidebarOpen) ? "w-auto ml-3" : "w-0 ml-0"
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
          !isMobile && isSidebarOpen ? "ml-64" : !isMobile && !isSidebarOpen ? "ml-20" : "ml-0"
        }`}
      >
        {/* Header */}
        <header className="bg-white border-b border-[#e5e7eb] px-4 md:px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 md:gap-4">
              <button 
                onClick={toggleSidebar}
                className="p-2 rounded-md hover:bg-gray-100 md:hidden"
              >
                <Menu className="w-5 h-5 text-gray-600" />
              </button>
              <h1 className="text-xl md:text-3xl font-semibold text-[#1f2937]">Researcher Dashboard</h1>
              <p className="hidden md:block text-[#6b7280]">Welcome back, Oussema. <span className="text-[#2563eb]">You have {allActiveTickets.length} active tickets.</span></p>
            </div>
            <div className="flex items-center gap-2 md:gap-4">
              <div className="flex items-center gap-2">
                <Avatar className="w-6 h-6 md:w-8 md:h-8">
                  <AvatarImage src="/professional-man-researcher.png" />
                  <AvatarFallback>OM</AvatarFallback>
                </Avatar>
                <span className="text-sm font-medium hidden md:block">
                  <a href="/researcher-profile">Oussema Mahmoudi</a>
                </span>
              </div>
            </div>
          </div>
          <p className="mt-2 md:hidden text-[#6b7280] text-sm">Welcome back, Oussema. <span className="text-[#2563eb]">You have {allActiveTickets.length} active tickets.</span></p>
        </header>

        {/* Main Content Area */}
        <div className="flex-1 p-4 md:p-6">
          {/* Stats Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 md:gap-6 mb-6">
            <Card>
              <CardContent className="p-4 md:p-6 text-center">
                <div className="flex items-center justify-center mb-2">
                  <BarChart3 className="w-5 h-5 text-[#2563eb]" />
                </div>
                <div className="text-xl md:text-2xl font-bold text-[#1f2937] mb-1">{performanceData.xpPoints.toLocaleString()}</div>
                <div className="text-sm text-[#6b7280] mb-1">XP Points</div>
                <div className="text-xs text-[#22c55e]">+{activePeriod === "This Week" ? "120" : "450"} this {activePeriod.toLowerCase().replace("this ", "")}</div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-4 md:p-6 text-center">
                <div className="flex items-center justify-center mb-2">
                  <Badge className="bg-[#6b7280] text-white text-xs">🥈</Badge>
                </div>
                <div className="text-xl md:text-2xl font-bold text-[#1f2937] mb-1">{performanceData.currentRank}</div>
                <div className="text-sm text-[#6b7280] mb-1">Current Rank</div>
                <div className="text-xs text-[#f59e0b]">50 XP to Gold</div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-4 md:p-6 text-center">
                <div className="flex items-center justify-center mb-2">
                  <div className="w-3 h-3 bg-[#22c55e] rounded-full"></div>
                </div>
                <div className="text-xl md:text-2xl font-bold text-[#1f2937] mb-1">{performanceData.slaCompliance}%</div>
                <div className="text-sm text-[#6b7280] mb-1">SLA Compliance</div>
                <div className="text-xs text-[#6b7280]">Last 30 days</div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-4 md:p-6 text-center">
                <div className="flex items-center justify-center mb-2">
                  <div className="w-3 h-3 bg-[#22c55e] rounded-full"></div>
                </div>
                <div className="text-xl md:text-2xl font-bold text-[#1f2937] mb-1">{performanceData.ticketsCompleted}</div>
                <div className="text-sm text-[#6b7280] mb-1">Tickets Completed</div>
                <div className="text-xs text-[#6b7280]">This {activePeriod.toLowerCase().replace("this ", "")}</div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-4 md:p-6 text-center">
                <div className="flex items-center justify-center mb-2">
                  <div className="w-3 h-3 bg-[#2563eb] rounded-full"></div>
                </div>
                <div className="text-xl md:text-2xl font-bold text-[#1f2937] mb-1">{performanceData.accuracyRate}%</div>
                <div className="text-sm text-[#6b7280] mb-1">Accuracy Rate</div>
                <div className="text-xs text-[#6b7280]">Last 30 days</div>
              </CardContent>
            </Card>
          </div>

          {/* Active Tickets */}
          <Card className="mb-6">
            <CardHeader>
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-2">
                <CardTitle className="text-lg">Active Tickets</CardTitle>
                <div className="flex items-center gap-2">
                  {filteredTickets.length > 0 && (
                    <span className="text-sm text-[#6b7280]">
                      {filteredTickets.length} {filteredTickets.length === 1 ? 'ticket' : 'tickets'} found
                    </span>
                  )}
                  <Button 
                    variant="outline" 
                    size="sm" 
                    className="text-[#2563eb] bg-transparent"
                    onClick={() => setShowAllTickets(!showAllTickets)}
                  >
                    {showAllTickets ? "Show Less" : "View All"} →
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              {/* Filters */}
              <div className="flex flex-col md:flex-row items-start md:items-center gap-3 mb-4">
                <div className="flex-1 w-full md:max-w-md">
                  <Input
                    placeholder="Search tickets..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full"
                  />
                </div>
                <div className="flex flex-wrap gap-2 w-full md:w-auto">
                  <Select value={typeFilter} onValueChange={setTypeFilter}>
                    <SelectTrigger className="w-full md:w-32">
                      <SelectValue placeholder="All Types" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all-types">All Types</SelectItem>
                      <SelectItem value="ai-papers">AI Papers</SelectItem>
                      <SelectItem value="custom-tasks">Custom Tasks</SelectItem>
                    </SelectContent>
                  </Select>
                  <Select value={priorityFilter} onValueChange={setPriorityFilter}>
                    <SelectTrigger className="w-full md:w-32">
                      <SelectValue placeholder="All Priorities" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all-priorities">All Priorities</SelectItem>
                      <SelectItem value="high">High</SelectItem>
                      <SelectItem value="medium">Medium</SelectItem>
                      <SelectItem value="low">Low</SelectItem>
                    </SelectContent>
                  </Select>
                  <Select value={statusFilter} onValueChange={setStatusFilter}>
                    <SelectTrigger className="w-full md:w-40">
                      <SelectValue placeholder="All Statuses" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all-statuses">All Statuses</SelectItem>
                      <SelectItem value="in-progress">In Progress</SelectItem>
                      <SelectItem value="pending-review">Pending Review</SelectItem>
                    </SelectContent>
                  </Select>
                  <Button 
                    variant="outline" 
                    size="sm" 
                    className="flex items-center gap-1 w-full md:w-auto"
                    onClick={clearAllFilters}
                  >
                    <X className="w-4 h-4" />
                    Clear
                  </Button>
                </div>
              </div>

              {displayedTickets.length > 0 ? (
                <div className="overflow-x-auto">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Ticket ID</TableHead>
                        <TableHead>Title</TableHead>
                        <TableHead className="hidden sm:table-cell">Type</TableHead>
                        <TableHead className="hidden md:table-cell">Priority</TableHead>
                        <TableHead className="hidden lg:table-cell">Deadline</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead className="text-right">Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {displayedTickets.map((ticket) => (
                        <TableRow key={ticket.id}>
                          <TableCell className="font-medium text-[#2563eb]">{ticket.id}</TableCell>
                          <TableCell className="font-medium max-w-[150px] truncate">{ticket.title}</TableCell>
                          <TableCell className="hidden sm:table-cell">
                            <Badge variant="outline">{ticket.type}</Badge>
                          </TableCell>
                          <TableCell className="hidden md:table-cell">
                            <Badge className={getPriorityColor(ticket.priority)}>{ticket.priority}</Badge>
                          </TableCell>
                          <TableCell className="hidden lg:table-cell text-[#6b7280]">{ticket.deadline}</TableCell>
                          <TableCell>
                            <Badge className={getStatusColor(ticket.status)}>{ticket.status}</Badge>
                          </TableCell>
                          <TableCell className="text-right">
                            <div className="flex items-center justify-end gap-2">
                              <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                                <Eye className="w-4 h-4" />
                              </Button>
                              <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                                <MoreHorizontal className="w-4 h-4" />
                              </Button>
                            </div>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              ) : (
                <div className="text-center py-8 text-[#6b7280]">
                  No tickets found matching your filters. Try adjusting your search criteria.
                </div>
              )}
            </CardContent>
          </Card>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
            {/* Quick Actions */}
            <Card className="lg:col-span-1">
              <CardHeader>
                <CardTitle className="text-lg">Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="p-4 border border-[#e5e7eb] rounded-lg">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 bg-[#2563eb] rounded-lg flex items-center justify-center">
                      <FolderOpen className="w-5 h-5 text-white" />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-medium text-[#1f2937]">View Available Tickets</h4>
                      <p className="text-sm text-[#6b7280] hidden md:block">Browse and claim new AI and custom research tasks</p>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-[#6b7280]">12 Available</span>
                    <a href="/ticket-board"><Button size="sm" className="bg-[#2563eb] hover:bg-[#1d4ed8]">
                      Browse Tickets
                    </Button></a>
                  </div>
                </div>

                <div className="p-4 border border-[#e5e7eb] rounded-lg">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 bg-[#22c55e] rounded-lg flex items-center justify-center">
                      <Upload className="w-5 h-5 text-white" />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-medium text-[#1f2937]">Upload Submission</h4>
                      <p className="text-sm text-[#6b7280] hidden md:block">Submit your completed work for review and feedback</p>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-[#6b7280]">3 Pending</span>
                    <Button size="sm" className="bg-[#22c55e] hover:bg-[#16a34a]">
                      Upload Files
                    </Button>
                  </div>
                </div>

                <div className="p-4 border border-[#e5e7eb] rounded-lg">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 bg-[#6b7280] rounded-lg flex items-center justify-center">
                      <Pause className="w-5 h-5 text-white" />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-medium text-[#1f2937]">Pause Availability</h4>
                      <p className="text-sm text-[#6b7280] hidden md:block">Temporarily stop receiving new ticket assignments</p>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-[#22c55e]">Status: Active</span>
                    <Button size="sm" variant="outline">
                      Set Unavailable
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Performance Overview */}
            <Card className="col-span-1 lg:col-span-2">
              <CardHeader>
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-2">
                  <CardTitle className="text-lg">Performance Overview</CardTitle>
                  <div className="flex gap-2 flex-wrap">
                    {["This Week", "This Month", "All Time"].map((label) => (
                      <Button 
                        key={label} 
                        variant={activePeriod === label ? "default" : "outline"} 
                        size="sm"
                        className={activePeriod === label ? "bg-[#2563eb] hover:bg-[#1d4ed8] text-white" : "text-[#2563eb] border border-[#2563eb] hover:bg-[#e5e7eb]"}
                        onClick={() => setActivePeriod(label)}
                      >
                        {label}
                      </Button>
                    ))}
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Ticket Type Distribution */}
                  <div className="bg-white rounded-lg border border-[#e5e7eb] p-4">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="text-lg font-medium text-[#1f2937]">Ticket Type Distribution</h3>
                    </div>
                    <div className="flex items-center justify-center mb-4">
                      <div className="relative w-32 h-32 md:w-40 md:h-40">
                        {ticketTypeData.map((item, index) => {
                          const total = ticketTypeData.reduce((acc, curr) => acc + curr.count, 0);
                          const percentage = Math.round((item.count / total) * 100);
                          const circumference = 2 * Math.PI * 35;
                          const strokeDasharray = circumference;
                          const strokeDashoffset = circumference - (percentage / 100) * circumference;
                          const rotation = index === 0 ? 0 : ticketTypeData.slice(0, index).reduce((acc, curr) => {
                            const currPercentage = Math.round((curr.count / total) * 100);
                            return acc + (currPercentage / 100) * 360;
                          }, 0);
                          
                          return (
                            <div
                              key={index}
                              className="absolute inset-0 rounded-full"
                              style={{
                                border: `16px solid ${item.color}`,
                                borderWidth: "16px",
                                transform: `rotate(${rotation}deg)`,
                                clipPath: index === 0 ? 'none' : `polygon(50% 50%, 50% 0%, 0% 0%, 0% 100%, 50% 100%)`
                              }}
                            ></div>
                          );
                        })}
                        <div className="absolute inset-0 flex items-center justify-center flex-col">
                          <span className="text-xl md:text-2xl font-bold text-[#1f2937]">
                            {ticketTypeData.reduce((acc, item) => acc + item.count, 0)}
                          </span>
                          <span className="text-xs md:text-sm text-[#6b7280]">Total</span>
                        </div>
                      </div>
                    </div>
                    <div className="space-y-2">
                      {ticketTypeData.map((item, index) => {
                        const total = ticketTypeData.reduce((acc, curr) => acc + curr.count, 0);
                        const percentage = Math.round((item.count / total) * 100);
                        
                        return (
                          <div key={index} className="flex items-center justify-between">
                            <div className="flex items-center gap-2">
                              <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }}></div>
                              <span className="text-sm text-[#6b7280]">{item.type}</span>
                            </div>
                            <span className="text-sm font-medium text-[#1f2937]">
                              {item.count} ({percentage}%)
                            </span>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Performance Chart */}
                  <div className="bg-white rounded-lg border border-[#e5e7eb] p-4">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="text-lg font-medium text-[#1f2937]">
                        {activePeriod === "This Week" ? "Weekly Performance" : 
                         activePeriod === "This Month" ? "Monthly Performance" : "All Time Performance"}
                      </h3>
                    </div>
                    <div className="space-y-4 max-h-64 overflow-y-auto">
                      {performanceChartData.map((item, index) => (
                        <div key={index} className="flex items-center justify-between">
                          <span className="text-sm text-[#6b7280] w-12 md:w-16">{item.period}</span>
                          <div className="flex-1 mx-2">
                            <div className="flex items-center gap-2">
                              <div 
                                className="h-3 bg-[#2563eb] rounded" 
                                style={{ width: `${(item.tickets / maxTickets) * 100}%` }}
                              ></div>
                              <span className="text-xs text-[#2563eb]">{item.tickets}</span>
                            </div>
                            <div className="flex items-center gap-2 mt-1">
                              <div 
                                className="h-2 bg-[#22c55e] rounded" 
                                style={{ width: `${(item.xp / maxXp) * 100}%` }}
                              ></div>
                              <span className="text-xs text-[#22c55e]">{item.xp}</span>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                    <div className="flex items-center justify-center gap-4 mt-4">
                      <div className="flex items-center gap-2">
                        <div className="w-3 h-3 bg-[#2563eb] rounded"></div>
                        <span className="text-xs text-[#6b7280]">Tickets</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="w-3 h-3 bg-[#22c55e] rounded"></div>
                        <span className="text-xs text-[#6b7280]">XP</span>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}