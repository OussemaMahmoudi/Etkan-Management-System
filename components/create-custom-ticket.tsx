"use client";

import { useState } from "react";
import {
  ArrowLeft,
  Search,
  Settings,
  HelpCircle,
  Calendar,
  FileText,
  Bold,
  Italic,
  Underline,
  List,
  ListOrdered,
  Link,
  ImageIcon,
  Upload,
  ChevronDown,
  User,
  BarChart3,
  Database,
  FolderOpen,
  Home,
  Users,
  Menu,
  Activity,
  CheckCircle,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { toast, Toaster } from "sonner";
import { useRouter } from "next/navigation";

export default function CreateCustomTicket() {
  const [ticketTitle, setTicketTitle] = useState("");
  const [detailedInstructions, setDetailedInstructions] = useState("");
  const [category, setCategory] = useState("");
  const [priority, setPriority] = useState("Medium");
  const [deadline, setDeadline] = useState("");
  const [slaHours, setSlaHours] = useState("");
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  const router = useRouter();

  const recentTickets = [
    {
      title: "Data Analysis for ML Project",
      created: "Aug 15, 2025",
      assignee: "Sarah J.",
    },
    {
      title: "NLP Research Summary",
      created: "Aug 12, 2025",
      status: "Open Assignment",
    },
  ];

  const topResearchers = [
    {
      name: "Sarah Johnson",
      rank: "Gold Rank",
      sla: "98% SLA",
      avatar: "/professional-woman-researcher.png",
    },
    {
      name: "Michael Wong",
      rank: "Silver Rank",
      sla: "95% SLA",
      avatar: "/professional-man-researcher.png",
    },
    {
      name: "David Miller",
      rank: "Silver Rank",
      sla: "95% SLA",
      avatar: "/professional-woman-scientist.png",
    },
  ];

  const handleCreateTicket = () => {
    // Validate required fields
    if (!ticketTitle || !detailedInstructions || !category || !priority || !deadline) {
      toast.error("Please fill in all required fields", {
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

    // Show success toast
    toast.success("Ticket created successfully", {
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

    // Simulate API call or processing delay, then navigate
    setTimeout(() => {
      router.push("/ticket-management");
    }, 1000); // Delay navigation to ensure toast is visible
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
              { href: "/ticket-management", icon: FolderOpen, label: "Ticket Management", active: true },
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
        <div className="bg-white border-b border-[#e5e7eb] px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-3">
                <Button variant="ghost" size="sm" className="p-2">
                  <a href="/ticket-management">
                    <ArrowLeft className="h-4 w-4" />
                  </a>
                </Button>
                <div>
                  <h1 className="text-2xl font-semibold text-[#1f2937]">Create Custom Ticket</h1>
                </div>
                <div className="flex items-center space-x-4 text-md text-[#6b7280]">
                  <span>Create a new custom ticket to assign to researchers</span>
                </div>
              </div>
            </div>
          </div>

          <div className="max-w-7xl mx-auto p-6 w-full">
            <div className="grid grid-cols-3 gap-6">
              {/* Main Form */}
              <div className="col-span-2 space-y-6">
                {/* Basic Information */}
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg font-semibold text-[#1f2937]">Basic Information</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="ticket-title" className="text-sm font-medium text-[#374151]">
                          Ticket Title *
                        </Label>
                        <Input
                          id="ticket-title"
                          placeholder="Enter a descriptive title"
                          value={ticketTitle}
                          onChange={(e) => setTicketTitle(e.target.value)}
                          className="mt-1"
                        />
                      </div>
                      <div>
                        <Label htmlFor="ticket-id" className="text-sm font-medium text-[#374151]">
                          Ticket ID
                        </Label>
                        <Input
                          id="ticket-id"
                          value="#2852"
                          disabled
                          className="mt-1 bg-[#f9fafb] text-[#6b7280]"
                        />
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Ticket Details */}
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg font-semibold text-[#1f2937]">Ticket Details</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <Label htmlFor="detailed-instructions" className="text-sm font-medium text-[#374151]">
                        Detailed Instructions *
                      </Label>
                      <div className="mt-1">
                        {/* Rich Text Editor Toolbar */}
                        <div className="flex items-center gap-1 p-2 border border-[#d1d5db] border-b-0 rounded-t-md bg-[#f9fafb]">
                          <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                            <Bold className="w-4 h-4" />
                          </Button>
                          <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                            <Italic className="w-4 h-4" />
                          </Button>
                          <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                            <Underline className="w-4 h-4" />
                          </Button>
                          <div className="w-px h-4 bg-[#d1d5db] mx-1"></div>
                          <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                            <List className="w-4 h-4" />
                          </Button>
                          <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                            <ListOrdered className="w-4 h-4" />
                          </Button>
                          <div className="w-px h-4 bg-[#d1d5db] mx-1"></div>
                          <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                            <Link className="w-4 h-4" />
                          </Button>
                          <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                            <ImageIcon className="w-4 h-4" />
                          </Button>
                        </div>
                        <Textarea
                          id="detailed-instructions"
                          placeholder="Provide detailed instructions for the researcher..."
                          value={detailedInstructions}
                          onChange={(e) => setDetailedInstructions(e.target.value)}
                          className="min-h-32 rounded-t-none border-t-0"
                        />
                      </div>
                      <p className="text-xs text-[#6b7280] mt-1">
                        Provide clear and detailed instructions for the researcher to complete this task.
                      </p>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="category" className="text-sm font-medium text-[#374151]">
                          Category *
                        </Label>
                        <Select value={category} onValueChange={setCategory}>
                          <SelectTrigger className="mt-1">
                            <SelectValue placeholder="Select a category" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="ai-research">AI Research</SelectItem>
                            <SelectItem value="data-science">Data Science</SelectItem>
                            <SelectItem value="machine-learning">Machine Learning</SelectItem>
                            <SelectItem value="computer-science">Computer Science</SelectItem>
                            <SelectItem value="engineering">Engineering</SelectItem>
                            <SelectItem value="medicine">Medicine</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div>
                        <Label className="text-sm font-medium text-[#374151]">Priority *</Label>
                        <RadioGroup value={priority} onValueChange={setPriority} className="flex gap-6 mt-2">
                          <div className="flex items-center space-x-2">
                            <RadioGroupItem value="Low" id="low" />
                            <Label htmlFor="low" className="text-sm">
                              Low
                            </Label>
                          </div>
                          <div className="flex items-center space-x-2">
                            <RadioGroupItem value="Medium" id="medium" />
                            <Label htmlFor="medium" className="text-sm">
                              Medium
                            </Label>
                          </div>
                          <div className="flex items-center space-x-2">
                            <RadioGroupItem value="High" id="high" />
                            <Label htmlFor="high" className="text-sm">
                              High
                            </Label>
                          </div>
                        </RadioGroup>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="deadline" className="text-sm font-medium text-[#374151]">
                          Deadline *
                        </Label>
                        <Input
                          id="deadline"
                          type="date"
                          value={deadline}
                          onChange={(e) => setDeadline(e.target.value)}
                          className="mt-1"
                        />
                      </div>
                      <div>
                        <Label htmlFor="sla-hours" className="text-sm font-medium text-[#374151]">
                          SLA Hours
                        </Label>
                        <Input
                          id="sla-hours"
                          type="number"
                          placeholder="24"
                          value={slaHours}
                          onChange={(e) => setSlaHours(e.target.value)}
                          className="mt-1"
                        />
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Attachments */}
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg font-semibold text-[#1f2937]">Attachments</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="border-2 border-dashed border-[#d1d5db] rounded-lg p-8 text-center">
                      <Upload className="w-8 h-8 text-[#6b7280] mx-auto mb-2" />
                      <p className="text-sm text-[#6b7280] mb-2">Drag and drop files here, or click to browse</p>
                      <Button variant="outline" size="sm">
                        Choose Files
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Right Sidebar */}
              <div className="space-y-6">
                {/* Ticket Template */}
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg font-semibold text-[#1f2937]">Ticket Template</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Select a template" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="ai-paper-review">AI Paper Literature Review</SelectItem>
                        <SelectItem value="data-analysis">Medical Data Analysis</SelectItem>
                        <SelectItem value="code-review">Engineering Code Review</SelectItem>
                        <SelectItem value="research-summary">Research Summary Report</SelectItem>
                      </SelectContent>
                    </Select>
                  </CardContent>
                </Card>

                {/* Recent Tickets */}
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg font-semibold text-[#1f2937]">Recent Tickets</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    {recentTickets.map((ticket, index) => (
                      <div key={index} className="p-3 bg-[#f9fafb] rounded-lg border border-[#e5e7eb]">
                        <h4 className="font-medium text-[#1f2937] text-sm mb-1">{ticket.title}</h4>
                        <p className="text-xs text-[#6b7280] mb-2">Created on {ticket.created}</p>
                        <div className="flex items-center gap-1">
                          <User className="w-3 h-3 text-[#6b7280]" />
                          <span className="text-xs text-[#6b7280]">{ticket.assignee || ticket.status}</span>
                        </div>
                      </div>
                    ))}
                  </CardContent>
                </Card>

                {/* Top Researchers */}
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg font-semibold text-[#1f2937]">Top Researchers</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    {topResearchers.map((researcher, index) => (
                      <div key={index} className="flex items-center gap-3">
                        <Avatar className="w-8 h-8">
                          <AvatarImage src={researcher.avatar || "/placeholder.svg"} />
                          <AvatarFallback>
                            {researcher.name
                              .split(" ")
                              .map((n) => n[0])
                              .join("")}
                          </AvatarFallback>
                        </Avatar>
                        <div className="flex-1">
                          <p className="font-medium text-[#1f2937] text-sm">{researcher.name}</p>
                          <div className="flex items-center gap-2 text-xs text-[#6b7280]">
                            <span>{researcher.rank}</span>
                            <span>•</span>
                            <span>{researcher.sla}</span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </CardContent>
                </Card>

                {/* Help & Resources */}
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg font-semibold text-[#1f2937]">Help & Resources</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-2">
                    <Button variant="link" className="p-0 h-auto text-[#2563eb] text-sm justify-start">
                      <FileText className="w-4 h-4 mr-2" />
                      Ticket Creation Guide
                    </Button>
                    <Button variant="link" className="p-0 h-auto text-[#2563eb] text-sm justify-start">
                      <HelpCircle className="w-4 h-4 mr-2" />
                      Best Practices
                    </Button>
                    <Button variant="link" className="p-0 h-auto text-[#2563eb] text-sm justify-start">
                      <FileText className="w-4 h-4 mr-2" />
                      Video Tutorial
                    </Button>
                  </CardContent>
                </Card>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex justify-end gap-3 mt-8">
              <Button variant="outline" className="border-[#d1d5db] text-[#374151] bg-transparent">
                Save as Draft
              </Button>
              <Button
                className="bg-[#2563eb] hover:bg-[#1d4ed8] text-white"
                onClick={handleCreateTicket}
              >
                Create Ticket
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}