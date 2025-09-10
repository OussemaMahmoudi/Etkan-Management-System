"use client"
import { useState, useMemo } from "react"
import {
  ArrowLeft,
  Search,
  Settings,
  HelpCircle,
  BarChart3,
  Calendar,
  FileText,
  Users,
  Database,
  FolderOpen,
  Menu,
  X,
  ChevronDown,
  Activity,
  Home,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

// Define types for the data
type DayData = { day: string; aiGenerated: number; custom: number; }
type WeekData = { week: string; aiGenerated: number; custom: number; }
type MonthData = { month: string; aiGenerated: number; custom: number; }
type TicketDistributionData = DayData | WeekData | MonthData

export function AdminDashboard() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true)
  const [activePeriod, setActivePeriod] = useState("This Month")
  const [timeRange, setTimeRange] = useState("this-month")
  
  // Sample data for different time periods
  const systemMetricsData = {
    "this-week": {
      totalTickets: { value: 42, change: 8, ai: 28, custom: 14 },
      activeResearchers: { value: 28, change: 2, available: 22, paused: 6 },
      slaCompliance: { value: 89, change: -3, atRisk: 5 },
      avgCompletionTime: { value: 12.5, change: 0.8, ai: 11.2, custom: 15.1 },
    },
    "this-month": {
      totalTickets: { value: 147, change: 12, ai: 98, custom: 49 },
      activeResearchers: { value: 32, change: 3, available: 24, paused: 8 },
      slaCompliance: { value: 92, change: -2, atRisk: 7 },
      avgCompletionTime: { value: 14.2, change: 1.5, ai: 12.8, custom: 17.3 },
    },
    "all-time": {
      totalTickets: { value: 1250, change: 15, ai: 850, custom: 400 },
      activeResearchers: { value: 45, change: 5, available: 36, paused: 9 },
      slaCompliance: { value: 94, change: 1, atRisk: 12 },
      avgCompletionTime: { value: 15.8, change: 2.1, ai: 13.5, custom: 18.9 },
    }
  }

  const ticketDistributionData: Record<string, TicketDistributionData[]> = {
    "this-week": [
      { day: "Mon", aiGenerated: 8, custom: 4 },
      { day: "Tue", aiGenerated: 10, custom: 5 },
      { day: "Wed", aiGenerated: 12, custom: 6 },
      { day: "Thu", aiGenerated: 9, custom: 5 },
      { day: "Fri", aiGenerated: 11, custom: 6 },
      { day: "Sat", aiGenerated: 7, custom: 3 },
      { day: "Sun", aiGenerated: 6, custom: 2 },
    ],
    "this-month": [
      { week: "Week 1", aiGenerated: 25, custom: 15 },
      { week: "Week 2", aiGenerated: 30, custom: 18 },
      { week: "Week 3", aiGenerated: 28, custom: 20 },
      { week: "Week 4", aiGenerated: 35, custom: 22 },
    ],
    "all-time": [
      { month: "Jan", aiGenerated: 120, custom: 60 },
      { month: "Feb", aiGenerated: 135, custom: 65 },
      { month: "Mar", aiGenerated: 150, custom: 70 },
      { month: "Apr", aiGenerated: 140, custom: 68 },
      { month: "May", aiGenerated: 160, custom: 75 },
      { month: "Jun", aiGenerated: 145, custom: 62 },
    ]
  }

  const statusDistributionData = {
    "this-week": [
      { status: "In Progress", count: 18, percentage: 43, color: "#2563eb" },
      { status: "Completed", count: 15, percentage: 36, color: "#22c55e" },
      { status: "Pending Review", count: 7, percentage: 17, color: "#f59e0b" },
      { status: "Overdue", count: 2, percentage: 4, color: "#ef4444" },
    ],
    "this-month": [
      { status: "In Progress", count: 68, percentage: 46, color: "#2563eb" },
      { status: "Completed", count: 52, percentage: 35, color: "#22c55e" },
      { status: "Pending Review", count: 22, percentage: 15, color: "#f59e0b" },
      { status: "Overdue", count: 5, percentage: 4, color: "#ef4444" },
    ],
    "all-time": [
      { status: "In Progress", count: 450, percentage: 36, color: "#2563eb" },
      { status: "Completed", count: 650, percentage: 52, color: "#22c55e" },
      { status: "Pending Review", count: 120, percentage: 10, color: "#f59e0b" },
      { status: "Overdue", count: 30, percentage: 2, color: "#ef4444" },
    ]
  }

  // Get current metrics based on selected time range
  const systemMetrics = systemMetricsData[timeRange as keyof typeof systemMetricsData];
  const ticketDistribution = ticketDistributionData[timeRange as keyof typeof ticketDistributionData];
  const statusDistribution = statusDistributionData[timeRange as keyof typeof statusDistributionData];

  // Calculate max height for chart bars
  const maxBarHeight = useMemo(() => {
    const maxValue = Math.max(...ticketDistribution.map(item => item.aiGenerated + item.custom));
    return maxValue;
  }, [ticketDistribution]);

  // Handle period change (for the buttons)
  const handlePeriodChange = (period: string) => {
    setActivePeriod(period);
    // Map button labels to time range values
    const periodMap: { [key: string]: string } = {
      "This Week": "this-week",
      "This Month": "this-month",
      "All Time": "all-time"
    };
    setTimeRange(periodMap[period]);
  };

  // Helper function to get the label for each data point
  const getDataLabel = (data: TicketDistributionData): string => {
    if ('day' in data) return data.day;
    if ('week' in data) return data.week;
    if ('month' in data) return data.month;
    return '';
  };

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
              { href: "/admin-dashboard", icon: Home, label: "Dashboard", active: true },
              { href: "/ticket-management", icon: FolderOpen, label: "Ticket Management" },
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
              <h1 className="text-2xl font-semibold text-[#1f2937]">Admin Dashboard</h1>
            </div>
            <div className="flex items-center gap-4">
              <Button variant="outline" className="flex items-center gap-2 bg-transparent">
                <ArrowLeft className="w-4 h-4" />
                Export Report
              </Button>
              <a href="/create-custom-ticket">
                <Button className="bg-[#2563eb] hover:bg-[#1d4ed8] flex items-center gap-2">
                  <span>+</span>
                  Create Custom Ticket
                </Button>
              </a>
              <div className="flex items-center gap-4 ml-4">
                <span className="text-sm text-[#6b7280]">Admin Panel</span>
                <div className="flex items-center gap-2">
                  <Avatar className="w-8 h-8">
                    <AvatarImage src="/admin-user-interface.png" />
                    <AvatarFallback>SJ</AvatarFallback>
                  </Avatar>
                  <a href="/admin-profile" className="text-sm font-medium">Khalil Selmi</a>
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* Key Metrics Cards */}
        <div className="flex-1 p-6 overflow-auto">
          <div className="grid grid-cols-4 gap-6 mb-8">
            {/* Total Active Tickets */}
            <div className="bg-white rounded-lg border border-[#e5e7eb] p-6">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-[#6b7280]">Total Active Tickets</span>
                <FileText className="w-5 h-5 text-[#2563eb]" />
              </div>
              <div className="flex items-end gap-2 mb-3">
                <span className="text-3xl font-bold text-[#1f2937]">{systemMetrics.totalTickets.value}</span>
                <span className={`text-sm font-medium ${systemMetrics.totalTickets.change >= 0 ? 'text-[#22c55e]' : 'text-[#ef4444]'}`}>
                  {systemMetrics.totalTickets.change >= 0 ? '+' : ''}{systemMetrics.totalTickets.change}%
                </span>
              </div>
              <div className="flex items-center gap-4 text-sm">
                <div className="flex items-center gap-1">
                  <div className="w-2 h-2 bg-[#2563eb] rounded-full"></div>
                  <span className="text-[#6b7280]">AI: {systemMetrics.totalTickets.ai}</span>
                </div>
                <div className="flex items-center gap-1">
                  <div className="w-2 h-2 bg-[#22c55e] rounded-full"></div>
                  <span className="text-[#6b7280]">Custom: {systemMetrics.totalTickets.custom}</span>
                </div>
              </div>
            </div>

            {/* Active Researchers */}
            <div className="bg-white rounded-lg border border-[#e5e7eb] p-6">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-[#6b7280]">Active Researchers</span>
                <Users className="w-5 h-5 text-[#2563eb]" />
              </div>
              <div className="flex items-end gap-2 mb-3">
                <span className="text-3xl font-bold text-[#1f2937]">{systemMetrics.activeResearchers.value}</span>
                <span className={`text-sm font-medium ${systemMetrics.activeResearchers.change >= 0 ? 'text-[#22c55e]' : 'text-[#ef4444]'}`}>
                  {systemMetrics.activeResearchers.change >= 0 ? '+' : ''}{systemMetrics.activeResearchers.change}%
                </span>
              </div>
              <div className="flex items-center gap-4 text-sm">
                <div className="flex items-center gap-1">
                  <div className="w-2 h-2 bg-[#22c55e] rounded-full"></div>
                  <span className="text-[#6b7280]">Available: {systemMetrics.activeResearchers.available}</span>
                </div>
                <div className="flex items-center gap-1">
                  <div className="w-2 h-2 bg-[#6b7280] rounded-full"></div>
                  <span className="text-[#6b7280]">Paused: {systemMetrics.activeResearchers.paused}</span>
                </div>
              </div>
            </div>

            {/* SLA Compliance */}
            <div className="bg-white rounded-lg border border-[#e5e7eb] p-6">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-[#6b7280]">SLA Compliance</span>
                <BarChart3 className="w-5 h-5 text-[#2563eb]" />
              </div>
              <div className="flex items-end gap-2 mb-3">
                <span className="text-3xl font-bold text-[#1f2937]">{systemMetrics.slaCompliance.value}%</span>
                <span className={`text-sm font-medium ${systemMetrics.slaCompliance.change >= 0 ? 'text-[#22c55e]' : 'text-[#ef4444]'}`}>
                  {systemMetrics.slaCompliance.change >= 0 ? '+' : ''}{systemMetrics.slaCompliance.change}%
                </span>
              </div>
              <div className="mb-2">
                <Progress value={systemMetrics.slaCompliance.value} className="h-2" />
              </div>
              <span className="text-sm text-[#6b7280]">{systemMetrics.slaCompliance.atRisk} tickets at risk</span>
            </div>

            {/* Average Completion Time */}
            <div className="bg-white rounded-lg border border-[#e5e7eb] p-6">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-[#6b7280]">Avg. Completion Time</span>
                <Calendar className="w-5 h-5 text-[#2563eb]" />
              </div>
              <div className="flex items-end gap-2 mb-3">
                <span className="text-3xl font-bold text-[#1f2937]">{systemMetrics.avgCompletionTime.value}h</span>
                <span className={`text-sm font-medium ${systemMetrics.avgCompletionTime.change >= 0 ? 'text-[#ef4444]' : 'text-[#22c55e]'}`}>
                  {systemMetrics.avgCompletionTime.change >= 0 ? '+' : ''}{systemMetrics.avgCompletionTime.change}h
                </span>
              </div>
              <div className="flex items-center gap-4 text-sm">
                <div className="flex items-center gap-1">
                  <div className="w-2 h-2 bg-[#2563eb] rounded-full"></div>
                  <span className="text-[#6b7280]">AI: {systemMetrics.avgCompletionTime.ai}h</span>
                </div>
                <div className="flex items-center gap-1">
                  <div className="w-2 h-2 bg-[#22c55e] rounded-full"></div>
                  <span className="text-[#6b7280]">Custom: {systemMetrics.avgCompletionTime.custom}h</span>
                </div>
              </div>
            </div>
          </div>

          {/* Charts Section */}
          <div className="grid grid-cols-2 gap-6 mb-8">
            {/* Ticket Distribution Chart */}
            <div className="bg-white rounded-lg border border-[#e5e7eb] p-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-medium text-[#1f2937]">Ticket Distribution</h3>
                <div className="flex gap-2">
                <Select value={timeRange} onValueChange={setTimeRange}>
                  <SelectTrigger className="w-32">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="this-week">This Week</SelectItem>
                    <SelectItem value="this-month">This Month</SelectItem>
                    <SelectItem value="all-time">All Time</SelectItem>
                  </SelectContent>
                </Select>
                </div>
              </div>
              <div className="h-64 flex items-end justify-between gap-4 px-4">
                {ticketDistribution.map((data, index) => (
                  <div key={index} className="flex flex-col items-center gap-2">
                    <div className="flex flex-col items-center gap-1">
                      <div 
                        className="w-8 bg-[#2563eb] rounded-t" 
                        style={{ height: `${(data.aiGenerated / maxBarHeight) * 180}px` }}
                        title={`AI Generated: ${data.aiGenerated}`}
                      ></div>
                      <div 
                        className="w-8 bg-[#22c55e] rounded-t" 
                        style={{ height: `${(data.custom / maxBarHeight) * 180}px` }}
                        title={`Custom: ${data.custom}`}
                      ></div>
                    </div>
                    <span className="text-xs text-[#6b7280]">
                      {getDataLabel(data)}
                    </span>
                  </div>
                ))}
              </div>
              <div className="flex items-center justify-center gap-6 mt-4">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-[#2563eb] rounded"></div>
                  <span className="text-sm text-[#6b7280]">AI Generated Tickets</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-[#22c55e] rounded"></div>
                  <span className="text-sm text-[#6b7280]">Custom Tickets</span>
                </div>
              </div>
            </div>

            {/* Ticket Status Distribution */}
            <div className="bg-white rounded-lg border border-[#e5e7eb] p-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-medium text-[#1f2937]">Ticket Status Distribution</h3>
              </div>
              <div className="flex items-center justify-center mb-6">
                <div className="relative w-48 h-48">
                  {statusDistribution.map((item, index) => {
                    const circumference = 2 * Math.PI * 40;
                    const strokeDasharray = circumference;
                    const strokeDashoffset = circumference - (item.percentage / 100) * circumference;
                    const rotation = index === 0 ? 0 : statusDistribution.slice(0, index).reduce((acc, curr) => acc + (curr.percentage / 100) * 360, 0);
                    
                    return (
                      <div
                        key={index}
                        className="absolute inset-0 rounded-full"
                        style={{
                          border: `20px solid ${item.color}`,
                          borderWidth: "20px",
                          transform: `rotate(${rotation}deg)`,
                          clipPath: index === 0 ? 'none' : `polygon(50% 50%, 50% 0%, 0% 0%, 0% 100%, 50% 100%)`
                        }}
                      ></div>
                    );
                  })}
                  <div className="absolute inset-0 flex items-center justify-center flex-col">
                    <span className="text-3xl font-bold text-[#1f2937]">
                      {statusDistribution.reduce((acc, item) => acc + item.count, 0)}
                    </span>
                    <span className="text-sm text-[#6b7280]">Total Tickets</span>
                  </div>
                </div>
              </div>
              <div className="space-y-3">
                {statusDistribution.map((item, index) => (
                  <div key={index} className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }}></div>
                      <span className="text-sm text-[#6b7280]">{item.status}</span>
                    </div>
                    <span className="text-sm font-medium text-[#1f2937]">
                      {item.count} ({item.percentage}%)
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Bottom Sections */}
          <div className="grid grid-cols-2 gap-6">
            {/* Top Researcher Performance */}
            <div className="bg-white rounded-lg border border-[#e5e7eb] p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-medium text-[#1f2937]">Top Researcher Performance</h3>
                <Button variant="link" className="text-[#2563eb] p-0">
                  View All
                </Button>
              </div>
              <div className="text-sm text-[#6b7280]">Performance data loading...</div>
            </div>

            {/* SLA Warnings */}
            <div className="bg-white rounded-lg border border-[#e5e7eb] p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-medium text-[#1f2937]">SLA Warnings</h3>
                <Badge className="bg-[#f59e0b] text-white">At Risk</Badge>
              </div>
              <div className="text-sm text-[#6b7280]">SLA warning data loading...</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}