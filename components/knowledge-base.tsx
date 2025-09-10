"use client"

import { useState, useMemo } from "react"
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
  Play,
  BookOpen,
  Video,
  FileCode,
  CheckSquare,
  BarChart,
  FileCheck,
  UsersIcon,
  Menu,
  X,
  Activity,
  Bell,
  Star,
  Trophy,
  Target,
  CheckCircle,
  Clock,
  Award,
  ChevronDown,
  ChevronUp,
  Brain,
  Zap,
  Bookmark,
  TrendingUp,
  CalendarDays,
  Lock,
  Unlock,
  GraduationCap,
  Rocket,
  Crown,
  Lightbulb,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"

interface BaseResource {
  id: number;
  title: string;
  type: string;
  icon: any;
  action: string;
  estimatedTime: number;
  completed?: boolean;
  level: "beginner" | "intermediate" | "advanced" | "expert";
  locked?: boolean;
}

interface FeaturedResource extends BaseResource {
  description: string;
  featured: true;
  field?: never;
}

interface RegularResource extends BaseResource {
  field: string;
  featured?: false;
  description?: never;
}

interface Quiz {
  id: number;
  title: string;
  description: string;
  questions: number;
  difficulty: string;
  relatedTo?: number;
  completed?: boolean;
  score?: number;
  level: "beginner" | "intermediate" | "advanced" | "expert";
  locked?: boolean;
}

type Resource = FeaturedResource | RegularResource;

// Mock user progress data
const initialUserProgress = {
  totalResources: 20,
  completedResources: 5,
  totalXp: 450,
  level: 2,
  streak: 7,
  achievements: [
    { name: "First Steps", icon: "👣", description: "Complete your first resource", achieved: true },
    { name: "Quick Learner", icon: "⚡", description: "Complete 3 resources in one week", achieved: true },
    { name: "Knowledge Seeker", icon: "🔍", description: "Explore 10+ resources", achieved: true },
    { name: "Week Warrior", icon: "📅", description: "7-day learning streak", achieved: true },
    { name: "Research Novice", icon: "📚", description: "Complete all beginner resources", achieved: false },
    { name: "Citation Master", icon: "📝", description: "Score 90%+ on citation quiz", achieved: false },
    { name: "Methodology Pro", icon: "🔬", description: "Complete all intermediate resources", achieved: false },
    { name: "Writing Guru", icon: "✍️", description: "Complete all advanced resources", achieved: false },
    { name: "Research Expert", icon: "🎓", description: "Complete all expert resources", achieved: false },
  ],
  recentlyCompleted: [1, 2, 5, 8, 11],
  currentLevel: "beginner" as "beginner" | "intermediate" | "advanced" | "expert",
};

const featuredResources: FeaturedResource[] = [
  {
    id: 1,
    title: "Academic Writing Fundamentals",
    description: "Learn the basics of academic writing standards and best practices.",
    type: "Writing",
    level: "beginner",
    icon: BookOpen,
    action: "View Guide",
    featured: true,
    estimatedTime: 25,
    completed: true,
  },
  {
    id: 2,
    title: "Introduction to Citations",
    description: "Get started with basic citation formats across different academic styles.",
    type: "Video",
    level: "beginner",
    icon: Play,
    action: "Watch Video",
    featured: true,
    estimatedTime: 18,
    completed: true,
  },
  {
    id: 3,
    title: "Research Review Toolkit",
    description: "Essential tools and templates for efficient research reviews.",
    type: "Tool",
    level: "intermediate",
    icon: FileCode,
    action: "Download",
    featured: true,
    estimatedTime: 15,
    completed: false,
  },
]

const allResources: RegularResource[] = [
  // Beginner Resources
  {
    id: 4,
    title: "Peer Review Basics",
    type: "Guide",
    field: "AI",
    icon: FileCheck,
    action: "View",
    estimatedTime: 20,
    level: "beginner",
    completed: true,
  },
  {
    id: 5,
    title: "APA Style Introduction",
    type: "Reference",
    field: "All",
    icon: BookOpen,
    action: "Download",
    estimatedTime: 10,
    level: "beginner",
    completed: true,
  },
  {
    id: 6,
    title: "Grammar Fundamentals",
    type: "Video",
    field: "Writing",
    icon: Video,
    action: "Watch",
    estimatedTime: 18,
    level: "beginner",
    completed: false,
  },
  {
    id: 7,
    title: "Basic LaTeX Templates",
    type: "Template",
    field: "Advanced",
    icon: FileCode,
    action: "Download",
    estimatedTime: 25,
    level: "beginner",
    completed: false,
  },
  
  // Intermediate Resources
  {
    id: 8,
    title: "Research Methodology Guide",
    type: "Guide",
    field: "Medicine",
    icon: BookOpen,
    action: "View",
    estimatedTime: 35,
    level: "intermediate",
    completed: true,
  },
  {
    id: 9,
    title: "Data Visualization Principles",
    type: "Example",
    field: "Data",
    icon: BarChart,
    action: "View",
    estimatedTime: 22,
    level: "intermediate",
    completed: false,
  },
  {
    id: 10,
    title: "Proofreading Checklist",
    type: "Checklist",
    field: "Quality",
    icon: CheckSquare,
    action: "Download",
    estimatedTime: 12,
    level: "intermediate",
    completed: false,
  },
  {
    id: 11,
    title: "Collaboration Guidelines",
    type: "Guide",
    field: "Team",
    icon: UsersIcon,
    action: "View",
    estimatedTime: 17,
    level: "intermediate",
    completed: true,
  },
  
  // Advanced Resources
  {
    id: 12,
    title: "Statistical Analysis Techniques",
    type: "Guide",
    field: "Data",
    icon: BarChart3,
    action: "View",
    estimatedTime: 30,
    level: "advanced",
    completed: false,
    locked: true,
  },
  {
    id: 13,
    title: "Advanced Literature Review",
    type: "Template",
    field: "Writing",
    icon: FileText,
    action: "Download",
    estimatedTime: 25,
    level: "advanced",
    completed: false,
    locked: true,
  },
  {
    id: 14,
    title: "Ethical Research Practices",
    type: "Guide",
    field: "All",
    icon: BookOpen,
    action: "View",
    estimatedTime: 20,
    level: "advanced",
    completed: false,
    locked: true,
  },
  
  // Expert Resources
  {
    id: 15,
    title: "Peer Review Mastery",
    type: "Guide",
    field: "All",
    icon: FileCheck,
    action: "View",
    estimatedTime: 40,
    level: "expert",
    completed: false,
    locked: true,
  },
  {
    id: 16,
    title: "Advanced Citation Systems",
    type: "Reference",
    field: "All",
    icon: BookOpen,
    action: "Download",
    estimatedTime: 30,
    level: "expert",
    completed: false,
    locked: true,
  },
  {
    id: 17,
    title: "Research Publication Strategies",
    type: "Guide",
    field: "All",
    icon: FileText,
    action: "View",
    estimatedTime: 35,
    level: "expert",
    completed: false,
    locked: true,
  },
]

const quizzes: Quiz[] = [
  {
    id: 1,
    title: "Academic Writing Basics",
    description: "Test your knowledge of academic writing standards",
    questions: 10,
    difficulty: "Beginner",
    relatedTo: 1,
    level: "beginner",
    completed: true,
    score: 85,
  },
  {
    id: 2,
    title: "Citation Fundamentals",
    description: "How well do you know basic citation formats?",
    questions: 8,
    difficulty: "Beginner",
    relatedTo: 2,
    level: "beginner",
    completed: false,
  },
  {
    id: 3,
    title: "Research Methodology",
    description: "Test your understanding of research methods",
    questions: 12,
    difficulty: "Intermediate",
    relatedTo: 8,
    level: "intermediate",
    completed: false,
  },
  {
    id: 4,
    title: "Advanced Analysis Techniques",
    description: "Challenging questions on statistical methods",
    questions: 15,
    difficulty: "Advanced",
    level: "advanced",
    completed: false,
    locked: true,
  },
]

export function KnowledgeBase() {
  const [searchQuery, setSearchQuery] = useState("")
  const [fieldFilter, setFieldFilter] = useState("all-fields")
  const [typeFilter, setTypeFilter] = useState("all-types")
  const [levelFilter, setLevelFilter] = useState("all-levels")
  const [activeTab, setActiveTab] = useState("writing-guidelines")
  const [isSidebarOpen, setIsSidebarOpen] = useState(true)
  const [userProgress, setUserProgress] = useState(initialUserProgress)
  const [expandedResource, setExpandedResource] = useState<number | null>(null)

  // Combine all resources for filtering
  const allResourcesCombined = useMemo(() => {
    return [...featuredResources, ...allResources];
  }, []);

  // Update resources with progress data and locking logic
  const resourcesWithProgress = useMemo(() => {
    return allResourcesCombined.map(resource => {
      const completed = userProgress.recentlyCompleted.includes(resource.id);
      
      // Determine if resource should be locked based on user's current level
      const levelOrder = ["beginner", "intermediate", "advanced", "expert"];
      const userLevelIndex = levelOrder.indexOf(userProgress.currentLevel);
      const resourceLevelIndex = levelOrder.indexOf(resource.level);
      
      const locked = resourceLevelIndex > userLevelIndex;
      
      return {
        ...resource,
        completed,
        locked
      };
    });
  }, [allResourcesCombined, userProgress]);

  // Filter resources based on search and filters
  const filteredResources = useMemo(() => {
    return resourcesWithProgress.filter(resource => {
      // Search filter
      const matchesSearch = searchQuery === "" || 
        resource.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        ("description" in resource && resource.description && resource.description.toLowerCase().includes(searchQuery.toLowerCase())) ||
        resource.type.toLowerCase().includes(searchQuery.toLowerCase()) ||
        ("field" in resource && resource.field && resource.field.toLowerCase().includes(searchQuery.toLowerCase()));
      
      // Field filter
      const matchesField = fieldFilter === "all-fields" || 
        ("field" in resource && resource.field && resource.field.toLowerCase() === fieldFilter.toLowerCase());
      
      // Type filter
      const matchesType = typeFilter === "all-types" || 
        resource.type.toLowerCase() === typeFilter.toLowerCase();
      
      // Level filter
      const matchesLevel = levelFilter === "all-levels" || 
        resource.level.toLowerCase() === levelFilter.toLowerCase();
      
      // Tab filter
      const matchesTab = activeTab === "writing-guidelines" || 
        (activeTab === "citation-formats" && (resource.type === "Reference" || resource.title.includes("Citation"))) ||
        (activeTab === "review-samples" && (resource.type === "Example" || resource.title.includes("Review"))) ||
        (activeTab === "tool-tutorials" && (resource.type === "Tool" || resource.type === "Video" || resource.title.includes("Tutorial"))) ||
        (activeTab === "quizzes" && resource.type === "Quiz");
      
      return matchesSearch && matchesField && matchesType && matchesLevel && matchesTab;
    });
  }, [resourcesWithProgress, searchQuery, fieldFilter, typeFilter, levelFilter, activeTab]);

  // Filter quizzes based on search and locking logic
  const filteredQuizzes = useMemo(() => {
    const levelOrder = ["beginner", "intermediate", "advanced", "expert"];
    const userLevelIndex = levelOrder.indexOf(userProgress.currentLevel);
    
    return quizzes.filter(quiz => {
      const quizLevelIndex = levelOrder.indexOf(quiz.level);
      const locked = quizLevelIndex > userLevelIndex;
      
      const matchesSearch = searchQuery === "" || 
        quiz.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        quiz.description.toLowerCase().includes(searchQuery.toLowerCase());
      
      return matchesSearch && !locked;
    });
  }, [searchQuery, userProgress]);

  // Separate resources back into featured and regular
  const filteredFeaturedResources = filteredResources.filter((resource): resource is FeaturedResource => 
    "featured" in resource && resource.featured === true
  );
  const filteredRegularResources = filteredResources.filter((resource): resource is RegularResource => 
    !("featured" in resource && resource.featured === true)
  );

  // Clear all filters
  const clearAllFilters = () => {
    setSearchQuery("");
    setFieldFilter("all-fields");
    setTypeFilter("all-types");
    setLevelFilter("all-levels");
  };

  // Mark resource as completed
  const markAsCompleted = (id: number) => {
    const resource = resourcesWithProgress.find(r => r.id === id);
    if (!resource) return;
    
    setUserProgress(prev => {
      const newCompleted = [...prev.recentlyCompleted, id];
      const completedCount = newCompleted.length;
      
      // Check if user should level up
      const levelOrder = ["beginner", "intermediate", "advanced", "expert"];
      let currentLevel = prev.currentLevel;
      let newAchievements = [...prev.achievements];
      
      if (completedCount >= 5 && currentLevel === "beginner") {
        currentLevel = "intermediate";
        newAchievements = newAchievements.map(a => 
          a.name === "Research Novice" ? {...a, achieved: true} : a
        );
      } else if (completedCount >= 10 && currentLevel === "intermediate") {
        currentLevel = "advanced";
        newAchievements = newAchievements.map(a => 
          a.name === "Methodology Pro" ? {...a, achieved: true} : a
        );
      } else if (completedCount >= 15 && currentLevel === "advanced") {
        currentLevel = "expert";
        newAchievements = newAchievements.map(a => 
          a.name === "Writing Guru" ? {...a, achieved: true} : a
        );
      } else if (completedCount >= 20 && currentLevel === "expert") {
        newAchievements = newAchievements.map(a => 
          a.name === "Research Expert" ? {...a, achieved: true} : a
        );
      }
      
      return {
        ...prev,
        completedResources: completedCount,
        recentlyCompleted: newCompleted,
        totalXp: prev.totalXp + 50,
        currentLevel,
        achievements: newAchievements
      };
    });
  };

  // Start a quiz
  const startQuiz = (quizId: number) => {
    // In a real app, this would navigate to the quiz page
    alert(`Starting quiz: ${quizzes.find(q => q.id === quizId)?.title}`);
  };

  const getActionButton = (resource: Resource | Quiz) => {
    if (resource.completed) {
      return (
        <Button className="w-full bg-green-100 text-green-800 hover:bg-green-200 font-medium" disabled>
          <CheckCircle className="w-4 h-4 mr-2" />
          Completed
        </Button>
      );
    }
    
    if (resource.locked) {
      return (
        <Button className="w-full bg-gray-100 text-gray-500 font-medium" disabled>
          <Lock className="w-4 h-4 mr-2" />
          Complete previous levels
        </Button>
      );
    }
    
    const baseClasses = "w-full text-white font-medium";
    
    return (
      <Button 
        className={`${baseClasses} bg-[#2563eb] hover:bg-[#1d4ed8]`}
        onClick={() => "featured" in resource ? markAsCompleted(resource.id) : startQuiz(resource.id)}
      >
        {"featured" in resource ? resource.action : "Start Quiz"}
      </Button>
    );
  };

  // Calculate overall progress percentage
  const overallProgress = Math.round((userProgress.completedResources / userProgress.totalResources) * 100);

  // Get level progress
  const getLevelProgress = (level: string) => {
    const levelResources = allResourcesCombined.filter(r => r.level === level);
    const completedLevelResources = levelResources.filter(r => userProgress.recentlyCompleted.includes(r.id));
    return Math.round((completedLevelResources.length / levelResources.length) * 100);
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
              { href: "/researcher-analytics", icon: Activity, label: "Analytics" },
              { href: "/knowledge-base", icon: Database, label: "Knowledge Base" , active: true },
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
            <div>
              <h1 className="text-3xl font-semibold text-[#1f2937] mb-2">Knowledge Base</h1>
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

        {/* Main Content Area */}
        <div className="flex-1 p-6 overflow-auto">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
            {/* Left Column - Main Content */}
            <div className="lg:col-span-3">
              {/* Progress Overview Card */}
              <Card className="mb-6 border-[#e5e7eb]">
                <CardHeader className="pb-3">
                  <CardTitle className="text-lg font-semibold flex items-center">
                    <Target className="w-5 h-5 mr-2 text-[#2563eb]" />
                    Your Learning Journey
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                    <div className="flex flex-col items-center p-4 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-lg border border-blue-100">
                      <div className="text-2xl font-bold text-[#2563eb]">{userProgress.completedResources}/{userProgress.totalResources}</div>
                      <div className="text-sm text-[#6b7280]">Completed</div>
                    </div>
                    <div className="flex flex-col items-center p-4 bg-gradient-to-br from-amber-50 to-orange-50 rounded-lg border border-amber-100">
                      <div className="text-2xl font-bold text-amber-600 flex items-center">
                        <Rocket className="w-5 h-5 mr-1" />
                        {userProgress.level}
                      </div>
                      <div className="text-sm text-[#6b7280]">Current Level</div>
                    </div>
                    <div className="flex flex-col items-center p-4 bg-gradient-to-br from-green-50 to-emerald-50 rounded-lg border border-green-100">
                      <div className="text-2xl font-bold text-green-600">{userProgress.streak}</div>
                      <div className="text-sm text-[#6b7280]">Day Streak</div>
                    </div>
                    <div className="flex flex-col items-center p-4 bg-gradient-to-br from-purple-50 to-violet-50 rounded-lg border border-purple-100">
                      <div className="text-2xl font-bold text-purple-600">{userProgress.totalXp}</div>
                      <div className="text-sm text-[#6b7280]">Total XP</div>
                    </div>
                  </div>
                  
                  <div className="mb-6">
                    <div className="flex justify-between text-sm mb-2">
                      <span className="font-medium">Overall Progress</span>
                      <span className="font-semibold">{overallProgress}%</span>
                    </div>
                    <div className="h-3 w-full bg-gradient-to-r from-blue-500 via-purple-500 to-green-500 rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-white transition-all duration-500 ease-out"
                        style={{ width: `${100 - overallProgress}%`, marginLeft: 'auto' }}
                      />
                    </div>
                    <div className="flex justify-between text-xs text-[#6b7280] mt-1">
                      <span>0%</span>
                      <span>100%</span>
                    </div>
                  </div>

                  {/* Level Progress */}
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {["beginner", "intermediate", "advanced", "expert"].map((level) => {
                      const progress = getLevelProgress(level);
                      const isCurrentLevel = userProgress.currentLevel === level;
                      const isUnlocked = ["beginner", "intermediate", "advanced", "expert"].indexOf(level) <= 
                                        ["beginner", "intermediate", "advanced", "expert"].indexOf(userProgress.currentLevel);
                      
                      return (
                        <div key={level} className={`flex flex-col items-center p-3 rounded-lg border ${
                          isCurrentLevel 
                            ? "bg-gradient-to-br from-blue-50 to-indigo-50 border-blue-200" 
                            : isUnlocked
                              ? "bg-gray-50 border-gray-200"
                              : "bg-gray-100 border-gray-300 opacity-70"
                        }`}>
                          <div className="flex items-center mb-2">
                            {isCurrentLevel ? (
                              <Rocket className="w-4 h-4 mr-1 text-blue-500" />
                            ) : isUnlocked ? (
                              <Unlock className="w-4 h-4 mr-1 text-gray-500" />
                            ) : (
                              <Lock className="w-4 h-4 mr-1 text-gray-400" />
                            )}
                            <span className="text-sm font-medium capitalize">{level}</span>
                          </div>
                          <div className="text-lg font-bold">{progress}%</div>
                        </div>
                      );
                    })}
                  </div>
                </CardContent>
              </Card>

              {/* Search and Filters */}
              <Card className="mb-6 border-[#e5e7eb]">
                <CardContent className="pt-6">
                  <div className="flex items-center gap-4 mb-4 flex-wrap">
                    <div className="flex-1 max-w-md bg-white">
                      <Input
                        placeholder="Search by title, topic, or tag..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full"
                      />
                    </div>
                    <Select value={fieldFilter} onValueChange={setFieldFilter}>
                      <SelectTrigger className="w-48 bg-white">
                        <SelectValue placeholder="All Fields" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all-fields">All Fields</SelectItem>
                        <SelectItem value="ai">AI</SelectItem>
                        <SelectItem value="medicine">Medicine</SelectItem>
                        <SelectItem value="data">Data Science</SelectItem>
                        <SelectItem value="writing">Writing</SelectItem>
                        <SelectItem value="quality">Quality</SelectItem>
                        <SelectItem value="team">Team</SelectItem>
                        <SelectItem value="advanced">Advanced</SelectItem>
                        <SelectItem value="all">All</SelectItem>
                      </SelectContent>
                    </Select>
                    <Button 
                      variant="outline" 
                      className="flex items-center gap-2 bg-[#2563eb] text-white hover:text-white hover:bg-[#1d4ed8]"
                      onClick={clearAllFilters}
                    >
                      <X className="w-4 h-4" />
                      Clear Filters
                    </Button>
                  </div>

                  <div className="flex items-center gap-4 flex-wrap">
                    <Select value={typeFilter} onValueChange={setTypeFilter}>
                      <SelectTrigger className="w-48 bg-white">
                        <SelectValue placeholder="All Types" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all-types">All Types</SelectItem>
                        <SelectItem value="guide">Guide</SelectItem>
                        <SelectItem value="video">Video</SelectItem>
                        <SelectItem value="template">Template</SelectItem>
                        <SelectItem value="reference">Reference</SelectItem>
                        <SelectItem value="checklist">Checklist</SelectItem>
                        <SelectItem value="example">Example</SelectItem>
                        <SelectItem value="tool">Tool</SelectItem>
                      </SelectContent>
                    </Select>
                    <Select value={levelFilter} onValueChange={setLevelFilter}>
                      <SelectTrigger className="w-48 bg-white">
                        <SelectValue placeholder="All Levels" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all-levels">All Levels</SelectItem>
                        <SelectItem value="beginner">Beginner</SelectItem>
                        <SelectItem value="intermediate">Intermediate</SelectItem>
                        <SelectItem value="advanced">Advanced</SelectItem>
                        <SelectItem value="expert">Expert</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </CardContent>
              </Card>

              {/* Results counter */}
              <div className="text-sm text-[#6b7280] mb-4">
                {activeTab === 'quizzes' 
                  ? `${filteredQuizzes.length} ${filteredQuizzes.length === 1 ? 'quiz' : 'quizzes'} found` 
                  : `${filteredResources.length} ${filteredResources.length === 1 ? 'resource' : 'resources'} found`}
              </div>

              {/* Category Tabs */}
              <Tabs value={activeTab} onValueChange={setActiveTab} className="mb-6">
                <TabsList className="grid w-full grid-cols-5">
                  <TabsTrigger value="writing-guidelines">Writing</TabsTrigger>
                  <TabsTrigger value="citation-formats">Citation</TabsTrigger>
                  <TabsTrigger value="review-samples">Samples</TabsTrigger>
                  <TabsTrigger value="tool-tutorials">Tools</TabsTrigger>
                  <TabsTrigger value="quizzes">Quizzes</TabsTrigger>
                </TabsList>
              </Tabs>

              {/* Quizzes Section */}
              {activeTab === "quizzes" && (
                <div className="mb-8">
                  <div className="flex items-center gap-2 mb-4">
                    <h2 className="text-xl font-semibold text-[#1f2937]">Test Your Knowledge</h2>
                    <Brain className="w-5 h-5 text-[#2563eb]" />
                  </div>
                  
                  {filteredQuizzes.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {filteredQuizzes.map((quiz) => (
                        <Card key={quiz.id} className="border border-[#e5e7eb] hover:shadow-md transition-shadow">
                          <CardHeader className="pb-3">
                            <div className="flex items-center justify-between mb-3">
                              <div className="w-12 h-12 bg-gradient-to-br from-blue-100 to-indigo-100 rounded-lg flex items-center justify-center">
                                <Brain className="w-6 h-6 text-indigo-600" />
                              </div>
                              <Badge className={
                                quiz.difficulty === "Beginner" ? "bg-green-500" :
                                quiz.difficulty === "Intermediate" ? "bg-amber-500" :
                                "bg-red-500"
                              }>
                                {quiz.difficulty}
                              </Badge>
                            </div>
                            <CardTitle className="text-lg font-semibold text-[#1f2937] mb-2">{quiz.title}</CardTitle>
                            <p className="text-sm text-[#6b7280]">{quiz.description}</p>
                          </CardHeader>
                          <CardContent className="pt-0">
                            <div className="flex items-center justify-between text-sm text-[#6b7280] mb-4">
                              <span>{quiz.questions} questions</span>
                              {quiz.relatedTo && (
                                <span>Related to: {allResourcesCombined.find(r => r.id === quiz.relatedTo)?.title}</span>
                              )}
                            </div>
                            
                            {quiz.completed ? (
                              <div className="mb-3">
                                <div className="flex justify-between text-xs mb-1">
                                  <span>Completed</span>
                                  <span>Score: {quiz.score}%</span>
                                </div>
                                <div className="h-2 w-full bg-gradient-to-r from-blue-500 to-green-500 rounded-full overflow-hidden">
                                  <div 
                                    className="h-full bg-white transition-all duration-500 ease-out"
                                    style={{ width: `${100 - quiz.score}%`, marginLeft: 'auto' }}
                                  />
                                </div>
                              </div>
                            ) : null}
                            
                            {getActionButton(quiz)}
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  ) : (
                    <div className="text-center py-12 bg-white rounded-lg border border-dashed border-[#e5e7eb]">
                      <div className="w-16 h-16 mx-auto mb-4 bg-[#f3f4f6] rounded-full flex items-center justify-center">
                        <Brain className="w-8 h-8 text-[#6b7280]" />
                      </div>
                      <h3 className="text-lg font-medium text-[#1f2937] mb-2">No quizzes found</h3>
                      <p className="text-[#6b7280]">Try adjusting your search criteria</p>
                    </div>
                  )}
                </div>
              )}

              {/* Featured Resources */}
              {activeTab !== "quizzes" && filteredFeaturedResources.length > 0 && (
                <div className="mb-8">
                  <div className="flex items-center gap-2 mb-4">
                    <h2 className="text-xl font-semibold text-[#1f2937]">Featured Resources</h2>
                    <Star className="w-5 h-5 text-yellow-500" />
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {filteredFeaturedResources.map((resource) => {
                      const IconComponent = resource.icon
                      return (
                        <Card key={resource.id} className="border border-[#e5e7eb] hover:shadow-md transition-shadow">
                          <CardHeader className="pb-3">
                            <div className="flex items-center justify-between mb-3">
                              <div className="w-12 h-12 bg-gradient-to-br from-amber-100 to-orange-100 rounded-lg flex items-center justify-center">
                                <IconComponent className="w-6 h-6 text-amber-600" />
                              </div>
                              <Badge className="bg-gradient-to-r from-amber-500 to-orange-500 text-white">Featured</Badge>
                            </div>
                            <CardTitle className="text-lg font-semibold text-[#1f2937] mb-2">{resource.title}</CardTitle>
                            <p className="text-sm text-[#6b7280] line-clamp-2">{resource.description}</p>
                          </CardHeader>
                          <CardContent className="pt-0">
                            <div className="flex items-center gap-4 mb-4 text-sm">
                              <Badge variant="outline">{resource.type}</Badge>
                              <Badge variant="outline" className="capitalize">{resource.level}</Badge>
                            </div>
                            
                            <div className="flex items-center justify-between text-xs text-[#6b7280] mb-3">
                              <div className="flex items-center">
                                <Clock className="w-3 h-3 mr-1" />
                                {resource.estimatedTime} min
                              </div>
                              {resource.locked && (
                                <span className="text-amber-600 flex items-center">
                                  <Lock className="w-3 h-3 mr-1" />
                                  Complete previous levels
                                </span>
                              )}
                            </div>
                            
                            {getActionButton(resource)}
                          </CardContent>
                        </Card>
                      )
                    })}
                  </div>
                </div>
              )}

              {/* All Resources */}
              {activeTab !== "quizzes" && (
                <div className="mb-8">
                  <div className="flex items-center justify-between mb-4">
                    <h2 className="text-xl font-semibold text-[#1f2937]">Learning Path</h2>
                    <span className="text-sm text-[#6b7280]">
                      Showing {filteredRegularResources.length} of {allResources.length} resources
                    </span>
                  </div>
                  
                  {filteredRegularResources.length > 0 ? (
                    <div className="space-y-8">
                      {["beginner", "intermediate", "advanced", "expert"].map((level) => {
                        const levelResources = filteredRegularResources.filter(r => r.level === level);
                        if (levelResources.length === 0) return null;
                        
                        const completedCount = levelResources.filter(r => r.completed).length;
                        const totalCount = levelResources.length;
                        const progress = Math.round((completedCount / totalCount) * 100);
                        const isUnlocked = ["beginner", "intermediate", "advanced", "expert"].indexOf(level) <= 
                                          ["beginner", "intermediate", "advanced", "expert"].indexOf(userProgress.currentLevel);
                        
                        return (
                          <div key={level} className="border border-[#e5e7eb] rounded-lg bg-white p-5">
                            <div className="flex items-center justify-between mb-4">
                              <div className="flex items-center">
                                {level === "beginner" && <GraduationCap className="w-5 h-5 mr-2 text-blue-500" />}
                                {level === "intermediate" && <Lightbulb className="w-5 h-5 mr-2 text-amber-500" />}
                                {level === "advanced" && <Rocket className="w-5 h-5 mr-2 text-purple-500" />}
                                {level === "expert" && <Crown className="w-5 h-5 mr-2 text-yellow-500" />}
                                <h3 className="text-lg font-semibold capitalize">{level} Level</h3>
                                {!isUnlocked && (
                                  <Badge variant="outline" className="ml-3 bg-gray-100">
                                    <Lock className="w-3 h-3 mr-1" />
                                    Locked
                                  </Badge>
                                )}
                              </div>
                              <div className="text-sm text-[#6b7280]">
                                {completedCount}/{totalCount} completed
                              </div>
                            </div>
                            
                            <div className="mb-4">
                              <div className="flex justify-between text-xs mb-1">
                                <span>Level Progress</span>
                                <span>{progress}%</span>
                              </div>
                              <div className="h-2 w-full bg-gray-200 rounded-full overflow-hidden">
                                <div 
                                  className="h-full bg-gradient-to-r from-blue-500 to-green-500 transition-all duration-500 ease-out"
                                  style={{ width: `${progress}%` }}
                                />
                              </div>
                            </div>
                            
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                              {levelResources.map((resource) => {
                                const IconComponent = resource.icon
                                return (
                                  <Card key={resource.id} className="border border-[#e5e7eb] hover:shadow-md transition-shadow">
                                    <CardHeader className="pb-3">
                                      <div className="w-12 h-12 bg-gradient-to-br from-blue-100 to-indigo-100 rounded-lg flex items-center justify-center mb-3">
                                        <IconComponent className="w-6 h-6 text-indigo-600" />
                                      </div>
                                      <CardTitle className="text-base font-semibold text-[#1f2937] mb-2">{resource.title}</CardTitle>
                                    </CardHeader>
                                    <CardContent className="pt-0">
                                      <div className="flex items-center gap-2 mb-3 text-sm">
                                        <Badge variant="outline">{resource.type}</Badge>
                                        <Badge variant="outline">{resource.field}</Badge>
                                      </div>
                                      
                                      <div className="flex items-center justify-between text-xs text-[#6b7280] mb-3">
                                        <div className="flex items-center">
                                          <Clock className="w-3 h-3 mr-1" />
                                          {resource.estimatedTime} min
                                        </div>
                                        {resource.locked && (
                                          <span className="text-amber-600 flex items-center">
                                            <Lock className="w-3 h-3 mr-1" />
                                            Complete previous levels
                                          </span>
                                        )}
                                      </div>
                                      
                                      {getActionButton(resource)}
                                    </CardContent>
                                  </Card>
                                )
                              })}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  ) : (
                    <div className="text-center py-12 bg-white rounded-lg border border-dashed border-[#e5e7eb]">
                      <div className="w-16 h-16 mx-auto mb-4 bg-[#f3f4f6] rounded-full flex items-center justify-center">
                        <Search className="w-8 h-8 text-[#6b7280]" />
                      </div>
                      <h3 className="text-lg font-medium text-[#1f2937] mb-2">No resources found</h3>
                      <p className="text-[#6b7280]">Try adjusting your search criteria or filters</p>
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Right Column - Achievements */}
            <div className="lg:col-span-1">
              <Card className="sticky border-[#e5e7eb]">
                <CardHeader>
                  <CardTitle className="text-lg font-semibold flex items-center">
                    <Trophy className="w-5 h-5 mr-2 text-yellow-500" />
                    Your Achievements
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4 max-h-[calc(100vh-200px)] overflow-y-auto pr-2">
                    {userProgress.achievements.map((achievement, index) => (
                      <div key={index} className={`flex items-start p-3 rounded-lg border ${
                        achievement.achieved 
                          ? "bg-gradient-to-r from-amber-50 to-yellow-50 border-amber-200" 
                          : "bg-gray-50 border-gray-200 opacity-70"
                      }`}>
                        <div className={`text-2xl mr-3 ${achievement.achieved ? "" : "grayscale"}`}>
                          {achievement.icon}
                        </div>
                        <div>
                          <h4 className={`font-medium ${achievement.achieved ? "text-amber-800" : "text-gray-500"}`}>
                            {achievement.name}
                          </h4>
                          <p className={`text-xs ${achievement.achieved ? "text-amber-600" : "text-gray-400"}`}>
                            {achievement.description}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                  
                  {/* Stats section */}
                  <div className="mt-6 pt-4 border-t border-gray-200">
                    <h4 className="font-medium text-[#1f2937] mb-3">Learning Stats</h4>
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center text-sm text-[#6b7280]">
                          <TrendingUp className="w-4 h-4 mr-2 text-green-500" />
                          <span>Weekly Progress</span>
                        </div>
                        <span className="font-medium text-green-600">+12%</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center text-sm text-[#6b7280]">
                          <CalendarDays className="w-4 h-4 mr-2 text-blue-500" />
                          <span>Active Days</span>
                        </div>
                        <span className="font-medium">5/7</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center text-sm text-[#6b7280]">
                          <Clock className="w-4 h-4 mr-2 text-purple-500" />
                          <span>Time Spent</span>
                        </div>
                        <span className="font-medium">12h 45m</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}