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
  Bell,
  Search,
  Star,
  Zap,
  TargetIcon,
  BarChart4,
  LineChart as LineChartIcon,
  CalendarDays,
  TrendingUpIcon,
  Brain,
  Cpu,
  Server,
  Network,
  Shield,
  GitBranch,
  GitCommit,
  GitPullRequest,
  AlertCircle,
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
  complexity: string;
  category: string;
}

interface Researcher {
  id: number;
  name: string;
  position: string;
  specialization: string;
  department: string;
  activities: ResearcherActivity[];
  performanceScore: number;
  rank: number;
  totalResearchers: number;
}

interface ChartData {
  slaCompliance: number[];
  accuracyRate: number[];
  responseTime: number[];
  ticketVolume: number[];
  performanceScore: number[];
  categoryDistribution: { [key: string]: number };
}

interface SystemData {
  totalTickets: number;
  completedTickets: number;
  avgCompletionTime: string;
  satisfactionRate: string;
  accuracy: number;
  uptime: string;
  responseTime: string;
  errorRate: string;
}

interface PerformanceMetric {
  label: string;
  value: string;
  trend: string;
  change: string;
  icon: React.ElementType;
  color: string;
}

// Mock researcher data with activity history (selecting one for personal view)
const myStats: Researcher = {
  id: 1,
  name: "Oussema Mahmoudi",
  position: "Senior Researcher",
  specialization: "AI Research",
  department: "AI Research",
  performanceScore: 92,
  rank: 5,
  totalResearchers: 42,
  activities: [
    { date: "2025-08-25", completed: 5, accuracy: 98, avgTime: "1.8 days", complexity: "High", category: "AI Research" },
    { date: "2025-08-20", completed: 3, accuracy: 95, avgTime: "2.1 days", complexity: "Medium", category: "Data Analysis" },
    { date: "2025-08-15", completed: 7, accuracy: 97, avgTime: "1.5 days", complexity: "High", category: "AI Research" },
    { date: "2025-08-10", completed: 4, accuracy: 96, avgTime: "1.9 days", complexity: "Low", category: "Data Labeling" },
    { date: "2025-08-05", completed: 6, accuracy: 99, avgTime: "1.7 days", complexity: "Medium", category: "Model Training" },
    { date: "2025-07-30", completed: 8, accuracy: 97, avgTime: "1.6 days", complexity: "High", category: "AI Research" },
    { date: "2025-07-25", completed: 5, accuracy: 94, avgTime: "2.2 days", complexity: "Medium", category: "Data Analysis" },
    { date: "2025-07-20", completed: 4, accuracy: 98, avgTime: "1.8 days", complexity: "High", category: "AI Research" },
    { date: "2025-07-15", completed: 6, accuracy: 97, avgTime: "1.9 days", complexity: "Medium", category: "Model Training" },
    { date: "2025-05-10", completed: 50, accuracy: 98, avgTime: "1.7 days", complexity: "Mixed", category: "Various" },
    { date: "2024-12-01", completed: 72, accuracy: 99, avgTime: "1.8 days", complexity: "Mixed", category: "Various" },
  ]
}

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
  
  // Filter activities
  const filteredActivities = myStats.activities.filter(activity => {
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

  const avgAccuracy = aggregated.count > 0 ? Math.round(aggregated.accuracy / aggregated.count) : 0;
  const avgCompletionTime = aggregated.count > 0 ? (aggregated.avgTime / aggregated.count).toFixed(1) : 0;

  // Calculate category distribution
  const categoryDistribution = filteredActivities.reduce((acc, activity) => {
    acc[activity.category] = (acc[activity.category] || 0) + activity.completed;
    return acc;
  }, {} as { [key: string]: number });

  // Generate personal chart data from activities
  const metrics: ChartData = {
    slaCompliance: filteredActivities.map(a => a.accuracy),
    accuracyRate: filteredActivities.map(a => a.accuracy),
    responseTime: filteredActivities.map(a => parseFloat(a.avgTime.split(' ')[0]) * 24),
    ticketVolume: filteredActivities.map(a => a.completed),
    performanceScore: filteredActivities.map(a => a.accuracy - (parseFloat(a.avgTime) > 2 ? 5 : 0)),
    categoryDistribution
  };

  // Aggregate system data (personal)
  const systemData: SystemData = {
    totalTickets: aggregated.completed,
    completedTickets: aggregated.completed,
    avgCompletionTime: `${avgCompletionTime} days`,
    satisfactionRate: `${avgAccuracy}%`,
    accuracy: avgAccuracy,
    uptime: "99.98%",
    responseTime: "128ms",
    errorRate: "0.2%"
  };

  const filteredData = {
    metrics,
    activities: filteredActivities,
    systemData,
    categoryDistribution
  };

  return filteredData;
};

export default function AnalyticsPage() {
  const [isSidebarOpen, setIsSidebarOpen] = useState<boolean>(true)
  const [timeRange, setTimeRange] = useState<string>("30-days")
  const [currentPage, setCurrentPage] = useState<number>(1)
  const [rowsPerPage, setRowsPerPage] = useState<number>(5)
  const [activeTab, setActiveTab] = useState<string>("overview")

  // Get filtered data based on time range
  const filteredData = useMemo(() => {
    return filterDataByTimeRange(timeRange);
  }, [timeRange]);

  // Pagination for activities table
  const filteredActivities = useMemo(() => filteredData.activities, [filteredData.activities])
  const totalPages = Math.ceil(filteredActivities.length / rowsPerPage)
  const startIndex = (currentPage - 1) * rowsPerPage
  const endIndex = startIndex + rowsPerPage
  const paginatedActivities = filteredActivities.slice(startIndex, endIndex)

  const handlePageChange = (page: number) => {
    setCurrentPage(page)
  }

  const handleRowsPerPageChange = (value: string) => {
    setRowsPerPage(Number(value))
    setCurrentPage(1)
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
    const performanceTrend = calculateTrend(filteredData.metrics.performanceScore);
    
    const totalTicketVolume = filteredData.metrics.ticketVolume.reduce((sum, val) => sum + val, 0);
    
    return [
      { label: "Accuracy Compliance", value: `${filteredData.metrics.slaCompliance[filteredData.metrics.slaCompliance.length - 1] || 0}%`, ...slaTrend, icon: TargetIcon, color: "text-blue-600" },
      { label: "Accuracy Rate", value: `${filteredData.metrics.accuracyRate[filteredData.metrics.accuracyRate.length - 1] || 0}%`, ...accuracyTrend, icon: CheckCircle, color: "text-green-600" },
      { label: "Avg. Response Time", value: `${filteredData.metrics.responseTime[filteredData.metrics.responseTime.length - 1] || 0}h`, ...responseTrend, icon: Clock, color: "text-purple-600" },
      { label: "Task Volume", value: `${totalTicketVolume} tasks`, ...volumeTrend, icon: FileText, color: "text-yellow-600" },
      { label: "Performance Score", value: `${filteredData.metrics.performanceScore[filteredData.metrics.performanceScore.length - 1] || 0}%`, ...performanceTrend, icon: TrendingUpIcon, color: "text-indigo-600" }
    ];
  }, [filteredData.metrics]);

  // Simple bar chart component
  const BarChart = ({ data, color = "bg-blue-500", maxValue = 100, labels }: { data: number[], color?: string, maxValue?: number, labels?: string[] }) => {
    return (
      <div className="flex items-end justify-between h-32 mt-2">
        {data.map((value, index) => (
          <div key={index} className="flex flex-col items-center flex-1">
            <div
              className={`w-6 ${color} rounded-t-md transition-all duration-300 hover:opacity-80`}
              style={{ height: `${(value / maxValue) * 100}%` }}
            ></div>
            {labels && labels[index] && (
              <span className="text-xs text-[#6b7280] mt-1 truncate w-full text-center">{labels[index]}</span>
            )}
          </div>
        ))}
      </div>
    )
  }

  // Simple line chart component
  const LineChart = ({ data, color = "text-blue-500", maxValue = 100, labels }: { data: number[], color?: string, maxValue?: number, labels?: string[] }) => {
    return (
      <div className="relative h-32 mt-2">
        <svg viewBox={`0 0 ${data.length * 20} 100`} className="w-full h-full">
          <polyline
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinejoin="round"
            strokeLinecap="round"
            className={color}
            points={data.map((d, i) => `${i * 20},${100 - (d / maxValue) * 90}`).join(' ')}
          />
          {data.map((d, i) => (
            <circle
              key={i}
              cx={i * 20}
              cy={100 - (d / maxValue) * 90}
              r="3"
              fill="currentColor"
              className="hover:r-4 transition-all"
            />
          ))}
        </svg>
        {labels && (
          <div className="flex justify-between mt-1">
            {labels.map((label, i) => (
              <span key={i} className="text-xs text-[#6b7280]">{label}</span>
            ))}
          </div>
        )}
      </div>
    )
  }

  // Simple pie chart component for category distribution
  const PieChartComponent = ({ data }: { data: { [key: string]: number } }) => {
    const total = Object.values(data).reduce((sum, value) => sum + value, 0);
    const colors = ["bg-blue-500", "bg-green-500", "bg-yellow-500", "bg-purple-500", "bg-indigo-500", "bg-pink-500"];
    
    return (
      <div className="flex items-center justify-center h-48">
        <div className="relative w-32 h-32 rounded-full overflow-hidden">
          {Object.entries(data).map(([category, value], index) => {
            const percentage = (value / total) * 100;
            const rotation = Object.values(data).slice(0, index).reduce((sum, val) => sum + (val / total) * 360, 0);
            
            return (
              <div
                key={category}
                className={`absolute top-0 left-0 w-full h-full ${colors[index % colors.length]}`}
                style={{
                  clipPath: `conic-gradient(from ${rotation}deg, transparent ${percentage}%, transparent 0%)`,
                  transform: `rotate(${rotation}deg)`,
                }}
              ></div>
            );
          })}
        </div>
        <div className="ml-6">
          {Object.entries(data).map(([category, value], index) => (
            <div key={category} className="flex items-center mb-2">
              <div className={`w-3 h-3 rounded-full ${colors[index % colors.length]}`}></div>
              <span className="text-sm text-[#6b7280] ml-2">{category}: {value}</span>
            </div>
          ))}
        </div>
      </div>
    );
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
              <a href="/notifications"><Bell className="w-5 h-5 text-white text-xs ml-20" /></a>
            </div>
          </div>
        </div>

        <nav className="flex-1 p-4">
          <div className="space-y-2">
            {[
              { href: "/researcher-dashboard", icon: Home, label: "Dashboard"},
              { href: "/ticket-board", icon: FileText, label: "Overview" },
              { href: "/researcher-analytics", icon: Activity, label: "Analytics" , active: true },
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
              <h1 className="text-3xl font-semibold text-[#1f2937]">Analytics</h1>
              <p className="text-[#6b7280]">Personal performance and activity history</p>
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
            
              <div className="flex items-center gap-2">
                <Avatar className="w-8 h-8">
                  <AvatarFallback>OM</AvatarFallback>
                </Avatar>
                <span className="text-sm font-medium"><a href="/profile">{myStats.name}</a></span>
              </div>
            </div>
          </div>
        </header>

        <div className="flex-1 p-6 overflow-y-auto">
          {/* Personal Overview Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
            <div className="bg-white rounded-lg border border-[#e5e7eb] p-6 shadow-sm hover:shadow-md transition-shadow">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-sm font-medium text-[#6b7280]">Total Tasks Completed</h3>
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
                <h3 className="text-sm font-medium text-[#6b7280]">Avg. Accuracy</h3>
                <div className="p-2 bg-green-100 rounded-full">
                  <CheckCircle className="w-4 h-4 text-green-600" />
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
                <h3 className="text-sm font-medium text-[#6b7280]">Performance Score</h3>
                <div className="p-2 bg-indigo-100 rounded-full">
                  <Award className="w-4 h-4 text-indigo-600" />
                </div>
              </div>
              <div className="flex items-end justify-between">
                <p className="text-3xl font-semibold text-[#1f2937]">{myStats.performanceScore}%</p>
                <div className="flex items-center text-sm">
                  <span className="text-[#6b7280]">Rank: {myStats.rank}/{myStats.totalResearchers}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Performance Charts Section */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
            {/* Accuracy Trend Chart */}
            <div className="bg-white rounded-lg border border-[#e5e7eb] p-6 shadow-sm">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-lg font-semibold text-[#1f2937]">Accuracy Trend</h2>
                <div className="flex items-center gap-2">
                  <Button variant="outline" size="sm" className="flex items-center gap-2">
                    <Download className="w-4 h-4" />
                    Export
                  </Button>
                </div>
              </div>
              <LineChart 
                data={filteredData.metrics.accuracyRate} 
                color="text-blue-500" 
                maxValue={100}
                labels={filteredData.activities.map(a => new Date(a.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }))}
              />
            </div>

            {/* Task Volume Chart */}
            <div className="bg-white rounded-lg border border-[#e5e7eb] p-6 shadow-sm">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-lg font-semibold text-[#1f2937]">Task Volume</h2>
                <div className="flex items-center gap-2">
                  <Button variant="outline" size="sm" className="flex items-center gap-2">
                    <Download className="w-4 h-4" />
                    Export
                  </Button>
                </div>
              </div>
              <BarChart 
                data={filteredData.metrics.ticketVolume} 
                color="bg-green-500" 
                maxValue={Math.max(...filteredData.metrics.ticketVolume) * 1.2}
                labels={filteredData.activities.map(a => new Date(a.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }))}
              />
            </div>
          </div>

          {/* Category Distribution and Performance Metrics */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
            {/* Category Distribution */}
            <div className="bg-white rounded-lg border border-[#e5e7eb] p-6 shadow-sm lg:col-span-1">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-lg font-semibold text-[#1f2937]">Task Categories</h2>
              </div>
              <PieChartComponent data={filteredData.categoryDistribution} />
            </div>

            {/* Performance Metrics */}
            <div className="bg-white rounded-lg border border-[#e5e7eb] p-6 shadow-sm lg:col-span-2">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-lg font-semibold text-[#1f2937]">Performance Metrics</h2>
                <Button variant="outline" size="sm" className="flex items-center gap-2">
                  <Download className="w-4 h-4" />
                  Export
                </Button>
              </div>
              
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {metrics.map((metric, index) => (
                  <div key={index} className="bg-[#f9fafb] rounded-lg p-4 border border-[#e5e7eb]">
                    <div className="flex items-center mb-2">
                      <div className={`p-2 rounded-full ${metric.color.replace('text', 'bg')} bg-opacity-20`}>
                        <metric.icon className={`w-4 h-4 ${metric.color}`} />
                      </div>
                      <p className="text-sm text-[#6b7280] ml-2">{metric.label}</p>
                    </div>
                    <div className="flex items-end justify-between">
                      <p className="text-xl font-semibold text-[#1f2937]">{metric.value}</p>
                      <div className={`flex items-center text-sm ${getTrendColor(metric.trend)}`}>
                        {getTrendIcon(metric.trend)}
                        <span>{metric.change}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Activity History */}
          <div className="bg-white rounded-lg border border-[#e5e7eb] p-6 mb-6 shadow-sm">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-lg font-semibold text-[#1f2937]">Activity History</h2>
              <div className="flex items-center gap-2">
                <Button variant="outline" size="sm" className="flex items-center gap-2">
                  <Filter className="w-4 h-4" />
                  Filter
                </Button>
                <Button variant="outline" size="sm" className="flex items-center gap-2">
                  <Download className="w-4 h-4" />
                  Export
                </Button>
              </div>
            </div>
            
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-[#e5e7eb]">
                    <th className="text-left py-3 font-medium text-[#6b7280]">Date</th>
                    <th className="text-left py-3 font-medium text-[#6b7280]">Category</th>
                    <th className="text-center py-3 font-medium text-[#6b7280]">Completed</th>
                    <th className="text-center py-3 font-medium text-[#6b7280]">Complexity</th>
                    <th className="text-center py-3 font-medium text-[#6b7280]">Accuracy</th>
                    <th className="text-center py-3 font-medium text-[#6b7280]">Avg. Time</th>
                  </tr>
                </thead>
                <tbody>
                  {paginatedActivities.map((activity, index) => (
                    <tr key={index} className="border-b border-[#e5e7eb] hover:bg-[#f9fafb]">
                      <td className="py-3 text-[#1f2937]">{activity.date}</td>
                      <td className="py-3 text-[#1f2937]">
                        <span className="px-2 py-1 text-xs bg-blue-100 text-blue-800 rounded-full">
                          {activity.category}
                        </span>
                      </td>
                      <td className="text-center py-3 font-medium text-[#1f2937]">{activity.completed}</td>
                      <td className="text-center py-3">
                        <span className={`px-2 py-1 text-xs rounded-full ${
                          activity.complexity === "High" ? "bg-red-100 text-red-800" :
                          activity.complexity === "Medium" ? "bg-yellow-100 text-yellow-800" :
                          "bg-green-100 text-green-800"
                        }`}>
                          {activity.complexity}
                        </span>
                      </td>
                      <td className="text-center py-3">
                        <div className="flex items-center justify-center gap-2">
                          <div className="w-16 h-2 rounded-full bg-gray-200 overflow-hidden">
                            <div 
                              className={`h-full rounded-full ${getAccuracyColor(activity.accuracy)}`}
                              style={{ width: `${activity.accuracy}%` }}
                            />
                          </div>
                          <span className={`font-medium ${
                            activity.accuracy >= 97 ? "text-green-600" :
                            activity.accuracy >= 94 ? "text-blue-600" :
                            activity.accuracy >= 90 ? "text-yellow-600" : "text-red-600"
                          }`}>
                            {activity.accuracy}%
                          </span>
                        </div>
                      </td>
                      <td className="text-center py-3 text-[#6b7280]">{activity.avgTime}</td>
                    </tr>
                  ))}
                </tbody>
              </table>

              {filteredActivities.length === 0 && (
                <div className="text-center py-8 text-[#6b7280]">
                  No activity found for this time range.
                </div>
              )}
            </div>

            {/* Pagination */}
            {filteredActivities.length > 0 && (
              <div className="flex items-center justify-between pt-6 mt-6 border-t border-[#e5e7eb]">
                <div className="text-sm text-[#6b7280]">
                  Showing {startIndex + 1} to {Math.min(endIndex, filteredActivities.length)} of {filteredActivities.length} entries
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

          {/* System Health and Recent Activity */}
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
                      <p className="text-sm text-[#6b7280]">Response time: {filteredData.systemData.responseTime}</p>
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
                      <p className="text-sm text-[#6b7280]">Uptime: {filteredData.systemData.uptime}</p>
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
                      <p className="text-sm text-[#6b7280]">Error rate: {filteredData.systemData.errorRate}</p>
                    </div>
                  </div>
                  <span className="text-green-600 font-medium">Operational</span>
                </div>

                <div className="flex items-center justify-between p-3 rounded-lg hover:bg-[#f9fafb]">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-green-100 rounded-full">
                      <Brain className="w-4 h-4 text-green-600" />
                    </div>
                    <div>
                      <p className="font-medium text-[#1f2937]">AI Models</p>
                      <p className="text-sm text-[#6b7280]">All models running optimally</p>
                    </div>
                  </div>
                  <span className="text-green-600 font-medium">Operational</span>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg border border-[#e5e7eb] p-6 shadow-sm">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-lg font-semibold text-[#1f2937]">Recent Activity</h2>
                <Button variant="outline" size="sm">View All</Button>
              </div>
              
              <div className="space-y-4">
                <div className="flex items-start gap-3 p-3 rounded-lg hover:bg-[#f9fafb]">
                  <div className="p-2 bg-blue-100 rounded-full mt-1">
                    <FileText className="w-4 h-4 text-blue-600" />
                  </div>
                  <div>
                    <p className="font-medium text-[#1f2937]">Completed 5 AI research tasks</p>
                    <p className="text-sm text-[#6b7280]">Achieved 98% accuracy with high complexity</p>
                    <p className="text-xs text-[#9ca3af]">2 hours ago</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-3 p-3 rounded-lg hover:bg-[#f9fafb]">
                  <div className="p-2 bg-green-100 rounded-full mt-1">
                    <Target className="w-4 h-4 text-green-600" />
                  </div>
                  <div>
                    <p className="font-medium text-[#1f2937]">Accuracy milestone achieved</p>
                    <p className="text-sm text-[#6b7280]">Monthly accuracy reached 98%</p>
                    <p className="text-xs text-[#9ca3af]">1 day ago</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-3 p-3 rounded-lg hover:bg-[#f9fafb]">
                  <div className="p-2 bg-purple-100 rounded-full mt-1">
                    <PieChart className="w-4 h-4 text-purple-600" />
                  </div>
                  <div>
                    <p className="font-medium text-[#1f2937]">Performance report updated</p>
                    <p className="text-sm text-[#6b7280]">Latest metrics and insights available</p>
                    <p className="text-xs text-[#9ca3af]">2 days ago</p>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-3 rounded-lg hover:bg-[#f9fafb]">
                  <div className="p-2 bg-yellow-100 rounded-full mt-1">
                    <Award className="w-4 h-4 text-yellow-600" />
                  </div>
                  <div>
                    <p className="font-medium text-[#1f2937]">Rank improved</p>
                    <p className="text-sm text-[#6b7280]">Moved from rank 6 to rank 5 among researchers</p>
                    <p className="text-xs text-[#9ca3af]">3 days ago</p>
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