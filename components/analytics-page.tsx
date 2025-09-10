"use client"
import { useState, useMemo } from "react"
import {
  BarChart3,
  Users,
  Database,
  FolderOpen,
  FileText,
  Calendar,
  Settings,
  HelpCircle,
  Menu,
  TrendingUp,
  Award,
  Clock,
  CheckCircle,
  XCircle,
  PieChart,
  Activity,
  Target,
  ChevronDown,
  ChevronUp,
  Download,
  Filter,
  X,
  ChevronLeft,
  ChevronRight,
  FileBarChart,
  Home,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Input } from "@/components/ui/input"
import Link from "next/link"

// Define interfaces for type safety
interface ResearcherActivity {
  date: string;
  completed: number;
  accuracy: number;
  avgTime: string;
}

interface Researcher {
  id: number;
  name: string;
  position: string;
  specialization: string;
  department: string;
  activities: ResearcherActivity[];
}

interface Department {
  department: string;
  researchers: number;
  tickets: number;
  completedTickets: number;
  completion: string;
}

interface ChartData {
  slaCompliance: number[];
  accuracyRate: number[];
  responseTime: number[];
  ticketVolume: number[];
}

interface SystemData {
  totalTickets: number;
  completedTickets: number;
  avgCompletionTime: string;
  satisfactionRate: string;
}

// Mock researcher data with activity history
const allResearcherStats: Researcher[] = [
  {
    id: 1,
    name: "Dr. Emily Chen",
    position: "Senior Researcher",
    specialization: "AI Research",
    department: "AI Research",
    activities: [
      { date: "2025-08-25", completed: 5, accuracy: 98, avgTime: "1.8 days" },
      { date: "2025-07-15", completed: 20, accuracy: 97, avgTime: "1.9 days" },
      { date: "2025-05-10", completed: 50, accuracy: 98, avgTime: "1.7 days" },
      { date: "2024-12-01", completed: 72, accuracy: 99, avgTime: "1.8 days" },
    ]
  },
  {
    id: 2,
    name: "Prof. Marcus Johnson",
    position: "Lead Scientist",
    specialization: "Data Science",
    department: "Data Science",
    activities: [
      { date: "2025-08-24", completed: 4, accuracy: 96, avgTime: "2.1 days" },
      { date: "2025-07-10", completed: 18, accuracy: 95, avgTime: "2.2 days" },
      { date: "2025-04-15", completed: 45, accuracy: 96, avgTime: "2.0 days" },
      { date: "2024-11-01", completed: 65, accuracy: 97, avgTime: "2.1 days" },
    ]
  },
  {
    id: 3,
    name: "Dr. Sophia Williams",
    position: "Research Director",
    specialization: "AI Research",
    department: "AI Research",
    activities: [
      { date: "2025-08-23", completed: 6, accuracy: 99, avgTime: "1.9 days" },
      { date: "2025-07-05", completed: 22, accuracy: 98, avgTime: "1.8 days" },
      { date: "2025-04-01", completed: 48, accuracy: 99, avgTime: "1.9 days" },
      { date: "2024-10-01", completed: 70, accuracy: 98, avgTime: "1.7 days" },
    ]
  },
  {
    id: 4,
    name: "Dr. James Rodriguez",
    position: "Senior Analyst",
    specialization: "Technical Writing",
    department: "Technical Writing",
    activities: [
      { date: "2025-08-22", completed: 3, accuracy: 95, avgTime: "2.4 days" },
      { date: "2025-07-01", completed: 15, accuracy: 94, avgTime: "2.5 days" },
      { date: "2025-03-15", completed: 40, accuracy: 95, avgTime: "2.3 days" },
      { date: "2024-09-01", completed: 61, accuracy: 96, avgTime: "2.4 days" },
    ]
  },
  {
    id: 5,
    name: "Dr. Lisa Zhang",
    position: "Research Fellow",
    specialization: "Medicine",
    department: "Medicine",
    activities: [
      { date: "2025-08-20", completed: 4, accuracy: 97, avgTime: "2.2 days" },
      { date: "2025-06-25", completed: 16, accuracy: 96, avgTime: "2.3 days" },
      { date: "2025-02-10", completed: 35, accuracy: 97, avgTime: "2.1 days" },
      { date: "2024-08-01", completed: 53, accuracy: 98, avgTime: "2.2 days" },
    ]
  },
  {
    id: 6,
    name: "Dr. Michael Brown",
    position: "Data Scientist",
    specialization: "Data Science",
    department: "Data Science",
    activities: [
      { date: "2025-08-18", completed: 3, accuracy: 94, avgTime: "2.5 days" },
      { date: "2025-06-15", completed: 14, accuracy: 93, avgTime: "2.6 days" },
      { date: "2025-01-15", completed: 30, accuracy: 94, avgTime: "2.4 days" },
      { date: "2024-07-01", completed: 50, accuracy: 95, avgTime: "2.5 days" },
    ]
  },
  {
    id: 7,
    name: "Dr. Sarah Wilson",
    position: "AI Specialist",
    specialization: "AI Research",
    department: "AI Research",
    activities: [
      { date: "2025-08-15", completed: 4, accuracy: 98, avgTime: "1.7 days" },
      { date: "2025-06-10", completed: 15, accuracy: 97, avgTime: "1.8 days" },
      { date: "2025-01-01", completed: 32, accuracy: 98, avgTime: "1.7 days" },
      { date: "2024-06-01", completed: 45, accuracy: 99, avgTime: "1.6 days" },
    ]
  },
  {
    id: 8,
    name: "Dr. Robert Taylor",
    position: "Medical Researcher",
    specialization: "Medicine",
    department: "Medicine",
    activities: [
      { date: "2025-08-10", completed: 2, accuracy: 93, avgTime: "2.6 days" },
      { date: "2025-06-05", completed: 12, accuracy: 92, avgTime: "2.7 days" },
      { date: "2024-12-15", completed: 25, accuracy: 93, avgTime: "2.5 days" },
      { date: "2024-05-01", completed: 40, accuracy: 94, avgTime: "2.6 days" },
    ]
  }
]

// Chart data for different time ranges (ticketVolume represents total tickets for the period)
const chartData: Record<string, ChartData> = {
  "7-days": {
    slaCompliance: [95, 96, 97, 95, 96, 97, 98],
    accuracyRate: [94, 95, 96, 95, 96, 97, 97],
    responseTime: [4.5, 4.4, 4.3, 4.3, 4.2, 4.2, 4.1],
    ticketVolume: [40, 42, 38, 45, 43, 41, 39] // Total: 288 tickets
  },
  "30-days": {
    slaCompliance: [92, 94, 93, 95, 96, 97, 95, 96, 97, 96, 97, 98, 97, 96, 97, 98, 97, 96, 97, 98, 97, 96, 97, 98, 97, 96, 97, 98, 97, 98],
    accuracyRate: [90, 92, 91, 93, 94, 95, 94, 95, 96, 95, 96, 97, 96, 95, 96, 97, 96, 95, 96, 97, 96, 95, 96, 97, 96, 95, 96, 97, 96, 97],
    responseTime: [6.2, 5.8, 5.5, 5.2, 4.9, 4.7, 4.5, 4.4, 4.3, 4.3, 4.2, 4.2, 4.3, 4.2, 4.1, 4.2, 4.1, 4.0, 4.1, 4.0, 4.1, 4.0, 4.1, 4.0, 4.1, 4.0, 4.1, 4.0, 4.1, 4.0],
    ticketVolume: [
      40, 38, 42, 39, 41, 43, 40, 44, 38, 42, 
      41, 39, 43, 40, 38, 44, 42, 41, 39, 43, 
      40, 38, 42, 41, 39, 43, 40, 38, 44, 42
    ] // Total: 1224 tickets
  },
  "90-days": {
    slaCompliance: Array.from({length: 90}, (_, i) => 90 + Math.round(Math.random() * 8)),
    accuracyRate: Array.from({length: 90}, (_, i) => 88 + Math.round(Math.random() * 10)),
    responseTime: Array.from({length: 90}, (_, i) => 3.5 + (Math.random() * 3)).map(n => parseFloat(n.toFixed(1))),
    ticketVolume: [
      40, 38, 42, 39, 41, 43, 40, 44, 38, 42, 
      41, 39, 43, 40, 38, 44, 42, 41, 39, 43, 
      40, 38, 42, 41, 39, 43, 40, 38, 44, 42,
      39, 41, 43, 40, 38, 42, 39, 41, 43, 40,
      44, 38, 42, 41, 39, 43, 40, 38, 44, 42,
      41, 39, 43, 40, 38, 42, 39, 41, 43, 40,
      38, 44, 42, 41, 39, 43, 40, 38, 44, 42,
      41, 39, 43, 40, 38, 42, 39, 41, 43, 40,
      38, 44, 42, 41, 39, 43, 40, 38, 44, 42
    ] // Total: 3609 tickets
  },
  "year": {
    slaCompliance: [92, 94, 93, 95, 96, 97, 95, 96, 97, 96, 97, 98],
    accuracyRate: [90, 92, 91, 93, 94, 95, 94, 95, 96, 95, 96, 97],
    responseTime: [6.2, 5.8, 5.5, 5.2, 4.9, 4.7, 4.5, 4.4, 4.3, 4.3, 4.2, 4.2],
    ticketVolume: [210, 225, 238, 252, 265, 278, 260, 272, 284, 275, 282, 284] // Total: 3225 tickets
  }
};

// Date ranges for filtering
const getDateRange = (timeRange: string): { startDate: Date; endDate: Date } => {
  const today = new Date();
  const startDate = new Date();
  
  switch(timeRange) {
    case "7-days":
      startDate.setDate(today.getDate() - 7);
      break;
    case "30-days":
      startDate.setDate(today.getDate() - 30);
      break;
    case "90-days":
      startDate.setDate(today.getDate() - 90);
      break;
    case "year":
      startDate.setFullYear(today.getFullYear() - 1);
      break;
    default:
      startDate.setDate(today.getDate() - 30);
  }
  
  return { startDate, endDate: today };
};

// Filter and aggregate data based on time range
const filterDataByTimeRange = (timeRange: string) => {
  const { startDate } = getDateRange(timeRange);
  
  // Filter and aggregate researcher stats
  const filteredResearchers = allResearcherStats.map(researcher => {
    const filteredActivities = researcher.activities.filter(activity => {
      const activityDate = new Date(activity.date);
      return activityDate >= startDate;
    });

    const aggregated = filteredActivities.reduce(
      (acc, activity) => ({
        completed: acc.completed + activity.completed,
        accuracy: acc.accuracy + (activity.accuracy * activity.completed),
        avgTime: acc.avgTime + (parseFloat(activity.avgTime) * activity.completed),
        count: acc.count + activity.completed
      }),
      { completed: 0, accuracy: 0, avgTime: 0, count: 0 }
    );

    return {
      ...researcher,
      completed: aggregated.completed,
      accuracy: aggregated.count > 0 ? Math.round(aggregated.accuracy / aggregated.count) : 0,
      avgTime: aggregated.count > 0 ? `${(aggregated.avgTime / aggregated.count).toFixed(1)} days` : "0 days"
    };
  }).filter(researcher => researcher.completed > 0); // Only include researchers with activity

  // Aggregate department stats
  const departmentStats: Department[] = [];
  const departmentMap = new Map<string, { researchers: Set<number>, tickets: number, completedTickets: number }>();

  filteredResearchers.forEach(researcher => {
    const dept = researcher.department;
    if (!departmentMap.has(dept)) {
      departmentMap.set(dept, { researchers: new Set(), tickets: 0, completedTickets: 0 });
    }
    const deptData = departmentMap.get(dept)!;
    deptData.researchers.add(researcher.id);
    deptData.tickets += researcher.completed;
    deptData.completedTickets += researcher.completed;
  });

  departmentMap.forEach((data, dept) => {
    departmentStats.push({
      department: dept,
      researchers: data.researchers.size,
      tickets: data.tickets,
      completedTickets: data.completedTickets,
      completion: data.tickets > 0 ? `${Math.round((data.completedTickets / data.tickets) * 100)}%` : "0%"
    });
  });

  // Get metrics for the time range
  const metrics = chartData[timeRange as keyof typeof chartData] || chartData["30-days"];

  // Aggregate system data
  const totalTickets = departmentStats.reduce((sum, dept) => sum + dept.tickets, 0);
  const completedTickets = departmentStats.reduce((sum, dept) => sum + dept.completedTickets, 0);
  const avgCompletionTime = filteredResearchers.reduce(
    (acc, r) => acc + parseFloat(r.avgTime) * r.completed,
    0
  ) / (filteredResearchers.reduce((sum, r) => sum + r.completed, 0) || 1);
  const satisfactionRate = metrics.accuracyRate.reduce((sum, val) => sum + val, 0) / (metrics.accuracyRate.length || 1);

  const systemData: SystemData = {
    totalTickets,
    completedTickets,
    avgCompletionTime: isNaN(avgCompletionTime) ? "0 days" : `${avgCompletionTime.toFixed(1)} days`,
    satisfactionRate: `${Math.round(satisfactionRate)}%`
  };

  const filteredData = {
    metrics,
    researchers: filteredResearchers,
    departments: departmentStats,
    systemData
  };

  return filteredData;
};

export default function AnalyticsPage() {
  const [isSidebarOpen, setIsSidebarOpen] = useState<boolean>(true)
  const [timeRange, setTimeRange] = useState<string>("30-days")
  const [departmentFilter, setDepartmentFilter] = useState<string>("all")
  const [researcherSearch, setResearcherSearch] = useState<string>("")
  const [currentPage, setCurrentPage] = useState<number>(1)
  const [rowsPerPage, setRowsPerPage] = useState<number>(5)
  const [showFilters, setShowFilters] = useState<boolean>(false)

  // Get filtered data based on time range
  const filteredData = useMemo(() => {
    return filterDataByTimeRange(timeRange);
  }, [timeRange]);

  // Filter researchers based on search and department
  const filteredResearcherStats = useMemo(() => {
    return filteredData.researchers.filter(researcher => {
      const matchesSearch = researcherSearch === "" || 
        researcher.name.toLowerCase().includes(researcherSearch.toLowerCase()) ||
        researcher.specialization.toLowerCase().includes(researcherSearch.toLowerCase())
      
      const matchesDepartment = departmentFilter === "all" || 
        researcher.department.toLowerCase() === departmentFilter.toLowerCase()
      
      return matchesSearch && matchesDepartment
    })
  }, [filteredData.researchers, researcherSearch, departmentFilter])

  // Pagination for researchers table
  const totalPages = Math.ceil(filteredResearcherStats.length / rowsPerPage)
  const startIndex = (currentPage - 1) * rowsPerPage
  const endIndex = startIndex + rowsPerPage
  const paginatedResearchers = filteredResearcherStats.slice(startIndex, endIndex)

  const handlePageChange = (page: number) => {
    setCurrentPage(page)
  }

  const handleRowsPerPageChange = (value: string) => {
    setRowsPerPage(Number(value))
    setCurrentPage(1)
  }

  const clearFilters = () => {
    setDepartmentFilter("all")
    setResearcherSearch("")
  }

  const handleTimeRangeChange = (value: string) => {
    setTimeRange(value)
    setCurrentPage(1) // Reset to first page when time range changes
  }

  const getTrendIcon = (trend: string) => {
    return trend === "up" ? 
      <ChevronUp className="w-4 h-4 mr-1" /> : 
      <ChevronDown className="w-4 h-4 mr-1" />
  }

  const getTrendColor = (trend: string) => {
    return trend === "up" ? "text-green-600" : "text-red-600"
  }

  const getAccuracyColor = (accuracy: number) => {
    if (accuracy >= 97) return "bg-green-500";
    if (accuracy >= 94) return "bg-blue-500";
    if (accuracy >= 90) return "bg-yellow-500";
    return "bg-red-500";
  }

  // Calculate trend based on time range data
  const calculateTrend = (data: number[]) => {
    if (data.length < 2) return { trend: "up", change: "0%" };
    
    const first = data[0];
    const last = data[data.length - 1];
    const change = ((last - first) / first) * 100;
    
    return {
      trend: change >= 0 ? "up" : "down",
      change: `${Math.abs(change).toFixed(1)}%`
    };
  };

  // Calculate metrics based on time range
  const metrics = useMemo(() => {
    const slaTrend = calculateTrend(filteredData.metrics.slaCompliance);
    const accuracyTrend = calculateTrend(filteredData.metrics.accuracyRate);
    const responseTrend = calculateTrend(filteredData.metrics.responseTime);
    const volumeTrend = calculateTrend(filteredData.metrics.ticketVolume);
    
    const totalTicketVolume = filteredData.metrics.ticketVolume.reduce((sum, val) => sum + val, 0);
    
    return [
      { label: "SLA Compliance", value: `${filteredData.metrics.slaCompliance[filteredData.metrics.slaCompliance.length - 1]}%`, ...slaTrend },
      { label: "Accuracy Rate", value: `${filteredData.metrics.accuracyRate[filteredData.metrics.accuracyRate.length - 1]}%`, ...accuracyTrend },
      { label: "Avg. Response Time", value: `${filteredData.metrics.responseTime[filteredData.metrics.responseTime.length - 1]}h`, ...responseTrend },
      { label: "Ticket Volume", value: `${totalTicketVolume} tickets`, ...volumeTrend }
    ];
  }, [filteredData.metrics]);

  // Simple bar chart component
  const BarChart = ({ data, color = "bg-blue-500", maxValue = 100 }: { data: number[], color?: string, maxValue?: number }) => {
    return (
      <div className="flex items-end justify-between h-12 mt-2">
        {data.map((value, index) => (
          <div key={index} className="flex flex-col items-center flex-1">
            <div
              className={`w-3 ${color} rounded-t-md`}
              style={{ height: `${(value / maxValue) * 100}%` }}
            ></div>
          </div>
        ))}
      </div>
    )
  }

  // Simple line chart component
  const LineChart = ({ data, color = "text-blue-500", maxValue = 100 }: { data: number[], color?: string, maxValue?: number }) => {
    return (
      <div className="relative h-12 mt-2">
        <svg viewBox={`0 0 ${data.length * 20} 50`} className="w-full h-full">
          <polyline
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinejoin="round"
            strokeLinecap="round"
            className={color}
            points={data.map((d, i) => `${i * 20},${50 - (d / maxValue) * 40}`).join(' ')}
          />
        </svg>
      </div>
    )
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
              { href: "/ticket-management", icon: FolderOpen, label: "Ticket Management" },
              { href: "/reviewer-management", icon: Users, label: "Reviewer Management" },
              { href: "/task-templates", icon: Database, label: "Task Templates" },
              { href: "/analytics", icon: Activity, label: "Analytics", active: true },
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
              <h1 className="text-2xl font-semibold text-[#1f2937]">Analytics Dashboard</h1>
              <p className="text-[#6b7280]">System performance and researcher analytics</p>
            </div>

            <div className="flex items-center gap-4">
              <Select value={timeRange} onValueChange={handleTimeRangeChange}>
                <SelectTrigger className="w-32">
                  <SelectValue placeholder="Time Range" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="7-days">Last 7 days</SelectItem>
                  <SelectItem value="30-days">Last 30 days</SelectItem>
                  <SelectItem value="90-days">Last 90 days</SelectItem>
                  <SelectItem value="year">This year</SelectItem>
                </SelectContent>
              </Select>
              
              <span className="text-sm text-[#6b7280]">Admin Panel</span>
              <div className="flex items-center gap-2">
                <Avatar className="w-8 h-8">
                  <AvatarImage src="/admin-user-interface.png" />
                  <AvatarFallback>KS</AvatarFallback>
                </Avatar>
                <span className="text-sm font-medium"><a href="/admin-profile">Khalil Selmi</a></span>
              </div>
            </div>
          </div>
        </header>

        <div className="flex-1 p-6 overflow-y-auto">


          {/* System Overview Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
            <div className="bg-white rounded-lg border border-[#e5e7eb] p-6 shadow-sm hover:shadow-md transition-shadow">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-sm font-medium text-[#6b7280]">Total Tickets</h3>
                <div className="p-2 bg-blue-100 rounded-full">
                  <FileText className="w-4 h-4 text-blue-600" />
                </div>
              </div>
              <div className="flex items-end justify-between">
                <p className="text-3xl font-semibold text-[#1f2937]">{filteredData.systemData.totalTickets}</p>
                <div className="flex items-center text-green-600 text-sm">
                  <TrendingUp className="w-4 h-4 mr-1" />
                  <span>{calculateTrend(filteredData.metrics.ticketVolume).change}</span>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg border border-[#e5e7eb] p-6 shadow-sm hover:shadow-md transition-shadow">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-sm font-medium text-[#6b7280]">Completed</h3>
                <div className="p-2 bg-green-100 rounded-full">
                  <CheckCircle className="w-4 h-4 text-green-600" />
                </div>
              </div>
              <div className="flex items-end justify-between">
                <p className="text-3xl font-semibold text-[#1f2937]">{filteredData.systemData.completedTickets}</p>
                <div className="text-sm text-[#6b7280]">
                  <span>{((filteredData.systemData.completedTickets / filteredData.systemData.totalTickets) * 100).toFixed(1)}%</span>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg border border-[#e5e7eb] p-6 shadow-sm hover:shadow-md transition-shadow">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-sm font-medium text-[#6b7280]">Avg. Completion Time</h3>
                <div className="p-2 bg-purple-100 rounded-full">
                  <Clock className="w-4 h-4 text-purple-600" />
                </div>
              </div>
              <div className="flex items-end justify-between">
                <p className="text-3xl font-semibold text-[#1f2937]">{filteredData.systemData.avgCompletionTime}</p>
                <div className="flex items-center text-green-600 text-sm">
                  <TrendingUp className="w-4 h-4 mr-1" />
                  <span>{calculateTrend(filteredData.metrics.responseTime).change}</span>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg border border-[#e5e7eb] p-6 shadow-sm hover:shadow-md transition-shadow">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-sm font-medium text-[#6b7280]">Satisfaction Rate</h3>
                <div className="p-2 bg-yellow-100 rounded-full">
                  <Award className="w-4 h-4 text-yellow-600" />
                </div>
              </div>
              <div className="flex items-end justify-between">
                <p className="text-3xl font-semibold text-[#1f2937]">{filteredData.systemData.satisfactionRate}</p>
                <div className="flex items-center text-green-600 text-sm">
                  <TrendingUp className="w-4 h-4 mr-1" />
                  <span>{calculateTrend(filteredData.metrics.accuracyRate).change}</span>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
            {/* Performance Metrics with Charts */}
            <div className="lg:col-span-2 bg-white rounded-lg border border-[#e5e7eb] p-6 shadow-sm">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-lg font-semibold text-[#1f2937]">Performance Metrics</h2>
                <Button variant="outline" size="sm" className="flex items-center gap-2">
                  <Download className="w-4 h-4" />
                  Export
                </Button>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-[#f9fafb] rounded-lg p-4 border border-[#e5e7eb]">
                  <p className="text-sm text-[#6b7280] mb-2">SLA Compliance</p>
                  <div className="flex items-end justify-between">
                    <p className="text-2xl font-semibold text-[#1f2937]">{metrics[0].value}</p>
                    <div className={`flex items-center text-sm ${getTrendColor(metrics[0].trend)}`}>
                      {getTrendIcon(metrics[0].trend)}
                      <span>{metrics[0].change}</span>
                    </div>
                  </div>
                  <LineChart data={filteredData.metrics.slaCompliance} color="text-green-500" />
                  <p className="text-xs text-[#6b7280] mt-1">
                    {timeRange === "7-days" ? "Last 7 days" : 
                     timeRange === "30-days" ? "Last 30 days" : 
                     timeRange === "90-days" ? "Last 90 days" : "Last 12 months"}
                  </p>
                </div>
                
                <div className="bg-[#f9fafb] rounded-lg p-4 border border-[#e5e7eb]">
                  <p className="text-sm text-[#6b7280] mb-2">Accuracy Rate</p>
                  <div className="flex items-end justify-between">
                    <p className="text-2xl font-semibold text-[#1f2937]">{metrics[1].value}</p>
                    <div className={`flex items-center text-sm ${getTrendColor(metrics[1].trend)}`}>
                      {getTrendIcon(metrics[1].trend)}
                      <span>{metrics[1].change}</span>
                    </div>
                  </div>
                  <LineChart data={filteredData.metrics.accuracyRate} color="text-blue-500" />
                  <p className="text-xs text-[#6b7280] mt-1">
                    {timeRange === "7-days" ? "Last 7 days" : 
                     timeRange === "30-days" ? "Last 30 days" : 
                     timeRange === "90-days" ? "Last 90 days" : "Last 12 months"}
                  </p>
                </div>
                
                <div className="bg-[#f9fafb] rounded-lg p-4 border border-[#e5e7eb]">
                  <p className="text-sm text-[#6b7280] mb-2">Avg. Response Time</p>
                  <div className="flex items-end justify-between">
                    <p className="text-2xl font-semibold text-[#1f2937]">{metrics[2].value}</p>
                    <div className={`flex items-center text-sm ${getTrendColor(metrics[2].trend)}`}>
                      {getTrendIcon(metrics[2].trend)}
                      <span>{metrics[2].change}</span>
                    </div>
                  </div>
                  <LineChart data={filteredData.metrics.responseTime} color="text-purple-500" maxValue={7} />
                  <p className="text-xs text-[#6b7280] mt-1">
                    {timeRange === "7-days" ? "Last 7 days" : 
                     timeRange === "30-days" ? "Last 30 days" : 
                     timeRange === "90-days" ? "Last 90 days" : "Last 12 months"}
                  </p>
                </div>
                
                <div className="bg-[#f9fafb] rounded-lg p-4 border border-[#e5e7eb]">
                  <p className="text-sm text-[#6b7280] mb-2">Ticket Volume</p>
                  <div className="flex items-end justify-between">
                    <p className="text-2xl font-semibold text-[#1f2937]">{metrics[3].value}</p>
                    <div className={`flex items-center text-sm ${getTrendColor(metrics[3].trend)}`}>
                      {getTrendIcon(metrics[3].trend)}
                      <span>{metrics[3].change}</span>
                    </div>
                  </div>
                  <BarChart 
                    data={filteredData.metrics.ticketVolume} 
                    color="bg-yellow-500" 
                    maxValue={timeRange === "year" ? 400 : timeRange === "90-days" ? 100 : 50} 
                  />
                  <p className="text-xs text-[#6b7280] mt-1">
                    {timeRange === "7-days" ? "Last 7 days" : 
                     timeRange === "30-days" ? "Last 30 days" : 
                     timeRange === "90-days" ? "Last 90 days" : "Last 12 months"}
                  </p>
                </div>
              </div>
            </div>

            {/* Department Stats */}
            <div className="bg-white rounded-lg border border-[#e5e7eb] p-6 shadow-sm">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-lg font-semibold text-[#1f2937]">Department Performance</h2>
              </div>
              
              <div className="space-y-4">
                {filteredData.departments.map((dept: Department, index: number) => (
                  <div key={index} className="flex items-center justify-between p-3 rounded-lg hover:bg-[#f9fafb]">
                    <div>
                      <p className="font-medium text-[#1f2937]">{dept.department}</p>
                      <p className="text-sm text-[#6b7280]">{dept.researchers} researchers</p>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold text-[#1f2937]">{dept.tickets} tickets</p>
                      <p className="text-sm text-[#6b7280]">{dept.completion} completion</p>
                    </div>
                  </div>
                ))}
                {filteredData.departments.length === 0 && (
                  <div className="text-center py-4 text-[#6b7280]">
                    No department data available for this time range.
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Top Researchers */}
          <div className="bg-white rounded-lg border border-[#e5e7eb] p-6 mb-6 shadow-sm">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-lg font-semibold text-[#1f2937]">Top Researchers</h2>
              <div className="flex items-center gap-2">
                <Button 
                  variant="outline" 
                  size="sm" 
                  className="flex items-center gap-2"
                  onClick={() => {ThompsonSystem: {setShowFilters(!showFilters)}
                  }}>
                  <Filter className="w-4 h-4" />
                  Filters
                  {(departmentFilter !== "all" || researcherSearch) && (
                    <span className="bg-[#2563eb] text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                      {(departmentFilter !== "all" ? 1 : 0) + (researcherSearch ? 1 : 0)}
                    </span>
                  )}
                </Button>
                <Button variant="outline" size="sm" className="flex items-center gap-2">
                  <Download className="w-4 h-4" />
                  Export
                </Button>
              </div>
            </div>

            {/* Filters */}
            {showFilters && (
              <div className="flex gap-4 mb-6 p-4 bg-[#f9fafb] rounded-lg border border-[#e5e7eb]">
                <div className="flex-1">
                  <Input 
                    placeholder="Search researchers..." 
                    value={researcherSearch}
                    onChange={(e) => setResearcherSearch(e.target.value)}
                  />
                </div>
                <Select value={departmentFilter} onValueChange={setDepartmentFilter}>
                  <SelectTrigger className="w-40">
                    <SelectValue placeholder="All Departments" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Departments</SelectItem>
                    <SelectItem value="AI Research">AI Research</SelectItem>
                    <SelectItem value="Data Science">Data Science</SelectItem>
                    <SelectItem value="Medicine">Medicine</SelectItem>
                    <SelectItem value="Technical Writing">Technical Writing</SelectItem>
                  </SelectContent>
                </Select>
                <Button 
                  variant="outline" 
                  onClick={clearFilters}
                  disabled={departmentFilter === "all" && !researcherSearch}
                >
                  <X className="w-4 h-4 mr-1" />
                  Clear
                </Button>
              </div>
            )}
            
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-[#e5e7eb]">
                    <th className="text-left py-3 font-medium text-[#6b7280]">Researcher</th>
                    <th className="text-left py-3 font-medium text-[#6b7280]">Specialization</th>
                    <th className="text-center py-3 font-medium text-[#6b7280]">Completed</th>
                    <th className="text-center py-3 font-medium text-[#6b7280]">Accuracy</th>
                    <th className="text-center py-3 font-medium text-[#6b7280]">Avg. Time</th>
                  </tr>
                </thead>
                <tbody>
                  {paginatedResearchers.map((researcher) => (
                    <tr key={researcher.id} className="border-b border-[#e5e7eb] hover:bg-[#f9fafb]">
                      <td className="py-3">
                        <div className="flex items-center gap-3">
                          <Avatar className="w-8 h-8">
                            <AvatarFallback>
                              {researcher.name.split(' ').map(n => n[0]).join('')}
                            </AvatarFallback>
                          </Avatar>
                          <div>
                            <p className="font-medium text-[#1f2937]">{researcher.name}</p>
                            <p className="text-sm text-[#6b7280]">{researcher.position}</p>
                          </div>
                        </div>
                      </td>
                      <td className="py-3">
                        <span className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-full">
                          {researcher.specialization}
                        </span>
                      </td>
                      <td className="text-center py-3 font-medium text-[#1f2937]">{researcher.completed}</td>
                      <td className="text-center py-3">
                        <div className="flex items-center justify-center gap-2">
                          <div className="w-16 h-2 rounded-full bg-gray-200 overflow-hidden">
                            <div 
                              className={`h-full rounded-full ${getAccuracyColor(researcher.accuracy)}`}
                              style={{ width: `${researcher.accuracy}%` }}
                            />
                          </div>
                          <span className="font-medium text-green-600">{researcher.accuracy}%</span>
                        </div>
                      </td>
                      <td className="text-center py-3 text-[#6b7280]">{researcher.avgTime}</td>
                    </tr>
                  ))}
                </tbody>
              </table>

              {filteredResearcherStats.length === 0 && (
                <div className="text-center py-8 text-[#6b7280]">
                  No researchers found matching your filters.
                </div>
              )}
            </div>

            {/* Pagination */}
            {filteredResearcherStats.length > 0 && (
              <div className="flex items-center justify-between pt-6 mt-6 border-t border-[#e5e7eb]">
                <div className="text-sm text-[#6b7280]">
                  Showing {startIndex + 1} to {Math.min(endIndex, filteredResearcherStats.length)} of {filteredResearcherStats.length} researchers
                </div>
                <div className="flex items-center gap-4">
                  <Select value={String(rowsPerPage)} onValueChange={handleRowsPerPageChange}>
                    <SelectTrigger className="w-32">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="5">5 per page</SelectItem>
                      <SelectItem value="10">10 per page</SelectItem>
                      <SelectItem value="25">25 per page</SelectItem>
                    </SelectContent>
                  </Select>
                  <div className="flex items-center gap-2">
                    <Button
                      variant="ghost"
                      size="sm"
                      className="text-[#6b7280]"
                      onClick={() => handlePageChange(currentPage - 1)}
                      disabled={currentPage === 1}
                    >
                      <ChevronLeft className="w-4 h-4 mr-1" />
                      Previous
                    </Button>
                    <span className="text-sm text-[#6b7280]">
                      Page {currentPage} of {totalPages}
                    </span>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="text-[#6b7280]"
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

          {/* System Health */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white rounded-lg border border-[#e5e7eb] p-6 shadow-sm">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-lg font-semibold text-[#1f2937]">System Health</h2>
                <div className="flex items-center text-green-600 text-sm">
                  <CheckCircle className="w-4 h-4 mr-1" />
                  <span>All systems operational</span>
                </div>
              </div>
              
              <div className="space-y-4">
                <div className="flex items-center justify-between p-3 rounded-lg hover:bg-[#f9fafb]">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-green-100 rounded-full">
                      <Activity className="w-4 h-4 text-green-600" />
                    </div>
                    <div>
                      <p className="font-medium text-[#1f2937]">API Services</p>
                      <p className="text-sm text-[#6b7280]">Response time: 128ms</p>
                    </div>
                  </div>
                  <span className="text-green-600 font-medium">Operational</span>
                </div>
                
                <div className="flex items-center justify-between p-3 rounded-lg hover:bg-[#f9fafb]">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-green-100 rounded-full">
                      <Database className="w-4 h-4 text-green-600" />
                    </div>
                    <div>
                      <p className="font-medium text-[#1f2937]">Database</p>
                      <p className="text-sm text-[#6b7280]">Uptime: 99.99%</p>
                    </div>
                  </div>
                  <span className="text-green-600 font-medium">Operational</span>
                </div>
                
                <div className="flex items-center justify-between p-3 rounded-lg hover:bg-[#f9fafb]">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-green-100 rounded-full">
                      <BarChart3 className="w-4 h-4 text-green-600" />
                    </div>
                    <div>
                      <p className="font-medium text-[#1f2937]">Analytics Engine</p>
                      <p className="text-sm text-[#6b7280]">Processing: 42 tasks/sec</p>
                    </div>
                  </div>
                  <span className="text-green-600 font-medium">Operational</span>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg border border-[#e5e7eb] p-6 shadow-sm">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-lg font-semibold text-[#1f2937]">Recent Activity</h2>
              </div>
              
              <div className="space-y-4">
                <div className="flex items-start gap-3 p-3 rounded-lg hover:bg-[#f9fafb]">
                  <div className="p-2 bg-blue-100 rounded-full mt-1">
                    <Users className="w-4 h-4 text-blue-600" />
                  </div>
                  <div>
                    <p className="font-medium text-[#1f2937]">New researcher onboarded</p>
                    <p className="text-sm text-[#6b7280]">Dr. Anna Kim joined the Technical Writing team</p>
                    <p className="text-xs text-[#9ca3af]">2 hours ago</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-3 p-3 rounded-lg hover:bg-[#f9fafb]">
                  <div className="p-2 bg-green-100 rounded-full mt-1">
                    <Target className="w-4 h-4 text-green-600" />
                  </div>
                  <div>
                    <p className="font-medium text-[#1f2937]">Accuracy milestone achieved</p>
                    <p className="text-sm text-[#6b7280]">System-wide accuracy reached 96.2%</p>
                    <p className="text-xs text-[#9ca3af]">1 day ago</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-3 p-3 rounded-lg hover:bg-[#f9fafb]">
                  <div className="p-2 bg-purple-100 rounded-full mt-1">
                    <PieChart className="w-4 h-4 text-purple-600" />
                  </div>
                  <div>
                    <p className="font-medium text-[#1f2937]">Monthly report generated</p>
                    <p className="text-sm text-[#6b7280]">January performance report is available</p>
                    <p className="text-xs text-[#9ca3af]">2 days ago</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}