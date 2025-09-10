"use client"
import { useState } from "react"
import {
  Settings,
  HelpCircle,
  BarChart3,
  Calendar,
  FileText,
  Users,
  Database,
  FolderOpen,
  Plus,
  ChevronLeft,
  ChevronRight,
  Menu,
  X,
  Save,
  ArrowLeft,
  Activity,
  AlertCircle,
  Home,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Checkbox } from "@/components/ui/checkbox"
import Link from "next/link"
import { toast, Toaster } from "sonner"

export default function CreateTemplateForm() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true)
  const [activeTab, setActiveTab] = useState("basic")
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    field: "",
    type: "",
    priority: "Med",
    instructions: "",
    criteria: "",
    questions: [""],
    requireAttachments: false,
    requireReferences: false,
    enableAiAssistance: true,
    estimatedTime: 30,
  })

  const handleInputChange = (field: string, value: string | boolean | number | string[]) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }))
    
    // Clear error when field is updated
    if (errors[field]) {
      setErrors(prev => {
        const newErrors = {...prev};
        delete newErrors[field];
        return newErrors;
      });
    }
  }

  const handleQuestionChange = (index: number, value: string) => {
    const newQuestions = [...formData.questions]
    newQuestions[index] = value
    handleInputChange("questions", newQuestions)
    
    // Clear question errors when editing
    if (errors[`question-${index}`]) {
      setErrors(prev => {
        const newErrors = {...prev};
        delete newErrors[`question-${index}`];
        return newErrors;
      });
    }
  }

  const addQuestion = () => {
    handleInputChange("questions", [...formData.questions, ""])
  }

  const removeQuestion = (index: number) => {
    const newQuestions = formData.questions.filter((_, i) => i !== index)
    handleInputChange("questions", newQuestions)
    
    // Remove question error if it exists
    if (errors[`question-${index}`]) {
      setErrors(prev => {
        const newErrors = {...prev};
        delete newErrors[`question-${index}`];
        return newErrors;
      });
    }
  }

  const validateTab = (tab: string) => {
    const newErrors: Record<string, string> = {};
    
    if (tab === "basic") {
      if (!formData.name) newErrors.name = "Template name is required";
      if (!formData.field) newErrors.field = "Field is required";
      if (!formData.type) newErrors.type = "Template type is required";
    }
    
    if (tab === "content") {
      if (!formData.instructions) newErrors.instructions = "Instructions are required";
      
      // Validate questions (at least one question must be filled)
      const hasValidQuestion = formData.questions.some(q => q.trim() !== "");
      if (!hasValidQuestion) {
        newErrors.questions = "At least one question is required";
      } else {
        // Validate individual questions
        formData.questions.forEach((question, index) => {
          if (question.trim() === "") {
            newErrors[`question-${index}`] = "Question cannot be empty";
          }
        });
      }
    }
    
    if (tab === "settings") {
      if (!formData.estimatedTime && formData.estimatedTime !== 0) {
        newErrors.estimatedTime = "Estimated time is required";
      } else if (Number(formData.estimatedTime) < 5 || Number(formData.estimatedTime) > 240) {
        newErrors.estimatedTime = "Estimated time must be between 5 and 240 minutes";
      }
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
    const basicValid = validateTab("basic");
    const contentValid = validateTab("content");
    const settingsValid = validateTab("settings");

    if (!basicValid || !contentValid || !settingsValid) {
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

    // In a real application, you would submit this data to your API
    console.log("Submitting template data:", formData);
    
    toast.success(`Template "${formData.name}" has been created successfully!`, {
      icon: <AlertCircle className="w-5 h-5" />,
      style: {
        backgroundColor: "#f0fdf4",
        color: "#166534",
        border: "1px solid #22c55e",
        borderRadius: "8px",
        padding: "16px",
      },
      duration: 3000,
    });
    
    // Reset form or redirect to templates page
    // For now, we'll just reset the form
    setTimeout(() => {
      setFormData({
        name: "",
        description: "",
        field: "",
        type: "",
        priority: "Med",
        instructions: "",
        criteria: "",
        questions: [""],
        requireAttachments: false,
        requireReferences: false,
        enableAiAssistance: true,
        estimatedTime: 30,
      });
      setActiveTab("basic");
      setErrors({});
    }, 1000);
  }

  return (
    <div className="flex h-screen bg-[#f3f4f6]">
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
              { href: "/admin-dashboard", icon: Home, label: "Dashboard"},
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
                className={`flex items-center px-3 py-2 rounded-lg text-[#9ca3af] hover:bg-[#374151] hover:text-white ${
                  !isSidebarOpen && "justify-center"
                }`}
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
              <Link href="/task-templates">
                <Button variant="ghost" size="sm">
                  <ArrowLeft className="w-4 h-4 mr-2" />
                </Button>
              </Link>
              <div>
              <div className="flex items-center gap-4">
                <h1 className="text-2xl font-semibold text-[#1f2937]">Create New Template</h1>
                <p className="text-[#6b7280]">Design a new task template for reviewers</p>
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
                <span className="text-sm font-medium"><a href="/admin-profile">Khalil Selmi</a></span>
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
                    activeTab === "basic"
                      ? "border-[#2563eb] text-[#2563eb]"
                      : "border-transparent text-[#6b7280] hover:text-[#1f2937]"
                  }`}
                  onClick={() => setActiveTab("basic")}
                >
                  Basic Information
                </button>
                <button
                  className={`px-6 py-3 font-medium text-sm border-b-2 ${
                    activeTab === "content"
                      ? "border-[#2563eb] text-[#2563eb]"
                      : "border-transparent text-[#6b7280] hover:text-[#1f2937]"
                  }`}
                  onClick={() => setActiveTab("content")}
                >
                  Content & Instructions
                </button>
                <button
                  className={`px-6 py-3 font-medium text-sm border-b-2 ${
                    activeTab === "settings"
                      ? "border-[#2563eb] text-[#2563eb]"
                      : "border-transparent text-[#6b7280] hover:text-[#1f2937]"
                  }`}
                  onClick={() => setActiveTab("settings")}
                >
                  Settings
                </button>
              </div>
            </div>

            {/* Form Content */}
            <div className="p-6">
              <form onSubmit={handleSubmit}>
                {activeTab === "basic" && (
                  <div className="space-y-6">
                    <div className="grid grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="text-sm font-medium text-[#374151]">Template Name *</label>
                        <Input
                          placeholder="Enter template name"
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
                        <label className="text-sm font-medium text-[#374151]">Field *</label>
                        <Select 
                          value={formData.field} 
                          onValueChange={(value) => handleInputChange("field", value)}
                        >
                          <SelectTrigger className={errors.field ? "border-red-500" : ""}>
                            <SelectValue placeholder="Select field" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="AI Research">AI Research</SelectItem>
                            <SelectItem value="Medicine">Medicine</SelectItem>
                            <SelectItem value="Engineering">Engineering</SelectItem>
                            <SelectItem value="Literature">Literature</SelectItem>
                            <SelectItem value="Physics">Physics</SelectItem>
                            <SelectItem value="Biology">Biology</SelectItem>
                            <SelectItem value="Chemistry">Chemistry</SelectItem>
                          </SelectContent>
                        </Select>
                        {errors.field && (
                          <p className="text-sm text-red-500 flex items-center gap-1">
                            <AlertCircle className="w-4 h-4" />
                            {errors.field}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="text-sm font-medium text-[#374151]">Template Type *</label>
                        <Select 
                          value={formData.type} 
                          onValueChange={(value) => handleInputChange("type", value)}
                        >
                          <SelectTrigger className={errors.type ? "border-red-500" : ""}>
                            <SelectValue placeholder="Select type" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="AI">AI</SelectItem>
                            <SelectItem value="Custom">Custom</SelectItem>
                          </SelectContent>
                        </Select>
                        {errors.type && (
                          <p className="text-sm text-red-500 flex items-center gap-1">
                            <AlertCircle className="w-4 h-4" />
                            {errors.type}
                          </p>
                        )}
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-medium text-[#374151]">Priority</label>
                        <Select 
                          value={formData.priority} 
                          onValueChange={(value) => handleInputChange("priority", value)}
                        >
                          <SelectTrigger>
                            <SelectValue placeholder="Select priority" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="High">High</SelectItem>
                            <SelectItem value="Med">Medium</SelectItem>
                            <SelectItem value="Low">Low</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label className="text-sm font-medium text-[#374151]">Description</label>
                      <textarea
                        className="w-full p-3 border border-[#e5e7eb] rounded-md min-h-24"
                        placeholder="Describe the purpose and use of this template"
                        value={formData.description}
                        onChange={(e) => handleInputChange("description", e.target.value)}
                      />
                    </div>
                  </div>
                )}

                {activeTab === "content" && (
                  <div className="space-y-6">
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-[#374151]">Instructions *</label>
                      <textarea
                        className={`w-full p-3 border rounded-md min-h-32 ${errors.instructions ? "border-red-500" : "border-[#e5e7eb]"}`}
                        placeholder="Provide detailed instructions for reviewers"
                        value={formData.instructions}
                        onChange={(e) => handleInputChange("instructions", e.target.value)}
                      />
                      {errors.instructions && (
                        <p className="text-sm text-red-500 flex items-center gap-1">
                          <AlertCircle className="w-4 h-4" />
                          {errors.instructions}
                        </p>
                      )}
                    </div>

                    <div className="space-y-2">
                      <label className="text-sm font-medium text-[#374151]">Evaluation Criteria</label>
                      <textarea
                        className="w-full p-3 border border-[#e5e7eb] rounded-md min-h-24"
                        placeholder="List the criteria reviewers should use for evaluation"
                        value={formData.criteria}
                        onChange={(e) => handleInputChange("criteria", e.target.value)}
                      />
                    </div>

                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <label className="text-sm font-medium text-[#374151]">Review Questions</label>
                        <Button type="button" variant="outline" size="sm" onClick={addQuestion}>
                          <Plus className="w-4 h-4 mr-1" />
                          Add Question
                        </Button>
                      </div>
                      
                      {errors.questions && (
                        <p className="text-sm text-red-500 flex items-center gap-1">
                          <AlertCircle className="w-4 h-4" />
                          {errors.questions}
                        </p>
                      )}
                      
                      {formData.questions.map((question, index) => (
                        <div key={index} className="flex items-start gap-2">
                          <Input
                            placeholder={`Question ${index + 1}`}
                            value={question}
                            onChange={(e) => handleQuestionChange(index, e.target.value)}
                            className={`flex-1 ${errors[`question-${index}`] ? "border-red-500" : ""}`}
                          />
                          {formData.questions.length > 1 && (
                            <Button
                              type="button"
                              variant="ghost"
                              size="sm"
                              className="text-red-600 hover:text-red-700 mt-1"
                              onClick={() => removeQuestion(index)}
                            >
                              <X className="w-4 h-4" />
                            </Button>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {activeTab === "settings" && (
                  <div className="space-y-6">
                    <div className="grid grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="text-sm font-medium text-[#374151]">Estimated Completion Time (minutes) *</label>
                        <Input
                          type="number"
                          min="5"
                          max="240"
                          value={formData.estimatedTime}
                          onChange={(e) => handleInputChange("estimatedTime", Number(e.target.value))}
                          className={errors.estimatedTime ? "border-red-500" : ""}
                        />
                        {errors.estimatedTime && (
                          <p className="text-sm text-red-500 flex items-center gap-1">
                            <AlertCircle className="w-4 h-4" />
                            {errors.estimatedTime}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="space-y-4">
                      <h3 className="font-medium text-[#374151]">Requirements</h3>
                      <div className="flex items-center space-x-2">
                        <Checkbox 
                          id="require-attachments" 
                          checked={formData.requireAttachments}
                          onCheckedChange={(checked) => handleInputChange("requireAttachments", checked as boolean)}
                        />
                        <label htmlFor="require-attachments" className="text-sm text-[#374151]">
                          Require file attachments
                        </label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Checkbox 
                          id="require-references" 
                          checked={formData.requireReferences}
                          onCheckedChange={(checked) => handleInputChange("requireReferences", checked as boolean)}
                        />
                        <label htmlFor="require-references" className="text-sm text-[#374151]">
                          Require reference citations
                        </label>
                      </div>
                    </div>

                    <div className="space-y-4">
                      <h3 className="font-medium text-[#374151]">AI Features</h3>
                      <div className="flex items-center space-x-2">
                        <Checkbox 
                          id="enable-ai" 
                          checked={formData.enableAiAssistance}
                          onCheckedChange={(checked) => handleInputChange("enableAiAssistance", checked as boolean)}
                        />
                        <label htmlFor="enable-ai" className="text-sm text-[#374151]">
                          Enable AI assistance for reviewers
                        </label>
                      </div>
                    </div>
                  </div>
                )}

                <div className="flex justify-between pt-6 mt-6 border-t border-[#e5e7eb]">
                  <div>
                    {activeTab !== "basic" && (
                      <Button
                        type="button"
                        variant="outline"
                        onClick={() => handleTabChange(activeTab === "content" ? "basic" : "content")}
                      >
                        <ChevronLeft className="w-4 h-4 mr-2" />
                        Previous
                      </Button>
                    )}
                  </div>
                  
                  <div className="flex gap-2">
                    {activeTab !== "settings" ? (
                      <Button className="bg-[#2563eb] text-white hover:bg-[#1d4ed8]"
                        type="button"
                        onClick={() => handleTabChange(activeTab === "basic" ? "content" : "settings")}
                      >
                        Next
                        <ChevronRight className="w-4 h-4 ml-2" />
                      </Button>
                    ) : (
                      <Button className="bg-[#2563eb] text-white hover:bg-[#1d4ed8]" type="submit">
                        <Save className="w-4 h-4 mr-2" />
                        Create Template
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
  )
}