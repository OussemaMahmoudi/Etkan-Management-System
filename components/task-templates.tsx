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
  Plus,
  Edit,
  Copy,
  Trash2,
  ChevronLeft,
  ChevronRight,
  Menu,
  X,
  Activity,
  Home,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Checkbox } from "@/components/ui/checkbox"
import { Bell, Check } from "lucide-react"

export function TaskTemplates() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true)
  const [searchQuery, setSearchQuery] = useState("")
  const [fieldFilter, setFieldFilter] = useState("all-fields")
  const [typeFilter, setTypeFilter] = useState("all-types")
  const [selectedTemplates, setSelectedTemplates] = useState<number[]>([])
  const [currentPage, setCurrentPage] = useState(1)
  const [rowsPerPage, setRowsPerPage] = useState(5)

  // Generate more templates for pagination demonstration
  const allTemplates = useMemo(() => {
    const baseTemplates = [
      {
        id: 1,
        name: "AI Paper Literature Review",
        description: "Standard literature review template for AI papers",
        field: "AI Research",
        type: "AI",
        priority: "High",
        lastUsed: "Jan 15, 2025",
        usage: 47,
        status: "Most Used",
      },
      {
        id: 2,
        name: "Medical Data Analysis",
        description: "Template for medical research data analysis tasks",
        field: "Medicine",
        type: "Custom",
        priority: "Med",
        lastUsed: "Jan 12, 2025",
        usage: 23,
        status: null,
      },
      {
        id: 3,
        name: "Engineering Code Review",
        description: "Standard template for engineering code review tasks",
        field: "Engineering",
        type: "Custom",
        priority: "Low",
        lastUsed: "Jan 10, 2025",
        usage: 15,
        status: null,
      },
      {
        id: 4,
        name: "Research Summary Report",
        description: "Template for creating research summary reports",
        field: "Literature",
        type: "AI",
        priority: "Med",
        lastUsed: "Jan 8, 2025",
        usage: 31,
        status: null,
      },
      {
        id: 5,
        name: "Peer Review Template",
        description: "Standard peer review template for academic papers",
        field: "AI Research",
        type: "Custom",
        priority: "High",
        lastUsed: "Jan 5, 2025",
        usage: 19,
        status: null,
      },
    ]

    // Generate more templates with realistic names
    const generatedTemplates = [...baseTemplates];
    const fields = ["AI Research", "Medicine", "Engineering", "Literature", "Physics", "Biology", "Chemistry"];
    const types = ["AI", "Custom"];
    const priorities = ["High", "Med", "Low"];
    
    const templateNames = [
      "Clinical Trial Data Analysis",
      "Quantum Computing Research Framework",
      "Neural Network Architecture Review",
      "Genomic Sequencing Protocol",
      "Scientific Paper Peer Review",
      "Data Visualization Dashboard",
      "Statistical Analysis Report",
      "Experimental Design Template",
      "Research Methodology Outline",
      "Literature Synthesis Framework",
      "Hypothesis Testing Protocol",
      "Case Study Analysis",
      "Systematic Review Template",
      "Meta-Analysis Framework",
      "Qualitative Research Coding",
      "Quantitative Data Processing",
      "Research Ethics Compliance",
      "Grant Proposal Outline",
      "Research Paper Abstract",
      "Technical Documentation"
    ];
    
    for (let i = 6; i <= 25; i++) {
      generatedTemplates.push({
        id: i,
        name: templateNames[i % templateNames.length],
        description: `Professional template for ${templateNames[i % templateNames.length].toLowerCase()}`,
        field: fields[i % fields.length],
        type: types[i % types.length],
        priority: priorities[i % priorities.length],
        lastUsed: `Jan ${i % 30 + 1}, 2025`,
        usage: Math.floor(Math.random() * 50) + 1,
        status: i % 7 === 0 ? "Most Used" : null,
      });
    }
    return generatedTemplates;
  }, [])

  // Filter templates based on search and filters
  const filteredTemplates = useMemo(() => {
    return allTemplates.filter(template => {
      // Search filter
      const matchesSearch = searchQuery === "" || 
        template.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        template.description.toLowerCase().includes(searchQuery.toLowerCase());
      
      // Field filter
      const matchesField = fieldFilter === "all-fields" || 
        template.field.toLowerCase() === fieldFilter.toLowerCase();
      
      // Type filter
      const matchesType = typeFilter === "all-types" || 
        template.type.toLowerCase() === typeFilter.toLowerCase();
      
      return matchesSearch && matchesField && matchesType;
    });
  }, [allTemplates, searchQuery, fieldFilter, typeFilter])

  // Pagination
  const totalPages = Math.ceil(filteredTemplates.length / rowsPerPage);
  const startIndex = (currentPage - 1) * rowsPerPage;
  const endIndex = startIndex + rowsPerPage;
  const paginatedTemplates = filteredTemplates.slice(startIndex, endIndex);

  // Selection helpers
  const allSelected = paginatedTemplates.length > 0 && 
    paginatedTemplates.every(template => selectedTemplates.includes(template.id));
  
  const someSelected = paginatedTemplates.some(template => selectedTemplates.includes(template.id)) && !allSelected;

  const handleSelectAll = (checked: boolean) => {
    if (checked) {
      const visibleIds = paginatedTemplates.map(template => template.id);
      setSelectedTemplates(visibleIds);
    } else {
      const visibleIds = paginatedTemplates.map(template => template.id);
      setSelectedTemplates(prev => prev.filter(id => !visibleIds.includes(id)));
    }
  };

  const handleSelectTemplate = (templateId: number, checked: boolean) => {
    if (checked) {
      setSelectedTemplates(prev => [...prev, templateId]);
    } else {
      setSelectedTemplates(prev => prev.filter(id => id !== templateId));
    }
  };

  const handleRowsPerPageChange = (value: string) => {
    setRowsPerPage(Number(value));
    setCurrentPage(1);
  };

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
  };

  const clearAllFilters = () => {
    setSearchQuery("");
    setFieldFilter("all-fields");
    setTypeFilter("all-types");
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "High":
        return "bg-[#f59e0b] text-white"
      case "Med":
        return "bg-[#2563eb] text-white"
      case "Low":
        return "bg-[#22c55e] text-white"
      default:
        return "bg-[#6b7280] text-white"
    }
  }

  const getTypeColor = (type: string) => {
    switch (type) {
      case "AI":
        return "bg-[#2563eb] text-white"
      case "Custom":
        return "bg-[#6b7280] text-white"
      default:
        return "bg-[#6b7280] text-white"
    }
  }

  // Generate page numbers for pagination
  const getPageNumbers = () => {
    const pageNumbers = [];
    const maxVisiblePages = 5;
    
    if (totalPages <= maxVisiblePages) {
      for (let i = 1; i <= totalPages; i++) {
        pageNumbers.push(i);
      }
    } else {
      pageNumbers.push(1);
      
      let startPage = Math.max(2, currentPage - 1);
      let endPage = Math.min(totalPages - 1, currentPage + 1);
      
      if (currentPage <= 3) {
        endPage = 4;
      }
      
      if (currentPage >= totalPages - 2) {
        startPage = totalPages - 3;
      }
      
      if (startPage > 2) {
        pageNumbers.push('...');
      }
      
      for (let i = startPage; i <= endPage; i++) {
        pageNumbers.push(i);
      }
      
      if (endPage < totalPages - 1) {
        pageNumbers.push('...');
      }
      
      pageNumbers.push(totalPages);
    }
    
    return pageNumbers;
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
              { href: "/task-templates", icon: Database, label: "Task Templates" , active: true },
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
                <h1 className="text-3xl font-semibold text-[#1f2937]">Task Templates</h1>
                <p className="text-[#6b7280]">Create and manage reusable task templates</p>
            </div>
            <div className="flex items-center gap-4">
              <div className="flex items-center justify-between">
                <a href="/create-template-form">
                  <Button className="bg-[#2563eb] hover:bg-[#1d4ed8]">
                    <Plus className="w-4 h-4 mr-2" />
                      Create New Template
                  </Button>
                </a>
              </div>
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
        </header>

        {/* Main Content Area */}
        <div className="flex-1 p-6">
          <div className="bg-white rounded-lg border border-[#e5e7eb]">
            <div className="p-6 border-b border-[#e5e7eb]">
              <div className="flex gap-4 mb-4">
                <div className="flex-1">
                  <Input 
                    placeholder="Search templates..." 
                    className="w-full" 
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                </div>
                <Select value={fieldFilter} onValueChange={setFieldFilter}>
                  <SelectTrigger className="w-40">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all-fields">All Fields</SelectItem>
                    <SelectItem value="AI Research">AI Research</SelectItem>
                    <SelectItem value="Medicine">Medicine</SelectItem>
                    <SelectItem value="Engineering">Engineering</SelectItem>
                    <SelectItem value="Literature">Literature</SelectItem>
                    <SelectItem value="Physics">Physics</SelectItem>
                    <SelectItem value="Biology">Biology</SelectItem>
                    <SelectItem value="Chemistry">Chemistry</SelectItem>
                  </SelectContent>
                </Select>
                <Select value={typeFilter} onValueChange={setTypeFilter}>
                  <SelectTrigger className="w-32">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all-types">All Types</SelectItem>
                    <SelectItem value="AI">AI</SelectItem>
                    <SelectItem value="Custom">Custom</SelectItem>
                  </SelectContent>
                </Select>
                <Button 
                  variant="outline" 
                  className="flex items-center gap-2 bg-[#2563eb] hover:text-white text-white hover:bg-[#1d4ed8]"
                  onClick={clearAllFilters}
                >
                  <X className="w-4 h-4" />
                  Clear Filters
                </Button>
              </div>
              <div className="flex items-center justify-between">
                <div className="text-sm text-[#6b7280]">
                  {filteredTemplates.length} {filteredTemplates.length === 1 ? 'template' : 'templates'} found
                  {selectedTemplates.length > 0 && ` • ${selectedTemplates.length} selected`}
                </div>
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
              </div>
            </div>

            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="w-12 text-center">
                      <Checkbox 
                        checked={allSelected}
                        onCheckedChange={handleSelectAll}
                        aria-label="Select all"
                      />
                    </TableHead>
                    <TableHead className="text-center">Template Name</TableHead>
                    <TableHead className="text-center">Field</TableHead>
                    <TableHead className="text-center">Type</TableHead>
                    <TableHead className="text-center">Priority</TableHead>
                    <TableHead className="text-center">Last Used</TableHead>
                    <TableHead className="text-center">Usage</TableHead>
                    <TableHead className="text-center">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {paginatedTemplates.length > 0 ? (
                    paginatedTemplates.map((template) => (
                      <TableRow key={template.id} className={selectedTemplates.includes(template.id) ? "bg-[#f0f5ff]" : ""}>
                        <TableCell className="text-center">
                          <Checkbox 
                            checked={selectedTemplates.includes(template.id)}
                            onCheckedChange={(checked) => handleSelectTemplate(template.id, checked as boolean)}
                            aria-label={`Select ${template.name}`}
                          />
                        </TableCell>
                        <TableCell>
                          <div>
                            <div className="flex items-center gap-2">
                              <span className="font-medium text-[#1f2937]">{template.name}</span>
                              {template.status && (
                                <Badge className="bg-[#22c55e] text-white text-xs">{template.status}</Badge>
                              )}
                            </div>
                            <p className="text-sm text-[#6b7280] mt-1">{template.description}</p>
                          </div>
                        </TableCell>
                        <TableCell className="text-center">
                          <span className="text-[#1f2937]">{template.field}</span>
                        </TableCell>
                        <TableCell className="text-center">
                          <Badge className={getTypeColor(template.type)}>{template.type}</Badge>
                        </TableCell>
                        <TableCell className="text-center">
                          <Badge className={getPriorityColor(template.priority)}>{template.priority}</Badge>
                        </TableCell>
                        <TableCell className="text-center">
                          <span className="text-[#6b7280]">{template.lastUsed}</span>
                        </TableCell>
                        <TableCell className="text-center">
                          <span className="text-[#1f2937]">{template.usage} times</span>
                        </TableCell>
                        <TableCell className="text-center">
                          <div className="flex items-center justify-center gap-2">
                            <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                              <Edit className="w-4 h-4" />
                            </Button>
                            <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                              <Copy className="w-4 h-4" />
                            </Button>
                            <Button variant="ghost" size="sm" className="h-8 w-8 p-0 text-red-600 hover:text-red-700">
                              <Trash2 className="w-4 h-4" />
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))
                  ) : (
                    <TableRow>
                      <TableCell colSpan={8} className="text-center py-8 text-[#6b7280]">
                        No templates found matching your filters. Try adjusting your search criteria.
                      </TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
            </div>

            {filteredTemplates.length > 0 && (
              <div className="p-6 border-t border-[#e5e7eb]">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-[#6b7280]">
                    Showing {startIndex + 1} to {Math.min(endIndex, filteredTemplates.length)} of {filteredTemplates.length} templates
                  </span>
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
                    <div className="flex gap-1">
                      {getPageNumbers().map((page, index) => (
                        page === '...' ? (
                          <span key={`ellipsis-${index}`} className="px-2 py-1 text-sm text-[#6b7280]">
                            ...
                          </span>
                        ) : (
                          <Button
                            key={page}
                            variant={currentPage === page ? "default" : "ghost"}
                            size="sm"
                            className={currentPage === page ? "bg-[#2563eb] text-white" : "text-[#6b7280]"}
                            onClick={() => handlePageChange(page as number)}
                          >
                            {page}
                          </Button>
                        )
                      ))}
                    </div>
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
        </div>
      </div>
    </div>
  )
}