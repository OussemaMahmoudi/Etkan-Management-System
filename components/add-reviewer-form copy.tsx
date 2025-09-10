"use client";

import { useState } from "react";
import {
  BarChart3,
  FolderOpen,
  Users,
  UserPlus,
  Database,
  Settings,
  HelpCircle,
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  Menu,
  Save,
  Calendar,
  FileText,
  Activity,
  CheckCircle,
  AlertCircle,
  Home,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Progress } from "@/components/ui/progress";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import Link from "next/link";
import { toast, Toaster } from "sonner";
import { useRouter } from "next/navigation";

export default function AddReviewerForm() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [activeTab, setActiveTab] = useState("personal");
  const [errors, setErrors] = useState<Record<string, string>>({});

  // Form state
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    department: "",
    rank: "",
    status: "active",
    avatar: "",
    bio: "",
    slaCompliance: 95,
    accuracy: 92,
    permissionLevel: "",
  });

  const router = useRouter();

  const handleInputChange = (field: string, value: string | number) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
    
    // Clear error when field is updated
    if (errors[field]) {
      setErrors(prev => {
        const newErrors = {...prev};
        delete newErrors[field];
        return newErrors;
      });
    }
  };

  const validateTab = (tab: string) => {
    const newErrors: Record<string, string> = {};
    
    if (tab === "personal") {
      if (!formData.name) newErrors.name = "Name is required";
      if (!formData.email) newErrors.email = "Email is required";
      if (!formData.department) newErrors.department = "Department is required";
      if (!formData.rank) newErrors.rank = "Rank is required";
      
      // Basic email validation
      if (formData.email && !/\S+@\S+\.\S+/.test(formData.email)) {
        newErrors.email = "Email is invalid";
      }
    }
    
    if (tab === "performance") {
      if (!formData.slaCompliance && formData.slaCompliance !== 0) {
        newErrors.slaCompliance = "SLA Compliance is required";
      } else if (Number(formData.slaCompliance) < 0 || Number(formData.slaCompliance) > 100) {
        newErrors.slaCompliance = "SLA Compliance must be between 0 and 100";
      }
      
      if (!formData.accuracy && formData.accuracy !== 0) {
        newErrors.accuracy = "Accuracy is required";
      } else if (Number(formData.accuracy) < 0 || Number(formData.accuracy) > 100) {
        newErrors.accuracy = "Accuracy must be between 0 and 100";
      }
    }
    
    if (tab === "permissions") {
      if (!formData.permissionLevel) newErrors.permissionLevel = "Permission level is required";
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleTabChange = (tab: string) => {
    if (validateTab(activeTab)) {
      setActiveTab(tab);
    } else {
      toast.error("Please fix the errors before proceeding", {
        style: {
          backgroundColor: "#fef2f2",
          color: "#991b1b",
          border: "1px solid #ef4444",
          borderRadius: "8px",
          padding: "16px",
        },
        duration: 3000,
      });
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Validate all tabs
    const personalValid = validateTab("personal");
    const performanceValid = validateTab("performance");
    const permissionsValid = validateTab("permissions");

    if (!personalValid || !performanceValid || !permissionsValid) {
      toast.error("Please fix all errors before submitting", {
        style: {
          backgroundColor: "#fef2f2",
          color: "#991b1b",
          border: "1px solid #ef4444",
          borderRadius: "8px",
          padding: "16px",
        },
        duration: 3000,
      });
      return;
    }

    // Simulate API call
    console.log("Submitting reviewer data:", formData);

    // Show success toast
    toast.success("Reviewer added successfully", {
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

    // Reset form and navigate after a delay to ensure toast is visible
    setTimeout(() => {
      setFormData({
        name: "",
        email: "",
        department: "",
        rank: "",
        status: "active",
        avatar: "",
        bio: "",
        slaCompliance: 95,
        accuracy: 92,
        permissionLevel: "",
      });
      setActiveTab("personal");
      setErrors({});
      router.push("/reviewer-management");
    }, 1000);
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
              { href: "#", icon: Settings, label: "System Settings" },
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
              <Link href="/reviewer-management">
                <Button variant="ghost" size="sm">
                  <ArrowLeft className="w-4 h-4 mr-2" />
                </Button>
              </Link>
              <div>
                <div className="flex items-center gap-4">
                  <h1 className="text-2xl font-semibold text-[#1f2937]">Add New Reviewer</h1>
                  <p className="text-[#6b7280]">Create a new reviewer account with appropriate permissions</p>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-4">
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

        <div className="flex-1 p-6">
          <div className="bg-white rounded-lg border border-[#e5e7eb]">
            {/* Form Tabs */}
            <div className="border-b border-[#e5e7eb]">
              <div className="flex">
                <button
                  className={`px-6 py-3 font-medium text-sm border-b-2 ${
                    activeTab === "personal"
                      ? "border-[#2563eb] text-[#2563eb]"
                      : "border-transparent text-[#6b7280] hover:text-[#1f2937]"
                  }`}
                  onClick={() => setActiveTab("personal")}
                >
                  Personal Information
                </button>
                <button
                  className={`px-6 py-3 font-medium text-sm border-b-2 ${
                    activeTab === "performance"
                      ? "border-[#2563eb] text-[#2563eb]"
                      : "border-transparent text-[#6b7280] hover:text-[#1f2937]"
                  }`}
                  onClick={() => setActiveTab("performance")}
                >
                  Performance Settings
                </button>
                <button
                  className={`px-6 py-3 font-medium text-sm border-b-2 ${
                    activeTab == "permissions"
                      ? "border-[#2563eb] text-[#2563eb]"
                      : "border-transparent text-[#6b7280] hover:text-[#1f2937]"
                  }`}
                  onClick={() => setActiveTab("permissions")}
                >
                  Permissions
                </button>
              </div>
            </div>

            {/* Form Content */}
            <div className="p-6">
              <form onSubmit={handleSubmit}>
                {activeTab === "personal" && (
                  <div className="space-y-6">
                    <div className="grid grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="text-sm font-medium text-[#374151]">Full Name *</label>
                        <Input
                          placeholder="Enter reviewer's full name"
                          value={formData.name}
                          onChange={(e) => handleInputChange("name", e.target.value)}
                          className={errors.name ? "border-red-500" : ""}
                        />
                        {errors.name && (
                          <p className="text-sm text-red-500 flex items-center gap-1">
                            <AlertCircle className="w-4 h-4" />
                            {errors.name}
                          </p>
                        )}
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-medium text-[#374151]">Email Address *</label>
                        <Input
                          type="email"
                          placeholder="Enter reviewer's email"
                          value={formData.email}
                          onChange={(e) => handleInputChange("email", e.target.value)}
                          className={errors.email ? "border-red-500" : ""}
                        />
                        {errors.email && (
                          <p className="text-sm text-red-500 flex items-center gap-1">
                            <AlertCircle className="w-4 h-4" />
                            {errors.email}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="text-sm font-medium text-[#374151]">Department *</label>
                        <Select
                          value={formData.department}
                          onValueChange={(value) => handleInputChange("department", value)}
                        >
                          <SelectTrigger className={errors.department ? "border-red-500" : ""}>
                            <SelectValue placeholder="Select department" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="ai-research">AI Research</SelectItem>
                            <SelectItem value="data-science">Data Science</SelectItem>
                            <SelectItem value="technical-writing">Technical Writing</SelectItem>
                          </SelectContent>
                        </Select>
                        {errors.department && (
                          <p className="text-sm text-red-500 flex items-center gap-1">
                            <AlertCircle className="w-4 h-4" />
                            {errors.department}
                          </p>
                        )}
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-medium text-[#374151]">Rank *</label>
                        <Select
                          value={formData.rank}
                          onValueChange={(value) => handleInputChange("rank", value)}
                        >
                          <SelectTrigger className={errors.rank ? "border-red-500" : ""}>
                            <SelectValue placeholder="Select rank" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="platinum">Platinum</SelectItem>
                            <SelectItem value="gold">Gold</SelectItem>
                            <SelectItem value="silver">Silver</SelectItem>
                            <SelectItem value="bronze">Bronze</SelectItem>
                          </SelectContent>
                        </Select>
                        {errors.rank && (
                          <p className="text-sm text-red-500 flex items-center gap-1">
                            <AlertCircle className="w-4 h-4" />
                            {errors.rank}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="text-sm font-medium text-[#374151]">Status</label>
                        <Select
                          value={formData.status}
                          onValueChange={(value) => handleInputChange("status", value)}
                        >
                          <SelectTrigger>
                            <SelectValue placeholder="Select status" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="active">Active</SelectItem>
                            <SelectItem value="inactive">Inactive</SelectItem>
                            <SelectItem value="suspended">Suspended</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-medium text-[#374151]">Avatar URL</label>
                        <Input
                          placeholder="Enter image URL (optional)"
                          value={formData.avatar}
                          onChange={(e) => handleInputChange("avatar", e.target.value)}
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label className="text-sm font-medium text-[#374151]">Bio/Description</label>
                      <textarea
                        className="w-full p-3 border border-[#e5e7eb] rounded-md min-h-24"
                        placeholder="Enter reviewer's bio or description"
                        value={formData.bio}
                        onChange={(e) => handleInputChange("bio", e.target.value)}
                      />
                    </div>
                  </div>
                )}

                {activeTab === "performance" && (
                  <div className="space-y-6">
                    <div className="grid grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="text-sm font-medium text-[#374151]">Initial SLA Compliance (%) *</label>
                        <div className="flex items-center gap-2">
                          <Input
                            type="number"
                            min="0"
                            max="100"
                            value={formData.slaCompliance}
                            onChange={(e) => handleInputChange("slaCompliance", e.target.value)}
                            className={errors.slaCompliance ? "border-red-500" : ""}
                          />
                          <div className="w-24">
                            <Progress value={formData.slaCompliance} className="h-2" />
                          </div>
                          <span className="text-sm font-medium">{formData.slaCompliance}%</span>
                        </div>
                        {errors.slaCompliance && (
                          <p className="text-sm text-red-500 flex items-center gap-1">
                            <AlertCircle className="w-4 h-4" />
                            {errors.slaCompliance}
                          </p>
                        )}
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-medium text-[#374151]">Initial Accuracy (%) *</label>
                        <div className="flex items-center gap-2">
                          <Input
                            type="number"
                            min="0"
                            max="100"
                            value={formData.accuracy}
                            onChange={(e) => handleInputChange("accuracy", e.target.value)}
                            className={errors.accuracy ? "border-red-500" : ""}
                          />
                          <div className="w-24">
                            <Progress value={formData.accuracy} className="h-2" />
                          </div>
                          <span className="text-sm font-medium">{formData.accuracy}%</span>
                        </div>
                        {errors.accuracy && (
                          <p className="text-sm text-red-500 flex items-center gap-1">
                            <AlertCircle className="w-4 h-4" />
                            {errors.accuracy}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="space-y-4">
                      <h3 className="font-medium text-[#374151]">Performance Notifications</h3>
                      <div className="flex items-center space-x-2">
                        <Checkbox id="sla-alerts" />
                        <label htmlFor="sla-alerts" className="text-sm text-[#374151]">
                          Send alerts when SLA compliance drops below 80%
                        </label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Checkbox id="accuracy-alerts" />
                        <label htmlFor="accuracy-alerts" className="text-sm text-[#374151]">
                          Send alerts when accuracy drops below 75%
                        </label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Checkbox id="weekly-reports" defaultChecked />
                        <label htmlFor="weekly-reports" className="text-sm text-[#374151]">
                          Send weekly performance reports
                        </label>
                      </div>
                    </div>
                  </div>
                )}

                {activeTab === "permissions" && (
                  <div className="space-y-6">
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-[#374151]">Permission Level *</label>
                      <Select
                        value={formData.permissionLevel}
                        onValueChange={(value) => handleInputChange("permissionLevel", value)}
                      >
                        <SelectTrigger className={errors.permissionLevel ? "border-red-500" : ""}>
                          <SelectValue placeholder="Select permission level" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="basic">Basic Reviewer</SelectItem>
                          <SelectItem value="advanced">Advanced Reviewer</SelectItem>
                          <SelectItem value="senior">Senior Reviewer</SelectItem>
                          <SelectItem value="admin">Admin Access</SelectItem>
                        </SelectContent>
                      </Select>
                      {errors.permissionLevel && (
                        <p className="text-sm text-red-500 flex items-center gap-1">
                          <AlertCircle className="w-4 h-4" />
                          {errors.permissionLevel}
                        </p>
                      )}
                    </div>

                    <div className="space-y-4">
                      <h3 className="font-medium text-[#374151]">Access Permissions</h3>
                      <div className="flex items-center space-x-2">
                        <Checkbox id="ticket-access" defaultChecked />
                        <label htmlFor="ticket-access" className="text-sm text-[#374151]">
                          Access to ticket management
                        </label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Checkbox id="template-access" />
                        <label htmlFor="template-access" className="text-sm text-[#374151]">
                          Access to task templates
                        </label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Checkbox id="analytics-access" />
                        <label htmlFor="analytics-access" className="text-sm text-[#374151]">
                          Access to analytics
                        </label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Checkbox id="report-access" />
                        <label htmlFor="report-access" className="text-sm text-[#374151]">
                          Access to reports
                        </label>
                      </div>
                    </div>

                    <div className="space-y-4">
                      <h3 className="font-medium text-[#374151]">Moderation Permissions</h3>
                      <div className="flex items-center space-x-2">
                        <Checkbox id="content-approval" />
                        <label htmlFor="content-approval" className="text-sm text-[#374151]">
                          Content approval
                        </label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Checkbox id="user-moderation" />
                        <label htmlFor="user-moderation" className="text-sm text-[#374151]">
                          User moderation
                        </label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Checkbox id="flag-review" />
                        <label htmlFor="flag-review" className="text-sm text-[#374151]">
                          Flag content for review
                        </label>
                      </div>
                    </div>
                  </div>
                )}

                <div className="flex justify-between pt-6 mt-6 border-t border-[#e5e7eb]">
                  <div>
                    {activeTab !== "personal" && (
                      <Button
                        type="button"
                        variant="outline"
                        onClick={() => handleTabChange(activeTab === "performance" ? "personal" : "performance")}
                      >
                        <ChevronLeft className="w-4 h-4 mr-2" />
                        Previous
                      </Button>
                    )}
                  </div>

                  <div className="flex gap-2">
                    {activeTab !== "permissions" ? (
                      <Button
                        className="bg-[#2563eb] text-white hover:bg-[#1d4ed8]"
                        type="button"
                        onClick={() => handleTabChange(activeTab === "personal" ? "performance" : "permissions")}
                      >
                        Next
                        <ChevronRight className="w-4 h-4 ml-2" />
                      </Button>
                    ) : (
                      <Button className="bg-[#2563eb] text-white hover:bg-[#1d4ed8]" type="submit">
                        <Save className="w-4 h-4 mr-2" />
                        Add Reviewer
                      </Button>
                    )}
                  </div> 
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}