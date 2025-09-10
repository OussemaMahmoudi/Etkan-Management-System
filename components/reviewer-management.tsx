"use client";
import { useState, useMemo } from "react";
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
  Plus,
  SnowflakeIcon as Freeze,
  Flag,
  MessageSquare,
  Award,
  Edit,
  ChevronLeft,
  ChevronRight,
  Menu,
  X,
  Activity,
  CheckCircle,
  Home,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Checkbox } from "@/components/ui/checkbox";
import { toast, Toaster } from "sonner";

export function ReviewerManagement() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  // --- MODAL STATES ---
  const [freezeModalOpen, setFreezeModalOpen] = useState(false);
  const [flagModalOpen, setFlagModalOpen] = useState(false);
  const [messageModalOpen, setMessageModalOpen] = useState(false);
  const [awardModalOpen, setAwardModalOpen] = useState(false);
  const [permissionsModalOpen, setPermissionsModalOpen] = useState(false);
  const [selectedAction, setSelectedAction] = useState("");
  const [actionMessage, setActionMessage] = useState("");
  const [xpAmount, setXpAmount] = useState("");
  const [freezeDuration, setFreezeDuration] = useState("7");

  // --- 1. GENERATE STATIC DATA ---
  const allReviewers = useMemo(() => {
    const baseReviewers = [
      { id: 1, name: "David Miller", email: "david.miller@example.com", avatar: "/professional-man-researcher.png", rank: "Silver", department: "AI Research", slaCompliance: 98, accuracy: 95, status: "Active" },
      { id: 2, name: "Emily Chen", email: "emily.chen@example.com", avatar: "/professional-woman-researcher.png", rank: "Gold", department: "Data Science", slaCompliance: 100, accuracy: 98, status: "Active" },
      { id: 3, name: "Marcus Johnson", email: "marcus.johnson@example.com", avatar: "/professional-man-researcher.png", rank: "Bronze", department: "Technical Writing", slaCompliance: 65, accuracy: 72, status: "Inactive" },
      { id: 4, name: "Sophia Williams", email: "sophia.williams@example.com", avatar: "/professional-woman-scientist.png", rank: "Platinum", department: "AI Research", slaCompliance: 97, accuracy: 99, status: "Active" },
      { id: 5, name: "James Rodriguez", email: "james.rodriguez@example.com", avatar: "/professional-man-researcher.png", rank: "Silver", department: "Data Science", slaCompliance: 88, accuracy: 92, status: "Suspended" },
    ];

    const generatedReviewers = [];
    const ranks = ["Platinum", "Gold", "Silver", "Bronze"];
    const departments = ["AI Research", "Data Science", "Technical Writing"];
    const statuses = ["Active", "Inactive", "Suspended"];
    const slaValues = [85, 90, 95, 80, 75, 88, 92, 78, 85, 90];
    const accuracyValues = [88, 92, 85, 78, 80, 95, 90, 82, 87, 93];

    for (let i = 0; i < 50; i++) {
      const base = baseReviewers[i % baseReviewers.length];
      generatedReviewers.push({
        ...base,
        id: i + 1,
        name: `${base.name.split(" ")[0]} ${i + 1}`,
        rank: ranks[i % ranks.length],
        department: departments[i % departments.length],
        status: statuses[i % statuses.length],
        slaCompliance: slaValues[i % slaValues.length],
        accuracy: accuracyValues[i % accuracyValues.length],
      });
    }
    return generatedReviewers;
  }, []);

  // --- 2. FILTER STATE ---
  const [searchQuery, setSearchQuery] = useState("");
  const [departmentFilter, setDepartmentFilter] = useState("all-departments");
  const [rankFilter, setRankFilter] = useState("all-ranks");
  const [statusFilter, setStatusFilter] = useState("all-status");

  // --- 3. SELECTION STATE ---
  const [selectedReviewers, setSelectedReviewers] = useState<number[]>([]);

  // --- 4. PAGINATION STATE ---
  const [currentPage, setCurrentPage] = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState(10);

  // --- 5. FILTERED REVIEWERS ---
  const filteredReviewers = useMemo(() => {
    return allReviewers.filter((reviewer) => {
      const matchesSearch =
        searchQuery === "" ||
        reviewer.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        reviewer.email.toLowerCase().includes(searchQuery.toLowerCase());

      const matchesDepartment =
        departmentFilter === "all-departments" ||
        reviewer.department.toLowerCase() === departmentFilter.toLowerCase().replace("-", " ");

      const matchesRank = rankFilter === "all-ranks" || reviewer.rank.toLowerCase() === rankFilter.toLowerCase();

      const matchesStatus = statusFilter === "all-status" || reviewer.status.toLowerCase() === statusFilter.toLowerCase();

      return matchesSearch && matchesDepartment && matchesRank && matchesStatus;
    });
  }, [allReviewers, searchQuery, departmentFilter, rankFilter, statusFilter]);

  // --- 6. DERIVED STATE FOR PAGINATION ---
  const totalPages = Math.ceil(filteredReviewers.length / rowsPerPage);
  const startIndex = (currentPage - 1) * rowsPerPage;
  const endIndex = startIndex + rowsPerPage;
  const paginatedReviewers = filteredReviewers.slice(startIndex, endIndex);

  // --- 7. SELECTION HELPERS ---
  const allSelected =
    paginatedReviewers.length > 0 && paginatedReviewers.every((reviewer) => selectedReviewers.includes(reviewer.id));

  const someSelected =
    paginatedReviewers.some((reviewer) => selectedReviewers.includes(reviewer.id)) && !allSelected;

  const handleSelectAll = (checked: boolean) => {
    if (checked) {
      const visibleIds = paginatedReviewers.map((reviewer) => reviewer.id);
      setSelectedReviewers(visibleIds);
    } else {
      const visibleIds = paginatedReviewers.map((reviewer) => reviewer.id);
      setSelectedReviewers((prev) => prev.filter((id) => !visibleIds.includes(id)));
    }
  };

  const handleSelectReviewer = (reviewerId: number, checked: boolean) => {
    if (checked) {
      setSelectedReviewers((prev) => [...prev, reviewerId]);
    } else {
      setSelectedReviewers((prev) => prev.filter((id) => id !== reviewerId));
    }
  };

  // --- 8. HELPER FUNCTIONS ---
  const getRankColor = (rank: string) => {
    switch (rank) {
      case "Platinum":
        return "bg-[#e5e7eb] text-[#1f2937]";
      case "Gold":
        return "bg-[#f59e0b] text-white";
      case "Silver":
        return "bg-[#6b7280] text-white";
      case "Bronze":
        return "bg-[#cd7f32] text-white";
      default:
        return "bg-[#6b7280] text-white";
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Active":
        return "bg-[#22c55e]";
      case "Inactive":
        return "bg-[#6b7280]";
      case "Suspended":
        return "bg-[#ef4444]";
      default:
        return "bg-[#6b7280]";
    }
  };

  const getProgressColor = (value: number) => {
    if (value >= 90) return "#22c55e";
    if (value >= 70) return "#f59e0b";
    return "#ef4444";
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
    setDepartmentFilter("all-departments");
    setRankFilter("all-ranks");
    setStatusFilter("all-status");
  };

  // Calculate performance metrics for the sidebar
  const performanceMetrics = useMemo(() => {
    if (filteredReviewers.length === 0) return { avgSla: 0, avgAccuracy: 0, flaggedCount: 0 };

    const totalSla = filteredReviewers.reduce((sum, reviewer) => sum + reviewer.slaCompliance, 0);
    const totalAccuracy = filteredReviewers.reduce((sum, reviewer) => sum + reviewer.accuracy, 0);
    const flaggedCount = filteredReviewers.filter((r) => r.status === "Suspended").length;

    return {
      avgSla: Math.round(totalSla / filteredReviewers.length),
      avgAccuracy: Math.round(totalAccuracy / filteredReviewers.length),
      flaggedCount,
    };
  }, [filteredReviewers]);

  // --- ACTION HANDLERS ---
  const handleActionClick = (action: string) => {
    if (selectedReviewers.length === 0) return;

    setSelectedAction(action);
    switch (action) {
      case "freeze":
        setFreezeModalOpen(true);
        break;
      case "flag":
        setFlagModalOpen(true);
        break;
      case "message":
        setMessageModalOpen(true);
        break;
      case "award":
        setAwardModalOpen(true);
        break;
      case "permissions":
        setPermissionsModalOpen(true);
        break;
    }
  };

  const handleActionSubmit = () => {
    console.log(`Performing ${selectedAction} action on reviewers:`, selectedReviewers);

    setActionMessage("");
    setXpAmount("");
    setFreezeDuration("7");

    switch (selectedAction) {
      case "freeze":
        setFreezeModalOpen(false);
        break;
      case "flag":
        setFlagModalOpen(false);
        break;
      case "message":
        setMessageModalOpen(false);
        break;
      case "award":
        setAwardModalOpen(false);
        break;
      case "permissions":
        setPermissionsModalOpen(false);
        break;
    }

    // Show toast notification
    toast.success(`Action "${selectedAction}" completed successfully for ${selectedReviewers.length} reviewers`, {
      icon: <CheckCircle className="w-5 h-5" />,
      style: {
        backgroundColor: "#f0fdf4",
        color: "#166534",
        border: "1px solid #22c55e",
        borderRadius: "8px",
        padding: "16px",
      },
      duration: 3000,
    });
  };

  const getSelectedReviewerNames = () => {
    return allReviewers
      .filter((reviewer) => selectedReviewers.includes(reviewer.id))
      .map((reviewer) => reviewer.name)
      .join(", ");
  };

  return (
    <div className="flex bg-[#f3f4f6]">
      {/* Toast Provider */}
      <Toaster position="top-right" richColors />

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
              { href: "/reviewer-management", icon: Users, label: "Reviewer Management", active: true },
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
              <h1 className="text-2xl font-semibold text-[#1f2937]">Reviewer Management</h1>
              <p className="text-[#6b7280]">Manage reviewer accounts, performance, and permissions</p>
            </div>

            <div className="flex items-center gap-4">
              <a href="/add-reviewer-form">
                <Button className="bg-[#2563eb] hover:bg-[#1d4ed8]">
                  <Plus className="w-4 h-4 mr-2" />
                  Add Reviewer
                </Button>
              </a>
              <span className="text-sm text-[#6b7280]">Admin Panel</span>
              <div className="flex items-center gap-2">
                <Avatar className="w-8 h-8">
                  <AvatarImage src="/admin-user-interface.png" />
                  <AvatarFallback>KS</AvatarFallback>
                </Avatar>
                <span className="text-sm font-medium">
                  <a href="/admin-profile">Khalil Selmi</a>
                </span>
              </div>
            </div>
          </div>
        </header>

        <div className="flex-1 flex">
          {/* Main Content Area */}
          <div className="flex-1 p-6">
            <div className="bg-white rounded-lg border border-[#e5e7eb]">
              <div className="p-6 border-b border-[#e5e7eb]">
                <div className="flex gap-4 mb-4">
                  <div className="flex-1">
                    <Input
                      placeholder="Search reviewers..."
                      className="w-full"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                    />
                  </div>
                  <Select value={departmentFilter} onValueChange={setDepartmentFilter}>
                    <SelectTrigger className="w-48">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all-departments">All Departments</SelectItem>
                      <SelectItem value="ai-research">AI Research</SelectItem>
                      <SelectItem value="data-science">Data Science</SelectItem>
                      <SelectItem value="technical-writing">Technical Writing</SelectItem>
                    </SelectContent>
                  </Select>
                  <Select value={rankFilter} onValueChange={setRankFilter}>
                    <SelectTrigger className="w-32">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all-ranks">All Ranks</SelectItem>
                      <SelectItem value="platinum">Platinum</SelectItem>
                      <SelectItem value="gold">Gold</SelectItem>
                      <SelectItem value="silver">Silver</SelectItem>
                      <SelectItem value="bronze">Bronze</SelectItem>
                    </SelectContent>
                  </Select>
                  <Select value={statusFilter} onValueChange={setStatusFilter}>
                    <SelectTrigger className="w-32">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all-status">All Status</SelectItem>
                      <SelectItem value="active">Active</SelectItem>
                      <SelectItem value="inactive">Inactive</SelectItem>
                      <SelectItem value="suspended">Suspended</SelectItem>
                    </SelectContent>
                  </Select>
                  <Button
                    variant="outline"
                    className="flex items-center gap-2 bg-[#2563eb] hover:text-[#ffffff] text-white hover:bg-[#1d4ed8]"
                    onClick={clearAllFilters}
                  >
                    <X className="w-4 h-4" />
                    Clear Filters
                  </Button>
                </div>
                <div className="flex items-center justify-between">
                  <div className="text-sm text-[#6b7280]">
                    {filteredReviewers.length} {filteredReviewers.length === 1 ? "reviewer" : "reviewers"} found
                    {selectedReviewers.length > 0 && ` • ${selectedReviewers.length} selected`}
                  </div>
                  <div className="flex gap-2">
                    <Button variant="outline" className="bg-white">
                      <Download className="w-4 h-4 mr-2" />
                      Export Data
                    </Button>
                  </div>
                </div>
              </div>

              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead className="w-12 text-center">
                        <Checkbox checked={allSelected} onCheckedChange={handleSelectAll} aria-label="Select all" />
                      </TableHead>
                      <TableHead className="text-center">Reviewer</TableHead>
                      <TableHead className="text-center">Rank</TableHead>
                      <TableHead className="text-center">Department</TableHead>
                      <TableHead className="text-center">Status</TableHead>
                      <TableHead className="text-center">SLA Compliance</TableHead>
                      <TableHead className="text-center">Accuracy</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {paginatedReviewers.length > 0 ? (
                      paginatedReviewers.map((reviewer) => (
                        <TableRow
                          key={reviewer.id}
                          className={selectedReviewers.includes(reviewer.id) ? "bg-[#f0f5ff]" : ""}
                        >
                          <TableCell className="text-center">
                            <Checkbox
                              checked={selectedReviewers.includes(reviewer.id)}
                              onCheckedChange={(checked) => handleSelectReviewer(reviewer.id, checked as boolean)}
                              aria-label={`Select ${reviewer.name}`}
                            />
                          </TableCell>
                          <TableCell>
                            <div className="flex items-center gap-3">
                              <Avatar className="w-10 h-10">
                                <AvatarImage src={reviewer.avatar || "/placeholder.svg"} />
                                <AvatarFallback>
                                  {reviewer.name
                                    .split(" ")
                                    .map((n) => n[0])
                                    .join("")}
                                </AvatarFallback>
                              </Avatar>
                              <div>
                                <div className="font-medium text-[#1f2937]">{reviewer.name}</div>
                                <div className="text-sm text-[#6b7280]">{reviewer.email}</div>
                              </div>
                            </div>
                          </TableCell>
                          <TableCell className="text-center">
                            <div className="flex items-center justify-center gap-2">
                              <Badge className={getRankColor(reviewer.rank)}>{reviewer.rank}</Badge>
                            </div>
                          </TableCell>
                          <TableCell className="text-center">
                            <span className="text-[#1f2937]">{reviewer.department}</span>
                          </TableCell>
                          <TableCell className="text-center">
                            <div className="flex items-center justify-center">
                              <div className={`w-3 h-3 rounded-full ${getStatusColor(reviewer.status)}`} title={reviewer.status} />
                            </div>
                          </TableCell>
                          <TableCell className="text-center">
                            <div className="flex items-center justify-center gap-2">
                              <div
                                className="w-16 h-2 rounded-full bg-gray-200 overflow-hidden"
                                title={`SLA Compliance: ${reviewer.slaCompliance}%`}
                              >
                                <div
                                  className="h-full rounded-full"
                                  style={{
                                    width: `${reviewer.slaCompliance}%`,
                                    backgroundColor: getProgressColor(reviewer.slaCompliance),
                                  }}
                                />
                              </div>
                              <span
                                className="text-sm font-medium min-w-[35px]"
                                style={{ color: getProgressColor(reviewer.slaCompliance) }}
                              >
                                {reviewer.slaCompliance}%
                              </span>
                            </div>
                          </TableCell>
                          <TableCell className="text-center">
                            <div className="flex items-center justify-center gap-2">
                              <div
                                className="w-16 h-2 rounded-full bg-gray-200 overflow-hidden"
                                title={`Accuracy: ${reviewer.accuracy}%`}
                              >
                                <div
                                  className="h-full rounded-full"
                                  style={{
                                    width: `${reviewer.accuracy}%`,
                                    backgroundColor: getProgressColor(reviewer.accuracy),
                                  }}
                                />
                              </div>
                              <span
                                className="text-sm font-medium min-w-[35px]"
                                style={{ color: getProgressColor(reviewer.accuracy) }}
                              >
                                {reviewer.accuracy}%
                              </span>
                            </div>
                          </TableCell>
                        </TableRow>
                      ))
                    ) : (
                      <TableRow>
                        <TableCell colSpan={7} className="text-center py-8 text-[#6b7280]">
                          No reviewers found matching your filters. Try adjusting your search criteria.
                        </TableCell>
                      </TableRow>
                    )}
                  </TableBody>
                </Table>
              </div>

              {filteredReviewers.length > 0 && (
                <div className="p-6 border-t border-[#e5e7eb]">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-[#6b7280]">
                      Showing {startIndex + 1} to {Math.min(endIndex, filteredReviewers.length)} of {filteredReviewers.length} reviewers
                    </span>
                    <div className="flex items-center gap-4">
                      <Select value={String(rowsPerPage)} onValueChange={handleRowsPerPageChange}>
                        <SelectTrigger className="w-32">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="10">10 per page</SelectItem>
                          <SelectItem value="25">25 per page</SelectItem>
                          <SelectItem value="50">50 per page</SelectItem>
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
                        <div className="flex gap-1">
                          {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                            let pageNum;
                            if (totalPages <= 5) {
                              pageNum = i + 1;
                            } else if (currentPage <= 3) {
                              pageNum = i + 1;
                            } else if (currentPage >= totalPages - 2) {
                              pageNum = totalPages - 4 + i;
                            } else {
                              pageNum = currentPage - 2 + i;
                            }
                            return (
                              <Button
                                key={pageNum}
                                variant={currentPage === pageNum ? "default" : "ghost"}
                                size="sm"
                                className={currentPage === pageNum ? "bg-[#2563eb] text-white" : "text-[#6b7280]"}
                                onClick={() => handlePageChange(pageNum)}
                              >
                                {pageNum}
                              </Button>
                            );
                          })}
                          {totalPages > 5 && currentPage < totalPages - 2 && (
                            <>
                              <span className="px-2 py-1 text-sm text-[#6b7280]">...</span>
                              <Button
                                variant="ghost"
                                size="sm"
                                className="text-[#6b7280]"
                                onClick={() => handlePageChange(totalPages)}
                              >
                                {totalPages}
                              </Button>
                            </>
                          )}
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
                </div>
              )}
            </div>
          </div>

          {/* Right Sidebar */}
          <div className="w-80 bg-white border-l border-[#e5e7eb] p-6">
            <div className="mb-6">
              <h3 className="font-medium text-[#1f2937] mb-4">Reviewer Actions</h3>
              <p className="text-sm text-[#6b7280] mb-4">
                Select one or more reviewers to perform the following actions:
              </p>
              <div className="space-y-2">
                <Button
                  variant="outline"
                  className="w-full justify-start bg-white"
                  onClick={() => handleActionClick("freeze")}
                  disabled={selectedReviewers.length === 0}
                >
                  <Freeze className="text-[#4382da] w-4 h-4 mr-2" />
                  <span className="text-[#4382da]">Freeze Account</span>
                </Button>
                <Button
                  variant="outline"
                  className="w-full justify-start bg-white"
                  onClick={() => handleActionClick("flag")}
                  disabled={selectedReviewers.length === 0}
                >
                  <Flag className="w-4 h-4 mr-2" />
                  Flag for Review
                </Button>
                <Button
                  variant="outline"
                  className="w-full justify-start bg-white"
                  onClick={() => handleActionClick("message")}
                  disabled={selectedReviewers.length === 0}
                >
                  <MessageSquare className="w-4 h-4 mr-2" />
                  Send Message
                </Button>
                <Button
                  variant="outline"
                  className="w-full justify-start bg-white"
                  onClick={() => handleActionClick("award")}
                  disabled={selectedReviewers.length === 0}
                >
                  <Award className="text-[#206429] w-4 h-4 mr-2" />
                  <span className="text-[#206429]">Award Bonus XP</span>
                </Button>
                <Button
                  variant="outline"
                  className="w-full justify-start bg-white"
                  onClick={() => handleActionClick("permissions")}
                  disabled={selectedReviewers.length === 0}
                >
                  <Edit className="w-4 h-4 mr-2" />
                  Edit Permissions
                </Button>
              </div>
            </div>

            <div className="mb-6">
              <h3 className="font-medium text-[#1f2937] mb-4">Selected Reviewers</h3>
              {selectedReviewers.length > 0 ? (
                <div>
                  <p className="text-sm text-[#6b7280] mb-2">
                    {selectedReviewers.length} {selectedReviewers.length === 1 ? "reviewer" : "reviewers"} selected
                  </p>
                  <div className="max-h-40 overflow-y-auto">
                    {allReviewers
                      .filter((reviewer) => selectedReviewers.includes(reviewer.id))
                      .map((reviewer) => (
                        <div key={reviewer.id} className="flex items-center gap-2 py-1">
                          <div className={`w-2 h-2 rounded-full ${getStatusColor(reviewer.status)}`}></div>
                          <span className="text-sm">{reviewer.name}</span>
                        </div>
                      ))}
                  </div>
                </div>
              ) : (
                <div className="text-center py-8 text-[#6b7280]">
                  <p className="font-medium">No reviewers selected</p>
                  <p className="text-sm mt-1">Select reviewers to view details and perform actions</p>
                </div>
              )}
            </div>

            <div>
              <h3 className="font-medium text-[#1f2937] mb-4">Performance Metrics</h3>
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm text-[#6b7280]">Average SLA Compliance</span>
                    <span className="font-medium" style={{ color: getProgressColor(performanceMetrics.avgSla) }}>
                      {performanceMetrics.avgSla}%
                    </span>
                  </div>
                  <div className="w-full h-2 rounded-full bg-gray-200 overflow-hidden">
                    <div
                      className="h-full rounded-full"
                      style={{
                        width: `${performanceMetrics.avgSla}%`,
                        backgroundColor: getProgressColor(performanceMetrics.avgSla),
                      }}
                    />
                  </div>
                </div>
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm text-[#6b7280]">Average Accuracy Rate</span>
                    <span className="font-medium" style={{ color: getProgressColor(performanceMetrics.avgAccuracy) }}>
                      {performanceMetrics.avgAccuracy}%
                    </span>
                  </div>
                  <div className="w-full h-2 rounded-full bg-gray-200 overflow-hidden">
                    <div
                      className="h-full rounded-full"
                      style={{
                        width: `${performanceMetrics.avgAccuracy}%`,
                        backgroundColor: getProgressColor(performanceMetrics.avgAccuracy),
                      }}
                    />
                  </div>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-[#6b7280]">Flagged Reviewers</span>
                  <span className="font-medium">{performanceMetrics.flaggedCount} of {filteredReviewers.length}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Action Modals */}
      {(freezeModalOpen || flagModalOpen || messageModalOpen || awardModalOpen || permissionsModalOpen) && (
        <div className="fixed inset-0 bg-transparent bg-opacity-50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white  border-[1px] border-[#000000] rounded-lg w-full max-w-md p-6">
            <h3 className="text-lg font-semibold text-[#1f2937] mb-4">
              {selectedAction === "freeze" && "Freeze Accounts"}
              {selectedAction === "flag" && "Flag for Review"}
              {selectedAction === "message" && "Send Message"}
              {selectedAction === "award" && "Award Bonus XP"}
              {selectedAction === "permissions" && "Edit Permissions"}
            </h3>

            <p className="text-sm text-[#6b7280] mb-4">
              This action will affect {selectedReviewers.length} reviewer(s): {getSelectedReviewerNames()}
            </p>

            {selectedAction === "freeze" && (
              <div className="space-y-4">
                <div>
                  <label className="text-sm font-medium text-[#374151]">Freeze Duration</label>
                  <Select value={freezeDuration} onValueChange={setFreezeDuration}>
                    <SelectTrigger className="w-full mt-1">
                      <SelectValue placeholder="Select duration" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="1">1 day</SelectItem>
                      <SelectItem value="3">3 days</SelectItem>
                      <SelectItem value="7">7 days</SelectItem>
                      <SelectItem value="30">30 days</SelectItem>
                      <SelectItem value="permanent">Permanent</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <label className="text-sm font-medium text-[#374151]">Reason (optional)</label>
                  <Input
                    placeholder="Enter reason for freezing account"
                    className="w-full mt-1"
                    value={actionMessage}
                    onChange={(e) => setActionMessage(e.target.value)}
                  />
                </div>
              </div>
            )}

            {selectedAction === "flag" && (
              <div>
                <label className="text-sm font-medium text-[#374151]">Reason for Flagging</label>
                <Input
                  placeholder="Enter reason for flagging"
                  className="w-full mt-1"
                  value={actionMessage}
                  onChange={(e) => setActionMessage(e.target.value)}
                />
              </div>
            )}

            {selectedAction === "message" && (
              <div>
                <label className="text-sm font-medium text-[#374151]">Message</label>
                <textarea
                  placeholder="Enter your message"
                  className="w-full mt-1 p-2 border border-[#e5e7eb] rounded-md min-h-32"
                  value={actionMessage}
                  onChange={(e) => setActionMessage(e.target.value)}
                />
              </div>
            )}

            {selectedAction === "award" && (
              <div className="space-y-4">
                <div>
                  <label className="text-sm font-medium text-[#374151]">XP Amount</label>
                  <Input
                    type="number"
                    placeholder="Enter XP amount"
                    className="w-full mt-1"
                    value={xpAmount}
                    onChange={(e) => setXpAmount(e.target.value)}
                  />
                </div>
                <div>
                  <label className="text-sm font-medium text-[#374151]">Reason (optional)</label>
                  <Input
                    placeholder="Enter reason for awarding XP"
                    className="w-full mt-1"
                    value={actionMessage}
                    onChange={(e) => setActionMessage(e.target.value)}
                  />
                </div>
              </div>
            )}

            {selectedAction === "permissions" && (
              <div>
                <label className="text-sm font-medium text-[#374151]">Permission Level</label>
                <Select>
                  <SelectTrigger className="w-full mt-1">
                    <SelectValue placeholder="Select permission level" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="basic">Basic Reviewer</SelectItem>
                    <SelectItem value="advanced">Advanced Reviewer</SelectItem>
                    <SelectItem value="senior">Senior Reviewer</SelectItem>
                    <SelectItem value="admin">Admin Access</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            )}

            <div className="flex justify-end gap-3 mt-6">
              <Button
                variant="outline"
                onClick={() => {
                  setFreezeModalOpen(false);
                  setFlagModalOpen(false);
                  setMessageModalOpen(false);
                  setAwardModalOpen(false);
                  setPermissionsModalOpen(false);
                  setActionMessage("");
                  setXpAmount("");
                  setFreezeDuration("7");
                }}
              >
                Cancel
              </Button>
              <Button onClick={handleActionSubmit}>Confirm</Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
