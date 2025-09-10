"use client"

import { useState, useEffect, useMemo } from "react"
import {
  Search,
  Settings,
  HelpCircle,
  Calendar,
  FileText,
  Users,
  Database,
  FolderOpen,
  BarChart3,
  Filter,
  X,
  Eye,
  Edit,
  Download,
  MoreHorizontal,
  ChevronDown,
  Menu,
  ChevronLeft,
  ChevronRight,
  Activity,
  UserPlus,
  Home,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import Link from "next/link"
import { useRouter } from "next/navigation"

const tickets = [
  {
    id: "#2845",
    title: "Quantum Computing Review",
    subtitle: "Computer Science",
    assignedTo: {
      name: "David Miller",
      avatar: "/professional-man-researcher.png",
    },
    ticketType: "AI Paper",
    deadline: "Aug 20, 2025",
    timeRemaining: "10h 35m remaining",
    status: "In Progress",
  },
  {
    id: "#2839",
    title: "Machine Learning Dataset Analysis",
    subtitle: "Data Science",
    assignedTo: {
      name: "Sarah Johnson",
      avatar: "/professional-woman-researcher.png",
    },
    ticketType: "Custom Task",
    deadline: "Aug 18, 2025",
    timeRemaining: "3h 15m remaining",
    status: "In Progress",
  },
  {
    id: "#2832",
    title: "Neural Network Architecture Review",
    subtitle: "Machine Learning",
    assignedTo: {
      name: "David Miller",
      avatar: "/professional-man-researcher.png",
    },
    ticketType: "AI Paper",
    deadline: "Aug 23, 2025",
    timeRemaining: "5 days remaining",
    status: "Pending Review",
  },
  {
    id: "#2827",
    title: "Blockchain Implementation Report",
    subtitle: "Computer Science",
    assignedTo: {
      name: "Michael Brown",
      avatar: "/professional-woman-scientist.png",
    },
    ticketType: "Custom Task",
    deadline: "Aug 15, 2025",
    timeRemaining: "Overdue by 1d",
    status: "Pending Review",
  },
  {
    id: "#2821",
    title: "Cloud Computing Security Assessment",
    subtitle: "Computer Science",
    assignedTo: null,
    ticketType: "AI Paper",
    deadline: "Aug 25, 2025",
    timeRemaining: "7 days remaining",
    status: "Open",
  },
  // Add more tickets to demonstrate pagination
  {
    id: "#2815",
    title: "Natural Language Processing Research",
    subtitle: "AI",
    assignedTo: {
      name: "Sarah Johnson",
      avatar: "/professional-woman-researcher.png",
    },
    ticketType: "AI Paper",
    deadline: "Aug 28, 2025",
    timeRemaining: "10 days remaining",
    status: "In Progress",
  },
  {
    id: "#2809",
    title: "Computer Vision Implementation",
    subtitle: "Machine Learning",
    assignedTo: {
      name: "David Miller",
      avatar: "/professional-man-researcher.png",
    },
    ticketType: "Custom Task",
    deadline: "Aug 22, 2025",
    timeRemaining: "4 days remaining",
    status: "Pending Review",
  },
  {
    id: "#2803",
    title: "Data Privacy Compliance Review",
    subtitle: "Legal Tech",
    assignedTo: null,
    ticketType: "Custom Task",
    deadline: "Aug 17, 2025",
    timeRemaining: "Overdue by 2d",
    status: "Open",
  },
  {
    id: "#2797",
    title: "AI Ethics Framework",
    subtitle: "Ethics",
    assignedTo: {
      name: "Michael Brown",
      avatar: "/professional-woman-scientist.png",
    },
    ticketType: "AI Paper",
    deadline: "Sep 01, 2025",
    timeRemaining: "14 days remaining",
    status: "In Progress",
  },
  {
    id: "#2791",
    title: "Robotics Process Automation",
    subtitle: "Automation",
    assignedTo: {
      name: "Sarah Johnson",
      avatar: "/professional-woman-researcher.png",
    },
    ticketType: "Custom Task",
    deadline: "Aug 19, 2025",
    timeRemaining: "1 day remaining",
    status: "In Progress",
  },
  // Add even more tickets to fill multiple pages
  {
    id: "#2785",
    title: "Predictive Analytics Model",
    subtitle: "Data Science",
    assignedTo: {
      name: "David Miller",
      avatar: "/professional-man-researcher.png",
    },
    ticketType: "AI Paper",
    deadline: "Aug 30, 2025",
    timeRemaining: "12 days remaining",
    status: "Pending Review",
  },
  {
    id: "#2779",
    title: "Deep Learning Optimization",
    subtitle: "Machine Learning",
    assignedTo: null,
    ticketType: "Custom Task",
    deadline: "Aug 16, 2025",
    timeRemaining: "Overdue by 3d",
    status: "Open",
  },
  {
    id: "#2773",
    title: "AI in Healthcare Research",
    subtitle: "Healthcare",
    assignedTo: {
      name: "Michael Brown",
      avatar: "/professional-woman-scientist.png",
    },
    ticketType: "AI Paper",
    deadline: "Sep 05, 2025",
    timeRemaining: "18 days remaining",
    status: "In Progress",
  },
  {
    id: "#2767",
    title: "Chatbot Implementation",
    subtitle: "Natural Language Processing",
    assignedTo: {
      name: "Sarah Johnson",
      avatar: "/professional-woman-researcher.png",
    },
    ticketType: "Custom Task",
    deadline: "Aug 24, 2025",
    timeRemaining: "6 days remaining",
    status: "Pending Review",
  },
  {
    id: "#2761",
    title: "AI Model Explainability",
    subtitle: "Interpretability",
    assignedTo: {
      name: "David Miller",
      avatar: "/professional-man-researcher.png",
    },
    ticketType: "AI Paper",
    deadline: "Aug 26, 2025",
    timeRemaining: "8 days remaining",
    status: "In Progress",
  },
  {
    id: "#2755",
    title: "Sentiment Analysis Tool",
    subtitle: "NLP",
    assignedTo: null,
    ticketType: "Custom Task",
    deadline: "Aug 21, 2025",
    timeRemaining: "3 days remaining",
    status: "Open",
  },
  {
    id: "#2749",
    title: "Reinforcement Learning Framework",
    subtitle: "Machine Learning",
    assignedTo: {
      name: "Michael Brown",
      avatar: "/professional-woman-scientist.png",
    },
    ticketType: "AI Paper",
    deadline: "Sep 10, 2025",
    timeRemaining: "23 days remaining",
    status: "In Progress",
  },
  {
    id: "#2743",
    title: "Data Visualization Dashboard",
    subtitle: "Data Science",
    assignedTo: {
      name: "Sarah Johnson",
      avatar: "/professional-woman-researcher.png",
    },
    ticketType: "Custom Task",
    deadline: "Aug 27, 2025",
    timeRemaining: "9 days remaining",
    status: "Pending Review",
  },
  {
    id: "#2737",
    title: "Federated Learning Research",
    subtitle: "Privacy",
    assignedTo: {
      name: "David Miller",
      avatar: "/professional-man-researcher.png",
    },
    ticketType: "AI Paper",
    deadline: "Sep 03, 2025",
    timeRemaining: "16 days remaining",
    status: "In Progress",
  },
  {
    id: "#2731",
    title: "AI-powered Recommendation System",
    subtitle: "Machine Learning",
    assignedTo: null,
    ticketType: "Custom Task",
    deadline: "Aug 29, 2025",
    timeRemaining: "11 days remaining",
    status: "Open",
  },
]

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

export default function TicketManagement() {
  const router = useRouter()
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedTickets, setSelectedTickets] = useState<string[]>([])
  const [isSidebarOpen, setIsSidebarOpen] = useState(true)
  const [rowsPerPage, setRowsPerPage] = useState(10)
  const [currentPage, setCurrentPage] = useState(1)
  
  // Filter states
  const [typeFilter, setTypeFilter] = useState("all-types")
  const [statusFilter, setStatusFilter] = useState("all-statuses")
  const [fieldFilter, setFieldFilter] = useState("all-fields")
  const [deadlineFilter, setDeadlineFilter] = useState("all-deadlines")
  const [researcherFilter, setResearcherFilter] = useState("all-researchers")

  // Filter the tickets based on all criteria
  const filteredTickets = useMemo(() => {
    return tickets.filter(ticket => {
      // Search filter
      const matchesSearch = searchQuery === "" || 
        ticket.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        ticket.subtitle.toLowerCase().includes(searchQuery.toLowerCase()) ||
        ticket.id.toLowerCase().includes(searchQuery.toLowerCase())
      
      // Type filter
      const matchesType = typeFilter === "all-types" || 
        (typeFilter === "ai-papers" && ticket.ticketType === "AI Paper") ||
        (typeFilter === "custom-tasks" && ticket.ticketType === "Custom Task")
      
      // Status filter
      const matchesStatus = statusFilter === "all-statuses" || 
        (statusFilter === "in-progress" && ticket.status === "In Progress") ||
        (statusFilter === "pending-review" && ticket.status === "Pending Review") ||
        (statusFilter === "open" && ticket.status === "Open") ||
        (statusFilter === "overdue" && ticket.timeRemaining.includes("Overdue"))
      
      // Field filter
      const matchesField = fieldFilter === "all-fields" || 
        (fieldFilter === "computer-science" && ticket.subtitle === "Computer Science") ||
        (fieldFilter === "data-science" && ticket.subtitle === "Data Science") ||
        (fieldFilter === "machine-learning" && ticket.subtitle === "Machine Learning")
      
      // Deadline filter
      const today = new Date()
      const deadlineDate = new Date(ticket.deadline)
      const daysUntilDeadline = Math.floor((deadlineDate.getTime() - today.getTime()) / (1000 * 60 * 60 * 24))
      
      const matchesDeadline = deadlineFilter === "all-deadlines" || 
        (deadlineFilter === "today" && daysUntilDeadline === 0) ||
        (deadlineFilter === "this-week" && daysUntilDeadline >= 0 && daysUntilDeadline <= 7) ||
        (deadlineFilter === "overdue" && daysUntilDeadline < 0)
      
      // Researcher filter
      const matchesResearcher = researcherFilter === "all-researchers" || 
        (researcherFilter === "david-miller" && ticket.assignedTo?.name === "David Miller") ||
        (researcherFilter === "sarah-johnson" && ticket.assignedTo?.name === "Sarah Johnson") ||
        (researcherFilter === "michael-brown" && ticket.assignedTo?.name === "Michael Brown") ||
        (researcherFilter === "unassigned" && !ticket.assignedTo)
      
      return matchesSearch && matchesType && matchesStatus && matchesField && matchesDeadline && matchesResearcher
    })
  }, [searchQuery, typeFilter, statusFilter, fieldFilter, deadlineFilter, researcherFilter])

  // Calculate pagination values
  const totalItems = filteredTickets.length
  const totalPages = Math.ceil(totalItems / rowsPerPage)
  const startIndex = (currentPage - 1) * rowsPerPage
  const endIndex = Math.min(startIndex + rowsPerPage, totalItems)
  const currentTickets = filteredTickets.slice(startIndex, endIndex)

  // Reset to first page when filters change
  useEffect(() => {
    setCurrentPage(1)
  }, [searchQuery, typeFilter, statusFilter, fieldFilter, deadlineFilter, researcherFilter, rowsPerPage])

  // Handle rows per page change
  const handleRowsPerPageChange = (value: string) => {
    setRowsPerPage(Number(value))
  }

  // Handle page change
  const handlePageChange = (page: number) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page)
    }
  }

  // Clear all filters
  const clearAllFilters = () => {
    setSearchQuery("")
    setTypeFilter("all-types")
    setStatusFilter("all-statuses")
    setFieldFilter("all-fields")
    setDeadlineFilter("all-deadlines")
    setResearcherFilter("all-researchers")
  }

  // Generate page numbers for pagination
  const getPageNumbers = () => {
    const pageNumbers = []
    const maxVisiblePages = 5
    
    if (totalPages <= maxVisiblePages) {
      // If total pages is less than max visible pages, show all
      for (let i = 1; i <= totalPages; i++) {
        pageNumbers.push(i)
      }
    } else {
      // Always include first page
      pageNumbers.push(1)
      
      // Calculate start and end of visible page numbers
      let startPage = Math.max(2, currentPage - 1)
      let endPage = Math.min(totalPages - 1, currentPage + 1)
      
      // Adjust if we're at the beginning
      if (currentPage <= 3) {
        endPage = 4
      }
      
      // Adjust if we're at the end
      if (currentPage >= totalPages - 2) {
        startPage = totalPages - 3
      }
      
      // Add ellipsis after first page if needed
      if (startPage > 2) {
        pageNumbers.push('...')
      }
      
      // Add middle pages
      for (let i = startPage; i <= endPage; i++) {
        pageNumbers.push(i)
      }
      
      // Add ellipsis before last page if needed
      if (endPage < totalPages - 1) {
        pageNumbers.push('...')
      }
      
      // Always include last page
      pageNumbers.push(totalPages)
    }
    
    return pageNumbers
  }

  const handleSelectAll = (checked: boolean) => {
    if (checked) {
      setSelectedTickets(currentTickets.map((ticket) => ticket.id))
    } else {
      setSelectedTickets([])
    }
  }

  const handleSelectTicket = (ticketId: string, checked: boolean) => {
    if (checked) {
      setSelectedTickets([...selectedTickets, ticketId])
    } else {
      setSelectedTickets(selectedTickets.filter((id) => id !== ticketId))
    }
  }

  // Handle navigation to assign ticket page
  const handleAssignTickets = () => {
    if (selectedTickets.length === 0) return
    
    // Get the selected ticket data
    const selectedTicketData = tickets.filter(ticket => 
      selectedTickets.includes(ticket.id)
    )
    
    // Store the selected ticket data in sessionStorage
    sessionStorage.setItem('selectedTicketsForAssignment', JSON.stringify(selectedTicketData))
    
    // Navigate to assign ticket page
    router.push('/assign-ticket-page')
  }

  return (
    <div className="flex h-screen bg-[#f3f4f6]">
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
            </div>
          </div>
        </div>

        <nav className="flex-1 p-4">
          <div className="space-y-2">
            {[
              { href: "/admin-dashboard", icon: Home, label: "Dashboard"},
              { href: "/ticket-management", icon: FolderOpen, label: "Ticket Management" , active: true },
              { href: "/reviewer-management", icon: Users, label: "Reviewer Management" },
              { href: "/task-templates", icon: Database, label: "Task Templates" },
              { href: "/analytics-page", icon: Activity, label: "Analytics" },
              { href: "/reports", icon: FileText, label: "Reports" },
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
              <h1 className="text-2xl font-semibold text-[#1f2937]">Ticket Management</h1>
              <p className="text-[#6b7280]">Manage all tickets and assignments in the system</p>
            </div>
            <div className="flex items-center gap-4">
              <a href="/create-custom-ticket"><Button className="bg-[#2563eb] hover:bg-[#1d4ed8] flex items-center gap-2">
                <span>+</span>
                Create New Custom Ticket
              </Button></a>
              <div className="flex items-center gap-4 ml-4">
                <span className="text-sm text-[#6b7280]">Admin Panel</span>
                <div className="flex items-center gap-2">
                  <Avatar className="w-8 h-8">
                    <AvatarImage src="/admin-user-interface.png" />
                    <AvatarFallback>AU</AvatarFallback>
                  </Avatar>
                  <span className="text-sm font-medium"><a href="/admin-profile">Khalil Selmi</a></span>
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* Filters */}
        <div className="bg-white border-b border-[#e5e7eb] px-6 py-4">
          <div className="flex items-center gap-4 mb-4">
            <Select value={typeFilter} onValueChange={setTypeFilter}>
              <SelectTrigger className="w-48">
                <SelectValue placeholder="All Types" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all-types">All Types</SelectItem>
                <SelectItem value="ai-papers">AI Papers</SelectItem>
                <SelectItem value="custom-tasks">Custom Tasks</SelectItem>
              </SelectContent>
            </Select>

            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-48">
                <SelectValue placeholder="All Statuses" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all-statuses">All Statuses</SelectItem>
                <SelectItem value="in-progress">In Progress</SelectItem>
                <SelectItem value="pending-review">Pending Review</SelectItem>
                <SelectItem value="open">Open</SelectItem>
                <SelectItem value="overdue">Overdue</SelectItem>
              </SelectContent>
            </Select>

            <Select value={fieldFilter} onValueChange={setFieldFilter}>
              <SelectTrigger className="w-48">
                <SelectValue placeholder="All Fields" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all-fields">All Fields</SelectItem>
                <SelectItem value="computer-science">Computer Science</SelectItem>
                <SelectItem value="data-science">Data Science</SelectItem>
                <SelectItem value="machine-learning">Machine Learning</SelectItem>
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
                <SelectItem value="overdue">Overdue</SelectItem>
              </SelectContent>
            </Select>

            <Select value={researcherFilter} onValueChange={setResearcherFilter}>
              <SelectTrigger className="w-48">
                <SelectValue placeholder="All Researchers" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all-researchers">All Researchers</SelectItem>
                <SelectItem value="david-miller">David Miller</SelectItem>
                <SelectItem value="sarah-johnson">Sarah Johnson</SelectItem>
                <SelectItem value="michael-brown">Michael Brown</SelectItem>
                <SelectItem value="unassigned">Unassigned</SelectItem>
              </SelectContent>
            </Select>
            <Button 
              variant="outline" 
              className="flex items-center gap-2 bg-[#2563eb] text-white hover:bg-[#1d4ed8] hover:text-white"
              onClick={clearAllFilters}
            >
              <X className="w-4 h-4" />
              Clear Filters
            </Button>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex-1">
              <Input
                placeholder="Search tickets..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="max-w-md"
              />
            </div>
            <div className="text-sm text-[#6b7280]">
              {filteredTickets.length} {filteredTickets.length === 1 ? 'result' : 'results'} found
            </div>
          </div>
        </div>

        {/* Table */}
        <div className="flex-1 p-6 overflow-auto">
          <div className="bg-white rounded-lg border border-[#e5e7eb]">
            <div className="px-6 py-4 border-b border-[#e5e7eb]">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="font-medium text-[#1f2937]">All Tickets</span>
                  <Badge variant="secondary" className="bg-[#2563eb] text-white">
                    {filteredTickets.length}
                  </Badge>
                </div>
                <div className="flex items-center gap-4">
                  {/* Assign Ticket Button */}
                  <Button 
                    className={`flex items-center gap-2 ${
                      selectedTickets.length > 0 
                        ? "bg-green-600 hover:bg-green-700 text-white" 
                        : "bg-gray-300 text-gray-500 cursor-not-allowed"
                    }`}
                    onClick={handleAssignTickets}
                    disabled={selectedTickets.length === 0}
                  >
                    <UserPlus className="w-4 h-4" />
                    Assign Ticket{selectedTickets.length > 1 ? 's' : ''}
                    {selectedTickets.length > 0 && ` (${selectedTickets.length})`}
                  </Button>
                
                  <Select value={rowsPerPage.toString()} onValueChange={handleRowsPerPageChange}>
                    <SelectTrigger className="w-32">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="10">10 per page</SelectItem>
                      <SelectItem value="25">25 per page</SelectItem>
                      <SelectItem value="50">50 per page</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </div>

            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-12">
                    <Checkbox 
                      checked={selectedTickets.length === currentTickets.length && currentTickets.length > 0} 
                      onCheckedChange={handleSelectAll} 
                    />
                  </TableHead>
                  <TableHead>Ticket ID</TableHead>
                  <TableHead>Title</TableHead>
                  <TableHead>Assigned To</TableHead>
                  <TableHead>Ticket Type</TableHead>
                  <TableHead>Deadline</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {currentTickets.length > 0 ? (
                  currentTickets.map((ticket) => (
                    <TableRow key={ticket.id}>
                      <TableCell>
                        <Checkbox
                          checked={selectedTickets.includes(ticket.id)}
                          onCheckedChange={(checked) => handleSelectTicket(ticket.id, checked as boolean)}
                        />
                      </TableCell>
                      <TableCell className="font-medium text-[#2563eb]">{ticket.id}</TableCell>
                      <TableCell>
                        <div>
                          <div className="font-medium text-[#1f2937]">{ticket.title}</div>
                          <div className="text-sm text-[#6b7280]">{ticket.subtitle}</div>
                        </div>
                      </TableCell>
                      <TableCell>
                        {ticket.assignedTo ? (
                          <div className="flex items-center gap-2">
                            <Avatar className="w-6 h-6">
                              <AvatarImage src={ticket.assignedTo.avatar || "/placeholder.svg"} />
                              <AvatarFallback>
                                {ticket.assignedTo.name
                                  .split(" ")
                                  .map((n) => n[0])
                                  .join("")}
                              </AvatarFallback>
                            </Avatar>
                            <span className="text-sm">{ticket.assignedTo.name}</span>
                          </div>
                        ) : (
                          <span className="text-sm text-[#6b7280]">Unassigned</span>
                        )}
                      </TableCell>
                      <TableCell>
                        <Badge className={getTicketTypeColor(ticket.ticketType)}>{ticket.ticketType}</Badge>
                      </TableCell>
                      <TableCell>
                        <div>
                          <div className="text-sm font-medium text-[#1f2937]">{ticket.deadline}</div>
                          <div
                            className={`text-xs ${ticket.timeRemaining.includes("Overdue") ? "text-[#ef4444]" : "text-[#6b7280]"}`}
                          >
                            {ticket.timeRemaining}
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge className={getStatusColor(ticket.status)}>{ticket.status}</Badge>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-1">
                          <Button variant="ghost" size="sm" className="p-1">
                            <Eye className="w-4 h-4" />
                          </Button>
                          <Button variant="ghost" size="sm" className="p-1">
                            <Edit className="w-4 h-4" />
                          </Button>
                          <Button variant="ghost" size="sm" className="p-1">
                            <Download className="w-4 h-4" />
                          </Button>
                          <Button variant="ghost" size="sm" className="p-1">
                            <MoreHorizontal className="w-4 h-4" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))
                ) : (
                  <TableRow>
                    <TableCell colSpan={8} className="text-center py-8 text-[#6b7280]">
                      No tickets found matching your filters. Try adjusting your search criteria.
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>

            {/* Pagination */}
            {filteredTickets.length > 0 && (
              <div className="px-6 py-4 border-t border-[#e5e7eb]">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-[#6b7280]">
                    Showing {startIndex + 1} to {endIndex} of {filteredTickets.length} results
                  </span>
                  <div className="flex items-center gap-2">
                    <Button 
                      variant="outline" 
                      size="sm" 
                      onClick={() => handlePageChange(currentPage - 1)}
                      disabled={currentPage === 1}
                    >
                      <ChevronLeft className="w-4 h-4 mr-1" />
                      Previous
                    </Button>
                    
                    {getPageNumbers().map((page, index) => (
                      page === '...' ? (
                        <span key={`ellipsis-${index}`} className="px-2 py-1 text-sm text-[#6b7280]">
                          ...
                        </span>
                      ) : (
                        <Button
                          key={page}
                          variant={currentPage === page ? "default" : "outline"}
                          size="sm"
                          className={currentPage === page ? "bg-[#2563eb] text-white border-[#2563eb]" : ""}
                          onClick={() => handlePageChange(page as number)}
                        >
                          {page}
                        </Button>
                      )
                    ))}
                    
                    <Button 
                      variant="outline" 
                      size="sm" 
                      onClick={() => handlePageChange(currentPage + 1)}
                      disabled={currentPage === totalPages}
                    >
                      Next
                      <ChevronRight className="w-4 h-4 ml-1" />
                    </Button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

      </div>
    </div>
  )
}