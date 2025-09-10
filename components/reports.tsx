"use client"

import { useState, useMemo } from "react"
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
  Download,
  ChevronDown,
  Menu,
  ChevronLeft,
  ChevronRight,
  Activity,
  Home,
  MessageSquare,
  Send,
  FileCheck,
  BookOpen,
  ClipboardCheck,
  FileBarChart,
  Eye,
  ExternalLink,
  User,
  Clock,
  FileCode,
  BarChart,
  CheckCircle,
  AlertCircle,
  ThumbsUp,
  MessageCircle,
  Share,
  Bookmark,
  MoreHorizontal,
  XCircle,
  Reply,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Separator } from "@/components/ui/separator"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog"
import { Textarea } from "@/components/ui/textarea"

interface ReportType {
  value: string;
  label: string;
  icon: React.ComponentType<any>;
}

interface DiscussionThread {
  id: number;
  author: { name: string; avatar: string };
  message: string;
  timestamp: string;
  ticketId: string;
  ticketTitle: string;
  replies: Array<{
    id: number;
    author: { name: string; avatar: string };
    message: string;
    timestamp: string;
  }>;
}

interface ResearchReport {
  id: number;
  title: string;
  author: string;
  department: string;
  date: string;
  status: string;
  type: string;
  pages: number;
  citations: number;
  abstract: string;
  methodology: string;
  findings: string;
  tasks: Array<{
    id: number;
    title: string;
    status: string;
    completed: boolean;
    hours: number;
  }>;
  collaborators: Array<{
    name: string;
    role: string;
    avatar: string;
  }>;
}

export default function ReportsPage() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true)
  const [dateRange, setDateRange] = useState("last-30-days")
  const [reportType, setReportType] = useState("all")
  const [departmentFilter, setDepartmentFilter] = useState("all")
  const [statusFilter, setStatusFilter] = useState("all")
  const [searchQuery, setSearchQuery] = useState("")
  const [newMessage, setNewMessage] = useState("")
  const [selectedReport, setSelectedReport] = useState<ResearchReport | null>(null)
  const [isReportModalOpen, setIsReportModalOpen] = useState(false)
  const [messages, setMessages] = useState<Array<{id: number, text: string, timestamp: string, author: string}>>([])
  const [replyingTo, setReplyingTo] = useState<number | null>(null)
  const [replyText, setReplyText] = useState("")

  // Professional reports from researchers
  const professionalReports: ResearchReport[] = [
    {
      id: 1,
      title: "Quantum Computing Literature Review",
      author: "Dr. Sarah Chen",
      department: "AI Research",
      date: "Aug 25, 2025",
      status: "published",
      type: "Literature Review",
      pages: 24,
      citations: 12,
      abstract: "This comprehensive literature review examines the current state of quantum computing technologies, focusing on error correction methodologies and their applications in AI research. The study identifies promising approaches that show significant improvements over traditional computing methods.",
      methodology: "Systematic review of 142 peer-reviewed papers published between 2020-2025, meta-analysis of quantum algorithm performance metrics, and expert interviews with leading researchers in the field.",
      findings: "Quantum error correction techniques show a 30% improvement over traditional methods. New hybrid quantum-classical algorithms demonstrate potential for solving complex optimization problems that are intractable for classical computers.",
      tasks: [
        { id: 1, title: "Literature Collection", status: "Completed", completed: true, hours: 16 },
        { id: 2, title: "Data Analysis", status: "Completed", completed: true, hours: 24 },
        { id: 3, title: "Peer Review", status: "Completed", completed: true, hours: 12 },
        { id: 4, title: "Final Revisions", status: "Completed", completed: true, hours: 8 }
      ],
      collaborators: [
        { name: "Dr. Alex Thompson", role: "Co-Author", avatar: "AT" },
        { name: "Dr. James Wilson", role: "Research Assistant", avatar: "JW" }
      ]
    },
    {
      id: 2,
      title: "Machine Learning Model Analysis",
      author: "Dr. David Miller",
      department: "Computer Science",
      date: "Aug 22, 2025",
      status: "under-review",
      type: "Technical Analysis",
      pages: 18,
      citations: 8,
      abstract: "Analysis of machine learning model performance across different dataset preprocessing techniques. The study identifies data leakage issues in common preprocessing pipelines and proposes solutions to mitigate these problems.",
      methodology: "Comparative analysis of 5 popular ML models across 12 datasets with different preprocessing techniques. Evaluation metrics include accuracy, precision, recall, and F1-score.",
      findings: "Data leakage occurs in 40% of common preprocessing pipelines, leading to over-optimistic performance estimates. The proposed mitigation techniques reduce this leakage by 85% while maintaining model performance.",
      tasks: [
        { id: 1, title: "Dataset Preparation", status: "Completed", completed: true, hours: 20 },
        { id: 2, title: "Model Training", status: "Completed", completed: true, hours: 32 },
        { id: 3, title: "Results Analysis", status: "In Progress", completed: false, hours: 18 },
        { id: 4, title: "Paper Writing", status: "Pending", completed: false, hours: 0 }
      ],
      collaborators: [
        { name: "Dr. Emily Chen", role: "Data Scientist", avatar: "EC" },
        { name: "Dr. Robert Kim", role: "ML Engineer", avatar: "RK" }
      ]
    },
    {
      id: 3,
      title: "Neural Network Optimization Techniques",
      author: "Dr. Michael Brown",
      department: "Machine Learning",
      date: "Aug 20, 2025",
      status: "published",
      type: "Research Paper",
      pages: 32,
      citations: 15,
      abstract: "This paper presents novel optimization techniques for deep neural networks that improve training efficiency and model performance. The methods are evaluated across multiple architectures and datasets.",
      methodology: "Experimental evaluation of optimization techniques across 8 neural network architectures and 15 benchmark datasets. Performance metrics include training time, inference speed, and accuracy.",
      findings: "The proposed optimization techniques reduce training time by up to 40% while improving model accuracy by 2-5% across different architectures. The methods are particularly effective for transformer-based models.",
      tasks: [
        { id: 1, title: "Algorithm Development", status: "Completed", completed: true, hours: 40 },
        { id: 2, title: "Experimental Setup", status: "Completed", completed: true, hours: 24 },
        { id: 3, title: "Performance Evaluation", status: "Completed", completed: true, hours: 36 },
        { id: 4, title: "Paper Submission", status: "Completed", completed: true, hours: 16 }
      ],
      collaborators: [
        { name: "Dr. Lisa Wang", role: "Co-Author", avatar: "LW" },
        { name: "Dr. Brian Smith", role: "Research Assistant", avatar: "BS" }
      ]
    },
    {
      id: 4,
      title: "Data Privacy Compliance Framework",
      author: "Dr. Emily Johnson",
      department: "Data Science",
      date: "Aug 18, 2025",
      status: "draft",
      type: "Framework",
      pages: 22,
      citations: 5,
      abstract: "A comprehensive framework for ensuring data privacy compliance in machine learning projects. The framework addresses GDPR, CCPA, and other regulatory requirements while maintaining model utility.",
      methodology: "Analysis of privacy regulations, development of compliance checkpoints, and validation through case studies with 3 enterprise organizations.",
      findings: "The framework reduces compliance risks by 75% while maintaining 95% of model performance. Organizations using the framework report 40% reduction in compliance-related delays.",
      tasks: [
        { id: 1, title: "Regulatory Research", status: "Completed", completed: true, hours: 28 },
        { id: 2, title: "Framework Design", status: "Completed", completed: true, hours: 32 },
        { id: 3, title: "Case Studies", status: "In Progress", completed: false, hours: 20 },
        { id: 4, title: "Documentation", status: "Pending", completed: false, hours: 0 }
      ],
      collaborators: [
        { name: "Dr. Amanda Lee", role: "Legal Advisor", avatar: "AL" },
        { name: "Dr. Kevin Zhang", role: "Privacy Expert", avatar: "KZ" }
      ]
    }
  ]

  // Discussion threads from researchers
  const discussionThreads: DiscussionThread[] = [
    {
      id: 1,
      author: { name: "Dr. Sarah Chen", avatar: "SC" },
      message: "I've completed the initial analysis of quantum computing algorithms. The error correction methodology shows promising results with a 30% improvement over traditional methods.",
      timestamp: "2 hours ago",
      ticketId: "#2845",
      ticketTitle: "Quantum Computing Review",
      replies: [
        {
          id: 1,
          author: { name: "Dr. Alex Thompson", avatar: "AT" },
          message: "Great work Sarah! Have you compared these results with the latest IBM research paper?",
          timestamp: "1 hour ago"
        }
      ]
    },
    {
      id: 2,
      author: { name: "Dr. David Miller", avatar: "DM" },
      message: "Need feedback on the machine learning dataset analysis. The preprocessing pipeline seems to be causing some data leakage issues.",
      timestamp: "4 hours ago",
      ticketId: "#2839",
      ticketTitle: "Machine Learning Dataset Analysis",
      replies: []
    },
    {
      id: 3,
      author: { name: "Dr. Michael Brown", avatar: "MB" },
      message: "The neural network architecture review is complete. Found several optimization opportunities that could improve performance by up to 15%.",
      timestamp: "1 day ago",
      ticketId: "#2832",
      ticketTitle: "Neural Network Architecture Review",
      replies: [
        {
          id: 2,
          author: { name: "Dr. Sarah Chen", avatar: "SC" },
          message: "Excellent findings! Could you share the specific architecture changes you recommend?",
          timestamp: "12 hours ago"
        },
        {
          id: 3,
          author: { name: "Dr. Emily Johnson", avatar: "EJ" },
          message: "I'd like to apply these optimizations to our current projects. When will the detailed report be available?",
          timestamp: "8 hours ago"
        }
      ]
    }
  ]

  const dateRanges = [
    { value: "last-7-days", label: "Last 7 Days" },
    { value: "last-30-days", label: "Last 30 Days" },
    { value: "last-90-days", label: "Last 90 Days" },
    { value: "this-year", label: "This Year" }
  ]

  const reportTypes: ReportType[] = [
    { value: "all", label: "All Types", icon: FileText },
    { value: "research", label: "Research Papers", icon: FileText },
    { value: "reviews", label: "Literature Reviews", icon: BookOpen },
    { value: "analysis", label: "Technical Analysis", icon: ClipboardCheck },
    { value: "frameworks", label: "Frameworks", icon: FileBarChart }
  ]

  const departments = [
    { value: "all", label: "All Departments" },
    { value: "AI Research", label: "AI Research" },
    { value: "Computer Science", label: "Computer Science" },
    { value: "Data Science", label: "Data Science" },
    { value: "Machine Learning", label: "Machine Learning" }
  ]

  const statusOptions = [
    { value: "all", label: "All Status" },
    { value: "published", label: "Published" },
    { value: "under-review", label: "Under Review" },
    { value: "draft", label: "Draft" }
  ]

  // Filter reports based on all criteria
  const filteredReports = useMemo(() => {
    return professionalReports.filter(report => {
      const matchesSearch = searchQuery === "" || 
        report.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        report.author.toLowerCase().includes(searchQuery.toLowerCase()) ||
        report.department.toLowerCase().includes(searchQuery.toLowerCase())
      
      const matchesType = reportType === "all" || 
        report.type.toLowerCase().includes(reportType.toLowerCase())
      
      const matchesDepartment = departmentFilter === "all" || 
        report.department === departmentFilter
      
      const matchesStatus = statusFilter === "all" || 
        report.status.toLowerCase() === statusFilter.toLowerCase()
      
      return matchesSearch && matchesType && matchesDepartment && matchesStatus
    })
  }, [searchQuery, reportType, departmentFilter, statusFilter])

  const handleSendMessage = () => {
    if (newMessage.trim()) {
      // Add the message to the messages state
      const newMsg = {
        id: messages.length + 1,
        text: newMessage,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        author: "You"
      }
      setMessages([...messages, newMsg])
      setNewMessage("")
    }
  }

  const handleSendReply = () => {
    if (replyText.trim() && replyingTo !== null) {
      // In a real app, this would be added to the specific thread
      const newReply = {
        id: messages.length + 1,
        text: replyText,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        author: "You"
      }
      setMessages([...messages, newReply])
      setReplyText("")
      setReplyingTo(null)
    }
  }

  const exportReport = (format: string) => {
    console.log(`Exporting report in ${format} format`)
  }

  const getStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case "published":
        return "bg-green-100 text-green-800 border-green-200"
      case "under review":
      case "under-review":
        return "bg-yellow-100 text-yellow-800 border-yellow-200"
      case "draft":
        return "bg-gray-100 text-gray-800 border-gray-200"
      default:
        return "bg-gray-100 text-gray-800 border-gray-200"
    }
  }

  const handleViewReport = (report: ResearchReport) => {
    setSelectedReport(report)
    setIsReportModalOpen(true)
  }

  const handleStartReply = (threadId: number) => {
    setReplyingTo(threadId)
    setReplyText("")
  }

  const handleCancelReply = () => {
    setReplyingTo(null)
    setReplyText("")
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
              { href: "/admin-dashboard", icon: Home, label: "Dashboard" },
              { href: "/ticket-management", icon: FolderOpen, label: "Ticket Management" },
              { href: "/reviewer-management", icon: Users, label: "Reviewer Management" },
              { href: "/task-templates", icon: Database, label: "Task Templates" },
                { href: "/analytics-page", icon: Activity, label: "Analytics" },
              { href: "/reports", icon: FileText, label: "Reports", active: true },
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
              <h1 className="text-2xl font-semibold text-[#1f2937]">Reports</h1>
              <p className="text-[#6b7280]">Research papers and technical reports from our team</p>
            </div>
            <div className="flex items-center gap-4">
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
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-4">
              <div className="flex-1">
                <Input
                  placeholder="Search reports by title, author, or department..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="max-w-md"
                />
              </div>
              
              <Select value={dateRange} onValueChange={setDateRange}>
                <SelectTrigger className="w-40">
                  <SelectValue placeholder="Date Range" />
                </SelectTrigger>
                <SelectContent>
                  {dateRanges.map((range) => (
                    <SelectItem key={range.value} value={range.value}>{range.label}</SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <Select value={reportType} onValueChange={setReportType}>
                <SelectTrigger className="w-48">
                  <SelectValue placeholder="Report Type" />
                </SelectTrigger>
                <SelectContent>
                  {reportTypes.map((type) => (
                    <SelectItem key={type.value} value={type.value}>
                      <div className="flex items-center gap-2">
                        <type.icon className="w-4 h-4" />
                        {type.label}
                      </div>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <Select value={departmentFilter} onValueChange={setDepartmentFilter}>
                <SelectTrigger className="w-48">
                  <SelectValue placeholder="Department" />
                </SelectTrigger>
                <SelectContent>
                  {departments.map((dept) => (
                    <SelectItem key={dept.value} value={dept.value}>{dept.label}</SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="w-40">
                  <SelectValue placeholder="Status" />
                </SelectTrigger>
                <SelectContent>
                  {statusOptions.map((status) => (
                    <SelectItem key={status.value} value={status.value}>{status.label}</SelectItem>
                  ))}
                </SelectContent>
              </Select>

                <Button 
                variant="outline" 
                className="flex items-center gap-2"
                onClick={() => {
                  setDateRange("last-30-days")
                  setReportType("all")
                  setDepartmentFilter("all")
                  setStatusFilter("all")
                  setSearchQuery("")
                }}
              >
                <X className="w-4 h-4 hover:text-red-500" />
                Clear Filters
              </Button>
            </div>

            <div className="flex items-center justify-between">
              <div className="text-sm text-[#6b7280]">
                Showing {filteredReports.length} of {professionalReports.length} reports
              </div>
            </div>
          </div>
        </div>

        {/* Reports Content */}
        <div className="flex-1 p-6 overflow-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Professional Reports Section */}
            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center justify-between">
                    <span className="flex items-center gap-2">
                      <FileCheck className="w-5 h-5" />
                      Research Reports ({filteredReports.length})
                    </span>
                    <Badge variant="outline" className="bg-blue-50 text-blue-700">
                      {dateRanges.find(r => r.value === dateRange)?.label}
                    </Badge>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {filteredReports.length > 0 ? (
                      filteredReports.map((report) => (
                        <Card key={report.id} className="border border-[#e5e7eb] hover:border-[#2563eb] transition-colors">
                          <CardContent className="p-4">
                            <div className="space-y-3">
                              <div className="flex items-start justify-between">
                                <div className="flex-1">
                                  <h3 className="font-semibold text-[#1f2937]">{report.title}</h3>
                                  <p className="text-sm text-[#6b7280]">by {report.author}</p>
                                </div>
                                <Badge variant="outline" className={getStatusColor(report.status)}>
                                  {report.status}
                                </Badge>
                              </div>
                              
                              <div className="flex items-center justify-between text-sm text-[#6b7280]">
                                <span>{report.department}</span>
                                <span>{report.date}</span>
                              </div>

                              <div className="flex items-center justify-between">
                                <Badge variant="outline" className="bg-gray-50 text-gray-700">
                                  {report.type}
                                </Badge>
                                <div className="flex items-center gap-4 text-xs text-[#6b7280]">
                                  <span>{report.pages} pages</span>
                                  <span>{report.citations} citations</span>
                                </div>
                              </div>

                              <div className="flex items-center gap-2 pt-2">
                                <Button 
                                  size="sm" 
                                  variant="outline" 
                                  className="flex-1"
                                  onClick={() => handleViewReport(report)}
                                >
                                  <Eye className="w-4 h-4 mr-2" />
                                  View Details
                                </Button>
                                <Button size="sm" variant="outline" className="flex-1">
                                  <Download className="w-4 h-4 mr-2" />
                                  Download
                                </Button>
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      ))
                    ) : (
                      <div className="text-center py-8 text-[#6b7280]">
                        <FileText className="w-12 h-12 mx-auto mb-4 text-gray-400" />
                        <p>No reports found matching your criteria</p>
                        <p className="text-sm mt-2">Try adjusting your filters or search query</p>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Discussion Threads Section */}
            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <MessageSquare className="w-5 h-5" />
                    Research Discussions
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {discussionThreads.map((thread) => (
                      <div key={thread.id} className="p-4 bg-white rounded-lg border border-[#e5e7eb]">
                        <div className="flex items-start space-x-3">
                          <Avatar>
                            <AvatarFallback className="bg-[#8b5cf6] text-white">
                              {thread.author.avatar}
                            </AvatarFallback>
                          </Avatar>
                          <div className="flex-1">
                            <div className="flex items-center justify-between">
                              <p className="font-medium text-[#374151]">{thread.author.name}</p>
                              <span className="text-sm text-[#6b7280]">{thread.timestamp}</span>
                            </div>
                            <div className="mb-2">
                              <Badge variant="outline" className="text-xs bg-blue-50 text-blue-700">
                                {thread.ticketId}: {thread.ticketTitle}
                              </Badge>
                            </div>
                            <p className="text-[#374151] mt-2">{thread.message}</p>
                            
                            <div className="flex items-center gap-2 mt-3">
                              <Button 
                                variant="ghost" 
                                size="sm" 
                                className="h-8 px-2 text-xs"
                                onClick={() => handleStartReply(thread.id)}
                              >
                                <Reply className="w-3 h-3 mr-1" />
                                Reply
                              </Button>
                              <Button variant="ghost" size="sm" className="h-8 px-2 text-xs">
                                <ThumbsUp className="w-3 h-3 mr-1" />
                                Like
                              </Button>
                            </div>
                            
                            {replyingTo === thread.id && (
                              <div className="mt-3 p-3 bg-gray-50 rounded-md">
                                <Textarea
                                  placeholder="Type your reply..."
                                  value={replyText}
                                  onChange={(e) => setReplyText(e.target.value)}
                                  className="mb-2"
                                />
                                <div className="flex justify-end gap-2">
                                  <Button variant="outline" size="sm" onClick={handleCancelReply}>
                                    Cancel
                                  </Button>
                                  <Button size="sm" onClick={handleSendReply}>
                                    Send Reply
                                  </Button>
                                </div>
                              </div>
                            )}
                            
                            {thread.replies.length > 0 && (
                              <div className="mt-3 pl-4 border-l-2 border-[#e5e7eb]">
                                {thread.replies.map((reply) => (
                                  <div key={reply.id} className="py-3">
                                    <div className="flex items-start space-x-3">
                                      <Avatar className="h-6 w-6">
                                        <AvatarFallback className="bg-[#10b981] text-white text-xs">
                                          {reply.author.avatar}
                                        </AvatarFallback>
                                      </Avatar>
                                      <div className="flex-1">
                                        <div className="flex items-center justify-between">
                                          <p className="font-medium text-[#374151] text-sm">{reply.author.name}</p>
                                          <span className="text-xs text-[#6b7280]">{reply.timestamp}</span>
                                        </div>
                                        <p className="text-[#374151] text-sm mt-1">{reply.message}</p>
                                      </div>
                                    </div>
                                  </div>
                                ))}
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    ))}

                    {/* Display user messages */}
                    {messages.map((msg) => (
                      <div key={msg.id} className="p-4 bg-blue-50 rounded-lg border border-blue-200">
                        <div className="flex items-start space-x-3">
                          <Avatar>
                            <AvatarFallback className="bg-[#2563eb] text-white">KS</AvatarFallback>
                          </Avatar>
                          <div className="flex-1">
                            <div className="flex items-center justify-between">
                              <p className="font-medium text-[#374151]">{msg.author}</p>
                              <span className="text-sm text-[#6b7280]">{msg.timestamp}</span>
                            </div>
                            <p className="text-[#374151] mt-2">{msg.text}</p>
                          </div>
                        </div>
                      </div>
                    ))}

                    <div className="flex space-x-2">
                      <Input
                        placeholder="Add a comment or question..."
                        value={newMessage}
                        onChange={(e) => setNewMessage(e.target.value)}
                        onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                      />
                      <Button onClick={handleSendMessage}>
                        <Send className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>

      {/* Report Detail Modal */}
      <Dialog open={isReportModalOpen} onOpenChange={setIsReportModalOpen}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
          {selectedReport && (
            <>
              <DialogHeader>
                <DialogTitle className="text-2xl flex items-center gap-2">
                  <FileText className="w-6 h-6" />
                  {selectedReport.title}
                </DialogTitle>
                <DialogDescription>
                  Detailed view of research report and associated tasks
                </DialogDescription>
              </DialogHeader>

              <div className="space-y-6 py-4">
                {/* Report Metadata */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <p className="text-sm text-[#6b7280]">Author</p>
                    <p className="font-medium">{selectedReport.author}</p>
                  </div>
                  <div className="space-y-2">
                    <p className="text-sm text-[#6b7280]">Department</p>
                    <p className="font-medium">{selectedReport.department}</p>
                  </div>
                  <div className="space-y-2">
                    <p className="text-sm text-[#6b7280]">Publication Date</p>
                    <p className="font-medium">{selectedReport.date}</p>
                  </div>
                  <div className="space-y-2">
                    <p className="text-sm text-[#6b7280]">Status</p>
                    <Badge variant="outline" className={getStatusColor(selectedReport.status)}>
                      {selectedReport.status}
                    </Badge>
                  </div>
                  <div className="space-y-2">
                    <p className="text-sm text-[#6b7280]">Type</p>
                    <p className="font-medium">{selectedReport.type}</p>
                  </div>
                  <div className="space-y-2">
                    <p className="text-sm text-[#6b7280]">Pages/Citations</p>
                    <p className="font-medium">{selectedReport.pages} pages, {selectedReport.citations} citations</p>
                  </div>
                </div>

                <Separator />

                {/* Abstract */}
                <div>
                  <h3 className="font-semibold mb-2 flex items-center gap-2">
                    <FileCode className="w-4 h-4" />
                    Abstract
                  </h3>
                  <p className="text-sm text-[#6b7280] bg-gray-50 p-4 rounded-md">
                    {selectedReport.abstract}
                  </p>
                </div>

                {/* Methodology */}
                <div>
                  <h3 className="font-semibold mb-2 flex items-center gap-2">
                    <BarChart className="w-4 h-4" />
                    Methodology
                  </h3>
                  <p className="text-sm text-[#6b7280] bg-gray-50 p-4 rounded-md">
                    {selectedReport.methodology}
                  </p>
                </div>

                {/* Key Findings */}
                <div>
                  <h3 className="font-semibold mb-2 flex items-center gap-2">
                    <CheckCircle className="w-4 h-4" />
                    Key Findings
                  </h3>
                  <p className="text-sm text-[#6b7280] bg-gray-50 p-4 rounded-md">
                    {selectedReport.findings}
                  </p>
                </div>

                <Separator />

                {/* Tasks */}
                <div>
                  <h3 className="font-semibold mb-4 flex items-center gap-2">
                    <ClipboardCheck className="w-4 h-4" />
                    Research Tasks
                  </h3>
                  <div className="space-y-3">
                    {selectedReport.tasks.map((task) => (
                      <div key={task.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-md">
                        <div className="flex items-center gap-3">
                          {task.completed ? (
                            <CheckCircle className="w-4 h-4 text-green-500" />
                          ) : (
                            <Clock className="w-4 h-4 text-yellow-500" />
                          )}
                          <span className={task.completed ? "text-gray-600 line-through" : "font-medium"}>
                            {task.title}
                          </span>
                        </div>
                        <div className="flex items-center gap-4 text-sm text-[#6b7280]">
                          <Badge variant="outline" className={
                            task.status === "Completed" ? "bg-green-100 text-green-800" :
                            task.status === "In Progress" ? "bg-yellow-100 text-yellow-800" :
                            "bg-gray-100 text-gray-800"
                          }>
                            {task.status}
                          </Badge>
                          <span>{task.hours}h</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <Separator />

                {/* Collaborators */}
                <div>
                  <h3 className="font-semibold mb-4 flex items-center gap-2">
                    <Users className="w-4 h-4" />
                    Collaborators
                  </h3>
                  <div className="grid grid-cols-2 gap-3">
                    {selectedReport.collaborators.map((collab, index) => (
                      <div key={index} className="flex items-center gap-3 p-3 bg-gray-50 rounded-md">
                        <Avatar>
                          <AvatarFallback className="bg-[#8b5cf6] text-white">
                            {collab.avatar}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="font-medium">{collab.name}</p>
                          <p className="text-sm text-[#6b7280]">{collab.role}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <DialogFooter className="flex gap-2">
                <Button variant="outline" onClick={() => setIsReportModalOpen(false)}>
                  Close
                </Button>
                <Button className="flex items-center gap-2">
                  <Download className="w-4 h-4" />
                  Download Full Report
                </Button>
              </DialogFooter>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  )
}