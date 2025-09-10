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
  Download,
  Edit,
  Star,
  Trophy,
  Target,
  Clock,
  CheckCircle,
  Award,
  Zap,
  Users2,
  TrendingUp,
  Menu,
  X,
  User,
  Mail,
  Phone,
  MapPin,
  Briefcase,
  Save,
  Camera,
  Link,
  Globe,
  Activity,
  Home,
} from "lucide-react"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Bell, Check } from "lucide-react"

// Define types for our performance data
type PerformancePeriod = "This Week" | "This Month" | "All Time"

interface PerformanceMetrics {
  completed: number
  responseTime: string
  xpEarned: number
  accuracy: string
}

interface PerformanceData {
  [key: string]: PerformanceMetrics
  "This Week": PerformanceMetrics
  "This Month": PerformanceMetrics
  "All Time": PerformanceMetrics
}

export function ResearcherProfile() {
  // State for managing sidebar visibility
  const [isSidebarOpen, setIsSidebarOpen] = useState(true)
  const [activePeriod, setActivePeriod] = useState<PerformancePeriod>("This Month")
  const [achievementFilter, setAchievementFilter] = useState("all")
  const [isEditModalOpen, setIsEditModalOpen] = useState(false)

  // Profile data state
  const [profileData, setProfileData] = useState({
    name: "David Miller",
    title: "Research Specialist",
    email: "david.miller@example.com",
    phone: "+1 (555) 123-4567",
    location: "San Francisco, CA",
    department: "AI Research Division",
    startDate: "March 2025",
    bio: "AI researcher with 5+ years of experience in machine learning and natural language processing. Passionate about creating innovative AI solutions that solve real-world problems.",
    website: "https://davidmiller.ai",
    twitter: "@davidmiller_ai"
  })

  const achievements = [
    { id: 1, name: "Quick Responder", icon: Zap, unlocked: true, color: "bg-[#2563eb]" },
    { id: 2, name: "SLA Master", icon: Target, unlocked: true, color: "bg-[#22c55e]" },
    { id: 3, name: "Top Performer", icon: Star, unlocked: true, color: "bg-[#2563eb]" },
    { id: 4, name: "MVP", icon: Trophy, unlocked: false, color: "bg-[#9ca3af]" },
    { id: 5, name: "Accuracy Pro", icon: CheckCircle, unlocked: true, color: "bg-[#22c55e]" },
    { id: 6, name: "Streak", icon: Award, unlocked: false, color: "bg-[#9ca3af]" },
    { id: 7, name: "AI Expert", icon: Users2, unlocked: true, color: "bg-[#2563eb]" },
    { id: 8, name: "Team Player", icon: Users, unlocked: false, color: "bg-[#9ca3af]" },
  ]

  const recentActivity = [
    {
      id: 1,
      type: "completed",
      title: "Completed ticket #2832",
      time: "Today, 10:45 AM",
      icon: CheckCircle,
      color: "text-[#22c55e]",
    },
    {
      id: 2,
      type: "badge",
      title: 'Earned "SLA Master" badge',
      time: "Yesterday, 3:20 PM",
      icon: Award,
      color: "text-[#2563eb]",
    },
    {
      id: 3,
      type: "claimed",
      title: "Claimed ticket #2845",
      time: "Yesterday, 11:15 AM",
      icon: FileText,
      color: "text-[#f59e0b]",
    },
    {
      id: 4,
      type: "xp",
      title: "Gained 120 XP points",
      time: "Aug 14, 2025",
      icon: Star,
      color: "text-[#2563eb]",
    },
  ]

  // Performance data based on period selection with proper typing
  const performanceData: PerformanceData = {
    "This Week": {
      completed: 12,
      responseTime: "3.8h",
      xpEarned: 120,
      accuracy: "96%"
    },
    "This Month": {
      completed: 78,
      responseTime: "4.2h",
      xpEarned: 450,
      accuracy: "95%"
    },
    "All Time": {
      completed: 245,
      responseTime: "4.5h",
      xpEarned: 2450,
      accuracy: "94%"
    }
  }

  // Filter achievements based on selection
  const filteredAchievements = achievementFilter === "all" 
    ? achievements 
    : achievements.filter(ach => 
        achievementFilter === "unlocked" ? ach.unlocked : !ach.unlocked
      )

  // Navigation items array for easier management
  const navItems = [
              { href: "/researcher-dashboard", icon: Home, label: "Dashboard", active: true },
              { href: "/ticket-board", icon: FileText, label: "Overview" },
              { href: "/researcher-analytics", icon: Activity, label: "Analytics" },
              { href: "/knowledge-base", icon: Database, label: "Knowledge Base" },
              { href: "/calendar", icon: Calendar, label: "Calendar" },
  ]

  // Handle input changes for profile form
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setProfileData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  // Handle form submission
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Here you would typically save the data to your backend
    setIsEditModalOpen(false)
  }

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
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className={`flex items-center px-3 py-2 rounded-lg ${
                  item.active
                    ? "text-white bg-[#374151]"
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
              <h1 className="text-2xl font-semibold text-[#1f2937] mb-2">Researcher Profile</h1>
              <p className="text-[#6b7280]">View your performance stats and ticket history.</p>
            </div>
            <div className="flex items-center gap-4">
              <Button className="bg-[#ffffff] text-[#2563eb] border border-[#2563eb] hover:bg-[#e5e7eb]">
                <Download className="w-4 h-4 mr-2" />
                Export Stats
              </Button>
              <div className="flex items-center gap-2">
                <Avatar className="w-8 h-8">
                  <AvatarImage src="/professional-man-researcher.png" />
                  <AvatarFallback>DM</AvatarFallback>
                </Avatar>
                <span className="text-sm font-medium">David Miller</span>
                <a href="/">
                  <Button className="bg-[#2563eb] hover:bg-[#1d4ed8]">
                    Log Out
                  </Button>
                </a>
              </div>
            </div>
          </div>
        </header>

        <div className="flex-1 flex">
          {/* Main Content Area */}
          <div className="flex-1 p-6">
            <div><div>
              </div>
            <div>
            </div>
            </div>

            {/* Profile Section */}
            <div className="bg-white rounded-lg border border-[#e5e7eb] p-6 mb-6">
              <div className="flex items-start justify-between mb-5">
                <div className="flex items-center gap-4">
                  <Avatar className="w-20 h-20">
                    <AvatarImage src="/professional-man-researcher.png" />
                    <AvatarFallback>DM</AvatarFallback>
                  </Avatar>
                  <div>
                    <h2 className="text-xl font-semibold text-[#1f2937] mb-1">{profileData.name}</h2>
                    <p className="text-[#6b7280] mb-2">{profileData.title} • Joined {profileData.startDate}</p>
                    <div className="flex gap-2">
                      <Badge className="bg-[#6b7280] text-white">Silver Rank</Badge>
                      <Badge className="bg-[#2563eb] text-white">AI Paper Specialist</Badge>
                    </div>
                  </div>
                </div>
                <Button variant="outline" onClick={() => setIsEditModalOpen(true)}>
                  <Edit className="w-4 h-4 mr-2" />
                  Edit Profile
                </Button>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-6 mb-6">
              {/* Rank Progress */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Rank Progress</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="mb-4">
                    <div className="flex items-center gap-2 mb-2">
                      <Trophy className="w-4 h-4 text-[#6b7280]" />
                      <span className="font-medium">Silver Rank</span>
                      <span className="text-sm text-[#6b7280]">2,450 / 2,500 XP</span>
                    </div>
                    <Progress value={98} className="h-2 mb-2" />
                    <p className="text-sm text-[#6b7280]">50 XP needed to reach Gold Rank</p>
                  </div>
                  <div className="space-y-2">
                    <h4 className="font-medium text-sm">Rank Benefits</h4>
                    <div className="space-y-1 text-sm text-[#6b7280]">
                      <div className="flex items-center gap-2">
                        <CheckCircle className="w-3 h-3 text-[#22c55e]" />
                        Priority access to high-value tickets
                      </div>
                      <div className="flex items-center gap-2">
                        <CheckCircle className="w-3 h-3 text-[#22c55e]" />
                        10% XP bonus on completed tickets
                      </div>
                      <div className="flex items-center gap-2">
                        <CheckCircle className="w-3 h-3 text-[#22c55e]" />
                        Exclusive badges and achievements
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Badges & Achievements - Enhanced */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg flex items-center justify-between">
                    <span>Badges & Achievements</span>
                    <span className="text-sm font-normal text-[#6b7280]">
                      {achievements.filter(a => a.unlocked).length}/{achievements.length} Unlocked
                    </span>
                  </CardTitle>
                  <div className="flex gap-2 mt-2">
                    <Button 
                      variant={achievementFilter === "all" ? "default" : "outline"} 
                      size="sm"
                      className={achievementFilter === "all" 
                        ? "bg-[#2563eb] hover:bg-[#1d4ed8] text-white text-xs h-7" 
                        : "text-[#2563eb] border border-[#2563eb] hover:bg-[#e5e7eb] text-xs h-7"}
                      onClick={() => setAchievementFilter("all")}
                    >
                      All
                    </Button>
                    <Button 
                      variant={achievementFilter === "unlocked" ? "default" : "outline"} 
                      size="sm"
                      className={achievementFilter === "unlocked" 
                        ? "bg-[#2563eb] hover:bg-[#1d4ed8] text-white text-xs h-7" 
                        : "text-[#2563eb] border border-[#2563eb] hover:bg-[#e5e7eb] text-xs h-7"}
                      onClick={() => setAchievementFilter("unlocked")}
                    >
                      Unlocked
                    </Button>
                    <Button 
                      variant={achievementFilter === "locked" ? "default" : "outline"} 
                      size="sm"
                      className={achievementFilter === "locked" 
                        ? "bg-[#2563eb] hover:bg-[#1d4ed8] text-white text-xs h-7" 
                        : "text-[#2563eb] border border-[#2563eb] hover:bg-[#e5e7eb] text-xs h-7"}
                      onClick={() => setAchievementFilter("locked")}
                    >
                      Locked
                    </Button>
                  </div>
                </CardHeader>
                <CardContent>
                  {filteredAchievements.length === 0 ? (
                    <div className="text-center py-4 text-[#6b7280]">
                      No achievements found in this category
                    </div>
                  ) : (
                    <div className="grid grid-cols-4 gap-4">
                      {filteredAchievements.map((achievement) => {
                        const IconComponent = achievement.icon
                        return (
                          <div 
                            key={achievement.id} 
                            className={`text-center p-2 rounded-lg transition-all ${
                              achievement.unlocked 
                                ? "bg-white hover:bg-gray-50 cursor-pointer" 
                                : "bg-gray-100 opacity-70"
                            }`}
                            title={achievement.unlocked ? achievement.name : "Locked: Complete more tasks to unlock"}
                          >
                            <div
                              className={`w-12 h-12 rounded-full flex items-center justify-center mb-2 mx-auto ${achievement.color} ${
                                !achievement.unlocked && "grayscale"
                              }`}
                            >
                              <IconComponent className="w-6 h-6 text-white" />
                            </div>
                            <div className="text-xs font-medium text-[#1f2937] leading-tight mb-1">
                              {achievement.name}
                            </div>
                            <div className="text-[10px] text-[#6b7280]">
                              {achievement.unlocked ? "Unlocked" : "Locked"}
                            </div>
                          </div>
                        )
                      })}
                    </div>
                  )}
                </CardContent>
              </Card>

              {/* Recent Activity */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Recent Activity</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {recentActivity.map((activity) => {
                      const IconComponent = activity.icon
                      return (
                        <div key={activity.id} className="flex items-start gap-3">
                          <IconComponent className={`w-4 h-4 mt-0.5 ${activity.color}`} />
                          <div className="flex-1 min-w-0">
                            <p className="text-sm font-medium text-[#1f2937] leading-tight">{activity.title}</p>
                            <p className="text-xs text-[#6b7280]">{activity.time}</p>
                          </div>
                        </div>
                      )
                    })}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Performance Metrics - Enhanced with interactive data */}
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="text-lg">Performance Overview</CardTitle>
                  <div className="flex gap-2">
                    {(["This Week", "This Month", "All Time"] as PerformancePeriod[]).map((label) => (
                      <Button 
                        key={label} 
                        variant={activePeriod === label ? "default" : "outline"} 
                        size="sm"
                        className={activePeriod === label 
                          ? "bg-[#2563eb] hover:bg-[#1d4ed8] text-white" 
                          : "text-[#2563eb] border border-[#2563eb] hover:bg-[#e5e7eb]"}
                        onClick={() => setActivePeriod(label)}
                      >
                        {label}
                      </Button>
                    ))}
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-4 gap-6">
                  <div className="text-center p-4 bg-gray-50 rounded-lg transition-all hover:bg-gray-100">
                    <div className="flex items-center justify-center gap-2 mb-2">
                      <CheckCircle className="w-4 h-4 text-[#22c55e]" />
                      <span className="text-sm text-[#6b7280]">Tickets Completed</span>
                    </div>
                    <div className="text-3xl font-bold text-[#1f2937]">
                      {performanceData[activePeriod].completed}
                    </div>
                  </div>
                  <div className="text-center p-4 bg-gray-50 rounded-lg transition-all hover:bg-gray-100">
                    <div className="flex items-center justify-center gap-2 mb-2">
                      <Clock className="w-4 h-4 text-[#2563eb]" />
                      <span className="text-sm text-[#6b7280]">Average Response Time</span>
                    </div>
                    <div className="text-3xl font-bold text-[#1f2937]">
                      {performanceData[activePeriod].responseTime}
                    </div>
                  </div>
                  <div className="text-center p-4 bg-gray-50 rounded-lg transition-all hover:bg-gray-100">
                    <div className="flex items-center justify-center gap-2 mb-2">
                      <Star className="w-4 h-4 text-[#2563eb]" />
                      <span className="text-sm text-[#6b7280]">XP Earned</span>
                    </div>
                    <div className="text-3xl font-bold text-[#1f2937]">
                      {performanceData[activePeriod].xpEarned}
                    </div>
                  </div>
                  <div className="text-center p-4 bg-gray-50 rounded-lg transition-all hover:bg-gray-100">
                    <div className="flex items-center justify-center gap-2 mb-2">
                      <TrendingUp className="w-4 h-4 text-[#2563eb]" />
                      <span className="text-sm text-[#6b7280]">Accuracy Rate</span>
                    </div>
                    <div className="text-3xl font-bold text-[#1f2937]">
                      {performanceData[activePeriod].accuracy}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      {/* Enhanced Edit Profile Modal - Overlay Style */}
      {isEditModalOpen && (
        <div className="fixed inset-0 bg-transparent bg-opacity-50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-[#f3f4f6] border-[1px] border-[#000000] rounded-xl w-full max-w-4xl max-h-[90vh] overflow-y-auto shadow-2xl">
            <div className="flex items-center justify-between p-6 border-b border-[#e5e7eb] sticky top-0 bg-white z-10">
              <h2 className="text-2xl font-bold text-[#1f2937]">Edit Profile</h2>
              <button 
                onClick={() => setIsEditModalOpen(false)}
                className="text-gray-500 hover:text-gray-700 p-1 rounded-full hover:bg-gray-100 transition-colors"
              >
                <X className="w-6 h-6" />
              </button>
            </div>
            
            <div className="p-6">
              <Tabs defaultValue="basic" className="w-full">
                <TabsList className="grid w-full grid-cols-3 mb-6">
                  <TabsTrigger value="basic">Basic Info</TabsTrigger>
                  <TabsTrigger value="professional">Professional</TabsTrigger>
                  <TabsTrigger value="social">Social Links</TabsTrigger>
                </TabsList>
                
                <form onSubmit={handleSubmit}>
                  <TabsContent value="basic" className="space-y-6">
                    <div className="flex flex-col md:flex-row gap-6">
                      <div className="flex flex-col items-center space-y-4">
                        <div className="relative">
                          <Avatar className="w-32 h-32 border-4 border-white shadow-lg">
                            <AvatarImage src="/professional-man-researcher.png" />
                            <AvatarFallback className="text-3xl">DM</AvatarFallback>
                          </Avatar>
                          <button 
                            type="button"
                            className="absolute bottom-2 right-2 bg-[#2563eb] text-white p-2 rounded-full shadow-md hover:bg-[#1d4ed8] transition-colors"
                          >
                            <Camera className="w-5 h-5" />
                          </button>
                        </div>
                        <Button variant="outline" size="sm" className="flex items-center gap-2">
                          <Edit className="w-4 h-4" />
                          Change Avatar
                        </Button>
                      </div>
                      
                      <div className="flex-1 space-y-4">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div className="space-y-2">
                            <Label htmlFor="name" className="flex items-center gap-2 text-[#374151] font-medium">
                              <User className="w-4 h-4" />
                              Full Name
                            </Label>
                            <Input
                              id="name"
                              name="name"
                              value={profileData.name}
                              onChange={handleInputChange}
                              className="bg-white border-[#e5e7eb] focus:border-[#2563eb] focus:ring-1 focus:ring-[#2563eb]"
                            />
                          </div>
                          
                          <div className="space-y-2">
                            <Label htmlFor="title" className="flex items-center gap-2 text-[#374151] font-medium">
                              <Briefcase className="w-4 h-4" />
                              Job Title
                            </Label>
                            <Input
                              id="title"
                              name="title"
                              value={profileData.title}
                              onChange={handleInputChange}
                              className="bg-white border-[#e5e7eb] focus:border-[#2563eb] focus:ring-1 focus:ring-[#2563eb]"
                            />
                          </div>
                          
                          <div className="space-y-2">
                            <Label htmlFor="email" className="flex items-center gap-2 text-[#374151] font-medium">
                              <Mail className="w-4 h-4" />
                              Email Address
                            </Label>
                            <Input
                              id="email"
                              name="email"
                              type="email"
                              value={profileData.email}
                              onChange={handleInputChange}
                              className="bg-white border-[#e5e7eb] focus:border-[#2563eb] focus:ring-1 focus:ring-[#2563eb]"
                            />
                          </div>
                          
                          <div className="space-y-2">
                            <Label htmlFor="phone" className="flex items-center gap-2 text-[#374151] font-medium">
                              <Phone className="w-4 h-4" />
                              Phone Number
                            </Label>
                            <Input
                              id="phone"
                              name="phone"
                              value={profileData.phone}
                              onChange={handleInputChange}
                              className="bg-white border-[#e5e7eb] focus:border-[#2563eb] focus:ring-1 focus:ring-[#2563eb]"
                            />
                          </div>
                        </div>
                        
                        <div className="space-y-2">
                          <Label htmlFor="bio" className="flex items-center gap-2 text-[#374151] font-medium">
                            <User className="w-4 h-4" />
                            Bio
                          </Label>
                          <Textarea
                            id="bio"
                            name="bio"
                            value={profileData.bio}
                            onChange={handleInputChange}
                            rows={4}
                            className="bg-white border-[#e5e7eb] focus:border-[#2563eb] focus:ring-1 focus:ring-[#2563eb]"
                          />
                        </div>
                      </div>
                    </div>
                  </TabsContent>
                  
                  <TabsContent value="professional" className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <Label htmlFor="department" className="flex items-center gap-2 text-[#374151] font-medium">
                          <Users className="w-4 h-4" />
                          Department
                        </Label>
                        <Input
                          id="department"
                          name="department"
                          value={profileData.department}
                          onChange={handleInputChange}
                          className="bg-white border-[#e5e7eb] focus:border-[#2563eb] focus:ring-1 focus:ring-[#2563eb]"
                        />
                      </div>
                      
                      <div className="space-y-2">
                        <Label htmlFor="location" className="flex items-center gap-2 text-[#374151] font-medium">
                          <MapPin className="w-4 h-4" />
                          Location
                        </Label>
                        <Input
                          id="location"
                          name="location"
                          value={profileData.location}
                          onChange={handleInputChange}
                          className="bg-white border-[#e5e7eb] focus:border-[#2563eb] focus:ring-1 focus:ring-[#2563eb]"
                        />
                      </div>
                      
                      <div className="space-y-2">
                        <Label htmlFor="startDate" className="flex items-center gap-2 text-[#374151] font-medium">
                          <Calendar className="w-4 h-4" />
                          Start Date
                        </Label>
                        <Input
                          id="startDate"
                          name="startDate"
                          value={profileData.startDate}
                          onChange={handleInputChange}
                          className="bg-white border-[#e5e7eb] focus:border-[#2563eb] focus:ring-1 focus:ring-[#2563eb]"
                        />
                      </div>
                    </div>
                    
                    <div className="bg-[#f9fafb] p-4 rounded-lg border border-[#e5e7eb]">
                      <h3 className="font-medium text-[#374151] mb-3">Specializations</h3>
                      <div className="flex flex-wrap gap-2">
                        <Badge className="bg-[#2563eb] text-white cursor-pointer hover:bg-[#1d4ed8]">AI Research</Badge>
                        <Badge className="bg-[#2563eb] text-white cursor-pointer hover:bg-[#1d4ed8]">Machine Learning</Badge>
                        <Badge className="bg-[#2563eb] text-white cursor-pointer hover:bg-[#1d4ed8]">NLP</Badge>
                        <Badge className="bg-[#dbeafe] text-[#2563eb] cursor-pointer hover:bg-[#bfdbfe]">+ Add Specialization</Badge>
                      </div>
                    </div>
                  </TabsContent>
                  
                  <TabsContent value="social" className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <Label htmlFor="website" className="flex items-center gap-2 text-[#374151] font-medium">
                          <Globe className="w-4 h-4" />
                          Website
                        </Label>
                        <Input
                          id="website"
                          name="website"
                          value={profileData.website}
                          onChange={handleInputChange}
                          className="bg-white border-[#e5e7eb] focus:border-[#2563eb] focus:ring-1 focus:ring-[#2563eb]"
                        />
                      </div>
                      
                      <div className="space-y-2">
                        <Label htmlFor="twitter" className="flex items-center gap-2 text-[#374151] font-medium">
                          <span className="text-[#1da1f2]">𝕏</span>
                          Twitter
                        </Label>
                        <Input
                          id="twitter"
                          name="twitter"
                          value={profileData.twitter}
                          onChange={handleInputChange}
                          className="bg-white border-[#e5e7eb] focus:border-[#2563eb] focus:ring-1 focus:ring-[#2563eb]"
                        />
                      </div>
                      
                      <div className="space-y-2">
                        <Label htmlFor="linkedin" className="flex items-center gap-2 text-[#374151] font-medium">
                          <Link className="w-4 h-4 text-[#0077b5]" />
                          LinkedIn
                        </Label>
                        <Input
                          id="linkedin"
                          name="linkedin"
                          placeholder="https://linkedin.com/in/username"
                          className="bg-white border-[#e5e7eb] focus:border-[#2563eb] focus:ring-1 focus:ring-[#2563eb]"
                        />
                      </div>
                      
                      <div className="space-y-2">
                        <Label htmlFor="github" className="flex items-center gap-2 text-[#374151] font-medium">
                          <span className="text-[#333]">🐙</span>
                          GitHub
                        </Label>
                        <Input
                          id="github"
                          name="github"
                          placeholder="https://github.com/username"
                          className="bg-white border-[#e5e7eb] focus:border-[#2563eb] focus:ring-1 focus:ring-[#2563eb]"
                        />
                      </div>
                    </div>
                  </TabsContent>
                  
                  <div className="flex justify-end gap-3 pt-6 border-t mt-6">
                    <Button 
                      type="button" 
                      variant="outline" 
                      onClick={() => setIsEditModalOpen(false)}
                      className="border-[#e5e7eb] text-[#374151] hover:bg-gray-100"
                    >
                      Cancel
                    </Button>
                    <Button type="submit" className="flex items-center gap-2 bg-[#2563eb] hover:bg-[#1d4ed8]">
                      <Save className="w-4 h-4" />
                      Save Changes
                    </Button>
                  </div>
                </form>
              </Tabs>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}