"use client"

import { useState, useMemo } from "react"
import { ArrowLeft, Download, Send, Save, HelpCircle, Calendar, Clock, Star, Tag, Building, BarChart3, Database, FileText, FolderOpen, Settings, Users, Menu, Bell, Check, Upload, X, MessageSquare, Plus, UserPlus, MoreHorizontal, Search, CheckCircle, Home, Activity, Edit, Mail } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { toast, Toaster } from "sonner"
import Link from "next/link"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

interface TicketDetailProps {
  ticketId: string
}

// Mock data for tickets (should match your Ticket Board data)
const aiGeneratedTickets = [
  {
    id: "3042",
    title: "Quantum Computing Algorithms",
    description: "Review of recent advancements in quantum algorithms",
    field: "Computer Science",
    priority: "Medium",
    xp: 120,
    deadline: "Aug 24, 2025",
    estimatedTime: "2-3 hours",
    createdAt: "2025-08-15",
  },
  {
    id: "3041",
    title: "Neural Network Optimization",
    description: "Analysis of optimization techniques for deep learning",
    field: "Machine Learning",
    priority: "High",
    xp: 150,
    deadline: "Aug 20, 2025",
    estimatedTime: "3-4 hours",
    createdAt: "2025-08-10",
  },
  // ... rest of your ticket data
];

const customTasks = [
  {
    id: "C182",
    title: "Research Summary: Blockchain Applications",
    description: "Create a comprehensive summary of blockchain applications",
    field: "Computer Science",
    priority: "High",
    xp: 180,
    deadline: "Aug 19, 2025",
    estimatedTime: "4-5 hours",
    createdAt: "2025-08-12",
  },
  // ... rest of your task data
];

// Mock function to simulate claiming a ticket (replace with API call)
const mockClaimTicket = async (ticketId: string): Promise<boolean> => {
  console.log(`Claiming ticket ${ticketId}...`);
  // Simulate network request
  return new Promise((resolve) => setTimeout(() => resolve(true), 500));
};

// Mock function to save as draft
const mockSaveDraft = async (ticketId: string, draftData: any): Promise<boolean> => {
  console.log(`Saving draft for ticket ${ticketId}...`, draftData);
  // Simulate network request
  return new Promise((resolve) => setTimeout(() => resolve(true), 800));
};

// Mock function to request clarification
const mockRequestClarification = async (ticketId: string, message: string): Promise<boolean> => {
  console.log(`Requesting clarification for ticket ${ticketId}...`, message);
  // Simulate network request
  return new Promise((resolve) => setTimeout(() => resolve(true), 800));
};

// Mock data for available researchers
const mockResearchers = [
  { id: 1, name: "Sarah Chen", email: "sarah@research.edu", expertise: "Quantum Physics", avatar: "SC" },
  { id: 2, name: "David Kim", email: "david@quantum.org", expertise: "Quantum Algorithms", avatar: "DK" },
  { id: 3, name: "Maria Rodriguez", email: "maria@ai-lab.edu", expertise: "Machine Learning", avatar: "MR" },
  { id: 4, name: "James Wilson", email: "james@tech.com", expertise: "Quantum Hardware", avatar: "JW" },
  { id: 5, name: "Lisa Zhang", email: "lisa@cs.university.edu", expertise: "Theoretical CS", avatar: "LZ" },
];

// Mock data for current collaborators
const mockCollaborators = [
  { id: 1, name: "You", email: "you@example.com", role: "Owner", avatar: "Y" },
];

// Mock data for discussion threads
const mockThreads = [
  {
    id: 1,
    author: { name: "Sarah Chen", avatar: "SC" },
    message: "I've reviewed the quantum error correction section. The methodology seems sound, but I have questions about the sample size used in simulation 3B.",
    timestamp: "2 hours ago",
    replies: [
      {
        id: 1,
        author: { name: "You", avatar: "Y" },
        message: "Thanks for catching that. I'll double-check the simulation parameters and get back to you.",
        timestamp: "1 hour ago"
      }
    ]
  },
  {
    id: 2,
    author: { name: "David Kim", avatar: "DK" },
    message: "Has anyone compared these results with the recent IBM paper on similar quantum optimization techniques?",
    timestamp: "30 minutes ago",
    replies: []
  }
];

export default function TicketDetail({ ticketId }: TicketDetailProps) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [isClaimed, setIsClaimed] = useState(false);
  const [isClaiming, setIsClaiming] = useState(false);
  const [isSavingDraft, setIsSavingDraft] = useState(false);
  const [isRequestingClarification, setIsRequestingClarification] = useState(false);
  const [attachedFiles, setAttachedFiles] = useState<File[]>([]);
  const [newMessage, setNewMessage] = useState("");
  const [threads, setThreads] = useState(mockThreads);
  const [collaborators, setCollaborators] = useState(mockCollaborators);
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState<any[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const [draftNotes, setDraftNotes] = useState("");
  const [clarificationRequest, setClarificationRequest] = useState({
    subject: "",
    message: "",
    priority: "medium"
  });
  const [isClarificationDialogOpen, setIsClarificationDialogOpen] = useState(false);

  // Find the current ticket data based on the ticketId
  const ticketData = useMemo(() => {
    const allTickets = [
      ...aiGeneratedTickets.map(t => ({ ...t, type: "AI Paper" })),
      ...customTasks.map(t => ({ ...t, type: "Custom Task" }))
    ];
    return allTickets.find(ticket => ticket.id === ticketId);
  }, [ticketId]);

  const handleClaimTicket = async () => {
    setIsClaiming(true);
    try {
      const success = await mockClaimTicket(ticketId);
      if (success) {
        setIsClaimed(true);
        // Show success toast
        toast.success("Ticket claimed successfully!", {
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
      } else {
        console.error("Failed to claim ticket");
        toast.error("Failed to claim ticket", {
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
    } catch (error) {
      console.error("Error claiming ticket:", error);
      toast.error("Error claiming ticket", {
        style: {
          backgroundColor: "#fef2f2",
          color: "#991b1b",
          border: "1px solid #ef4444",
          borderRadius: "8px",
          padding: "16px",
        },
        duration: 3000,
      });
    } finally {
      setIsClaiming(false);
    }
  };

  const handleSaveDraft = async () => {
    setIsSavingDraft(true);
    try {
      const draftData = {
        notes: draftNotes,
        files: attachedFiles.map(f => f.name),
        lastSaved: new Date().toISOString()
      };
      
      const success = await mockSaveDraft(ticketId, draftData);
      if (success) {
        // Show success toast
        toast.success("Draft saved successfully!", {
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
      } else {
        console.error("Failed to save draft");
        toast.error("Failed to save draft", {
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
    } catch (error) {
      console.error("Error saving draft:", error);
      toast.error("Error saving draft", {
        style: {
          backgroundColor: "#fef2f2",
          color: "#991b1b",
          border: "1px solid #ef4444",
          borderRadius: "8px",
          padding: "16px",
        },
        duration: 3000,
      });
    } finally {
      setIsSavingDraft(false);
    }
  };

  const handleRequestClarification = async () => {
    if (!clarificationRequest.message.trim()) {
      toast.error("Please provide a message for your clarification request", {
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

    setIsRequestingClarification(true);
    try {
      const success = await mockRequestClarification(ticketId, clarificationRequest);
      if (success) {
        // Show success toast
        toast.success("Clarification request sent successfully!", {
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
        
        // Reset form and close dialog
        setClarificationRequest({
          subject: "",
          message: "",
          priority: "medium"
        });
        setIsClarificationDialogOpen(false);
      } else {
        console.error("Failed to send clarification request");
        toast.error("Failed to send clarification request", {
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
    } catch (error) {
      console.error("Error sending clarification request:", error);
      toast.error("Error sending clarification request", {
        style: {
          backgroundColor: "#fef2f2",
          color: "#991b1b",
          border: "1px solid #ef4444",
          borderRadius: "8px",
          padding: "16px",
        },
        duration: 3000,
      });
    } finally {
      setIsRequestingClarification(false);
    }
  };

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files;
    if (files) {
      const newFiles = Array.from(files);
      setAttachedFiles(prevFiles => [...prevFiles, ...newFiles]);
      
      // Show success toast for each file uploaded
      newFiles.forEach(file => {
        toast.success(`File "${file.name}" uploaded successfully`, {
          style: {
            backgroundColor: "#f0fdf4",
            color: "#166534",
            border: "1px solid #22c55e",
            borderRadius: "8px",
            padding: "16px",
          },
          duration: 2000,
        });
      });
    }
    event.target.value = '';
  };

  const handleRemoveFile = (indexToRemove: number) => {
    const removedFile = attachedFiles[indexToRemove];
    setAttachedFiles(prevFiles => prevFiles.filter((_, index) => index !== indexToRemove));
    
    toast.info(`File "${removedFile.name}" removed`, {
      style: {
        backgroundColor: "#eff6ff",
        color: "#1e40af",
        border: "1px solid #3b82f6",
        borderRadius: "8px",
        padding: "16px",
      },
      duration: 2000,
    });
  };

  const handleSubmitFinal = () => {
    if (attachedFiles.length === 0) {
      toast.error("Please attach at least one file before submitting", {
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

    console.log("Submitting final version with files:", attachedFiles);
    
    // Show success toast
    toast.success("Submission completed successfully!", {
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

    // Reset files after a delay to ensure toast is visible
    setTimeout(() => {
      setAttachedFiles([]);
    }, 1000);
  };

  const handleSendMessage = () => {
    if (newMessage.trim()) {
      const newThread = {
        id: Date.now(),
        author: { name: "You", avatar: "Y" },
        message: newMessage,
        timestamp: "Just now",
        replies: []
      };
      setThreads([...threads, newThread]);
      setNewMessage("");
      
      toast.success("Message sent successfully", {
        style: {
          backgroundColor: "#f0fdf4",
          color: "#166534",
          border: "1px solid #22c55e",
          borderRadius: "8px",
          padding: "16px",
        },
        duration: 2000,
      });
    }
  };

  const handleSearchResearchers = (query: string) => {
    setSearchQuery(query);
    if (query.trim() === "") {
      setSearchResults([]);
      setIsSearching(false);
      return;
    }
    
    setIsSearching(true);
    // Simulate API search
    const results = mockResearchers.filter(researcher =>
      researcher.name.toLowerCase().includes(query.toLowerCase()) ||
      researcher.expertise.toLowerCase().includes(query.toLowerCase()) ||
      researcher.email.toLowerCase().includes(query.toLowerCase())
    );
    
    setSearchResults(results);
  };

  const handleAddCollaborator = (researcher: any) => {
    const newCollaborator = {
      ...researcher,
      role: "Reviewer"
    };
    setCollaborators([...collaborators, newCollaborator]);
    setSearchQuery("");
    setSearchResults([]);
    setIsSearching(false);
    
    toast.success(`Added ${researcher.name} as collaborator`, {
      style: {
        backgroundColor: "#f0fdf4",
        color: "#166534",
        border: "1px solid #22c55e",
        borderRadius: "8px",
        padding: "16px",
      },
      duration: 2000,
    });
  };

  const handleRemoveCollaborator = (id: number) => {
    const removedCollaborator = collaborators.find(collab => collab.id === id);
    setCollaborators(collaborators.filter(collab => collab.id !== id));
    
    if (removedCollaborator) {
      toast.info(`Removed ${removedCollaborator.name} from collaborators`, {
        style: {
          backgroundColor: "#eff6ff",
          color: "#1e40af",
          border: "1px solid #3b82f6",
          borderRadius: "8px",
          padding: "16px",
        },
        duration: 2000,
      });
    }
  };

  // Show loading state if ticket data is not found
  if (!ticketData) {
    return (
      <div className="min-h-screen bg-[#f9fafb] flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-semibold text-[#1f2937] mb-4">Ticket Not Found</h1>
          <p className="text-[#6b7280] mb-6">The ticket with ID #{ticketId} could not be found.</p>
          <Link href="/ticket-board">
            <Button className="bg-[#2563eb] hover:bg-[#1d4ed8] text-white">
              Back to Ticket Board
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#f9fafb]">
      {/* Toast Provider */}
      <Toaster position="top-right" richColors />
      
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
              {[
                { href: "/researcher-dashboard", icon:Home, label: "Dashboard"},
                { href: "/ticket-board", icon: FileText, label: "Overview" , active: true },
                { href: "/researcher-analytics", icon: Activity, label: "Analytics" },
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

        {/* Content Area */}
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
                    <Link href="/ticket-board">
                      <ArrowLeft className="h-4 w-4" />
                    </Link>
                  </Button>
                  <div>
                    <h1 className="text-xl font-semibold text-[#1f2937]">{ticketData.title}</h1>
                    <div className="flex items-center space-x-2 mt-1">
                      <Badge variant="secondary" className="bg-[#2563eb] text-white">
                        {ticketData.type}
                      </Badge>
                      <Badge variant="outline" className="border-[#f59e0b] text-[#f59e0b]">
                        {ticketData.priority} Priority
                      </Badge>
                      <Badge variant={isClaimed ? "default" : "outline"} className={isClaimed ? "bg-green-500" : "bg-gray-100"}>
                        {isClaimed ? (
                          <>
                            <Check className="w-3 h-3 mr-1" /> Claimed by You
                          </>
                        ) : (
                          "Unclaimed"
                        )}
                      </Badge>
                    </div>
                  </div>
                </div>
              </div>
              <div className="flex items-center space-x-4 text-sm text-[#6b7280]">
                <span>
                  Ticket ID: <span className="font-medium text-[#374151]">#{ticketData.id}</span>
                </span>
                <span>
                  Status: <span className="font-medium text-[#374151]">{isClaimed ? 'In Progress' : 'Available'}</span>
                </span>
                <span>
                  Deadline: <span className="font-medium text-[#374151]">{ticketData.deadline}</span>
                </span>
                <div className="flex items-center space-x-1 text-[#22c55e]">
                  <div className="w-2 h-2 bg-[#22c55e] rounded-full"></div>
                  <span className="font-medium">SLA: 12h 32m remaining</span>
                </div>
              </div>
            </div>
          </div>
          
          <main className="p-6">
            <div className="grid grid-cols-3 gap-6">
              {/* Left Column - Paper Information & Discussion */}
              <div className="col-span-2 space-y-6">
                {/* Paper Information */}
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg font-semibold text-[#1f2937]">Paper Information</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <h3 className="font-medium text-[#374151] mb-2">Abstract</h3>
                      <p className="text-[#6b7280] text-sm leading-relaxed">
                        {ticketData.description}
                      </p>
                    </div>

                    <Separator />

                    <div>
                      <h3 className="font-medium text-[#374151] mb-3">Attached Files</h3>
                      <div className="space-y-2">
                        {isClaimed && attachedFiles.map((file, index) => (
                          <div key={index} className="flex items-center justify-between p-3 bg-[#f0fdf4] rounded-lg border border-[#bbf7d0]">
                            <div className="flex items-center space-x-3">
                              <div className="w-8 h-8 bg-[#16a34a] rounded flex items-center justify-center">
                                <span className="text-white text-xs font-medium">NEW</span>
                              </div>
                              <span className="text-[#374151] font-medium">{file.name}</span>
                            </div>
                            <div className="flex items-center space-x-2">
                              <span className="text-[#6b7280] text-sm">{(file.size / 1024 / 1024).toFixed(2)} MB</span>
                              <Button 
                                size="sm" 
                                variant="ghost" 
                                className="p-1 text-red-500 hover:text-red-700 hover:bg-red-100"
                                onClick={() => handleRemoveFile(index)}
                              >
                                <X className="h-4 w-4" />
                              </Button>
                            </div>
                          </div>
                        ))}

                        {isClaimed && (
                          <div className="pt-2">
                            <input
                              type="file"
                              id="file-upload"
                              multiple
                              onChange={handleFileUpload}
                              className="hidden"
                            />
                            <label htmlFor="file-upload">
                              <Button variant="outline" className="w-full" asChild>
                                <span>
                                  <Upload className="h-4 w-4 mr-2" />
                                  Add Review Files
                                </span>
                              </Button>
                            </label>
                          </div>
                        )}
                      </div>
                    </div>

                    <Separator />

                    {/* Draft Notes Section */}
                    {isClaimed && (
                      <div>
                        <h3 className="font-medium text-[#374151] mb-3">Draft Notes</h3>
                        <Textarea
                          placeholder="Add your notes and observations here. These will be saved with your draft."
                          value={draftNotes}
                          onChange={(e) => setDraftNotes(e.target.value)}
                          className="min-h-[120px]"
                        />
                        <div className="flex justify-end mt-2">
                          <span className="text-sm text-[#6b7280]">
                            {draftNotes.length}/5000 characters
                          </span>
                        </div>
                      </div>
                    )}

                    <Separator />

                    <div>
                      <h3 className="font-medium text-[#374151] mb-3">Review Instructions</h3>
                      <ul className="space-y-2 text-[#6b7280] text-sm">
                        <li className="flex items-start space-x-2">
                          <div className="w-1.5 h-1.5 bg-[#6b7280] rounded-full mt-2 flex-shrink-0"></div>
                          <span>Verify the accuracy of technical claims and mathematical derivations</span>
                        </li>
                        <li className="flex items-start space-x-2">
                          <div className="w-1.5 h-1.5 bg-[#6b7280] rounded-full mt-2 flex-shrink-0"></div>
                          <span>Assess the novelty of the proposed quantum error correction approach</span>
                        </li>
                        <li className="flex items-start space-x-2">
                          <div className="w-1.5 h-1.5 bg-[#6b7280] rounded-full mt-2 flex-shrink-0"></div>
                          <span>Evaluate the validity of the experimental methodology and statistical analysis</span>
                        </li>
                        <li className="flex items-start space-x-2">
                          <div className="w-1.5 h-1.5 bg-[#6b7280] rounded-full mt-2 flex-shrink-0"></div>
                          <span>Check for consistency between the paper's claims and the provided simulation data</span>
                        </li>
                        <li className="flex items-start space-x-2">
                          <div className="w-1.5 h-1.5 bg-[#6b7280] rounded-full mt-2 flex-shrink-0"></div>
                          <span>Suggest improvements to the presentation of results and overall paper structure</span>
                        </li>
                      </ul>
                    </div>
                  </CardContent>
                </Card>

                {/* Discussion Threads - Only shown after claiming */}
                {isClaimed && (
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-lg font-semibold text-[#1f2937] flex items-center">
                        <MessageSquare className="w-5 h-5 mr-2" />
                        Discussion Threads
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        {threads.map((thread) => (
                          <div key={thread.id} className="p-4 bg-white rounded-lg border border-[#e5e7eb]">
                            <div className="flex items-start space-x-3">
                              <Avatar>
                                <AvatarFallback className="bg-[#8b5cf6] text-white">
                                  {thread.author.avatar}
                                </AvatarFallback>
                              </Avatar>
                              <div className="flex-1">
                                <div className="flex items-center justify-between">
                                  <p className="font-medium text-[#374151]">{thread.author.name}</p>
                                  <span className="text-sm text-[#6b7280]">{thread.timestamp}</span>
                                </div>
                                <p className="text-[#374151] mt-2">{thread.message}</p>
                                
                                {thread.replies.length > 0 && (
                                  <div className="mt-3 pl-4 border-l-2 border-[#e5e7eb]">
                                    {thread.replies.map((reply) => (
                                      <div key={reply.id} className="py-3">
                                        <div className="flex items-start space-x-3">
                                          <Avatar className="h-6 w-6">
                                            <AvatarFallback className="bg-[#10b981] text-white text-xs">
                                              {reply.author.avatar}
                                            </AvatarFallback>
                                          </Avatar>
                                          <div className="flex-1">
                                            <div className="flex items-center justify-between">
                                              <p className="font-medium text-[#374151] text-sm">{reply.author.name}</p>
                                              <span className="text-xs text-[#6b7280]">{reply.timestamp}</span>
                                            </div>
                                            <p className="text-[#374151] text-sm mt-1">{reply.message}</p>
                                          </div>
                                        </div>
                                      </div>
                                    ))}
                                  </div>
                                )}
                              </div>
                            </div>
                          </div>
                        ))}

                        <div className="flex space-x-2">
                          <Input
                            placeholder="Add a comment or question..."
                            value={newMessage}
                            onChange={(e) => setNewMessage(e.target.value)}
                            onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                          />
                          <Button onClick={handleSendMessage}>
                            <Send className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                )}
              </div>

              {/* Right Column - Actions, Collaboration & Details */}
              <div className="space-y-6">
                {/* Actions */}
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg font-semibold text-[#1f2937]">Actions</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    {isClaimed ? (
                      <>
                        <Button 
                          onClick={handleSubmitFinal}
                          className="w-full bg-[#2563eb] hover:bg-[#1d4ed8] text-white"
                          disabled={attachedFiles.length === 0}
                        >
                          <Send className="w-4 h-4 mr-2" />
                          Submit Final Version
                        </Button>
                        
                        <Button 
                          onClick={handleSaveDraft}
                          className="w-full border-[#d1d5db] text-[#374151] bg-gray-00 hover:bg-[#f3f4f6]"
                          disabled={isSavingDraft}
                        >
                          {isSavingDraft ? (
                            <>
                              <div className="animate-spin mr-2">
                                <Save className="w-4 h-4" />
                              </div>
                              Saving...
                            </>
                          ) : (
                            <>
                              <Save className="w-4 h-4 mr-2" />
                              Save as Draft
                            </>
                          )}
                        </Button>
                        
                        <Dialog open={isClarificationDialogOpen} onOpenChange={setIsClarificationDialogOpen}>
                          <DialogTrigger asChild>
                            <Button variant="outline" className="w-full border-[#d1d5db] text-[#374151] bg-transparent hover:bg-[#f3f4f6]">
                              <HelpCircle className="w-4 h-4 mr-2" />
                              Request Clarification
                            </Button>
                          </DialogTrigger>
                          <DialogContent className="sm:max-w-[500px]">
                            <DialogHeader>
                              <DialogTitle className="flex items-center">
                                <HelpCircle className="w-5 h-5 mr-2 text-[#2563eb]" />
                                Request Clarification
                              </DialogTitle>
                              <DialogDescription>
                                Ask for clarification on any aspects of this ticket that are unclear.
                              </DialogDescription>
                            </DialogHeader>
                            <div className="grid gap-4 py-4">
                              <div className="grid gap-2">
                                <label htmlFor="subject" className="text-sm font-medium">
                                  Subject
                                </label>
                                <Input
                                  id="subject"
                                  placeholder="What do you need clarification on?"
                                  value={clarificationRequest.subject}
                                  onChange={(e) => setClarificationRequest({...clarificationRequest, subject: e.target.value})}
                                />
                              </div>
                              <div className="grid gap-2">
                                <label htmlFor="priority" className="text-sm font-medium">
                                  Priority
                                </label>
                                <Select 
                                  value={clarificationRequest.priority} 
                                  onValueChange={(value) => setClarificationRequest({...clarificationRequest, priority: value})}
                                >
                                  <SelectTrigger>
                                    <SelectValue placeholder="Select priority" />
                                  </SelectTrigger>
                                  <SelectContent>
                                    <SelectItem value="low">Low Priority</SelectItem>
                                    <SelectItem value="medium">Medium Priority</SelectItem>
                                    <SelectItem value="high">High Priority</SelectItem>
                                    <SelectItem value="urgent">Urgent</SelectItem>
                                  </SelectContent>
                                </Select>
                              </div>
                              <div className="grid gap-2">
                                <label htmlFor="message" className="text-sm font-medium">
                                  Message
                                </label>
                                <Textarea
                                  id="message"
                                  placeholder="Describe what you need clarification on in detail..."
                                  value={clarificationRequest.message}
                                  onChange={(e) => setClarificationRequest({...clarificationRequest, message: e.target.value})}
                                  className="min-h-[120px]"
                                />
                              </div>
                            </div>
                            <div className="flex justify-end gap-3">
                              <Button 
                                variant="outline" 
                                onClick={() => setIsClarificationDialogOpen(false)}
                              >
                                Cancel
                              </Button>
                              <Button 
                                onClick={handleRequestClarification}
                                disabled={isRequestingClarification || !clarificationRequest.message.trim()}
                              >
                                {isRequestingClarification ? (
                                  <>
                                    <div className="animate-spin mr-2">
                                      <Mail className="w-4 h-4" />
                                    </div>
                                    Sending...
                                  </>
                                ) : (
                                  <>
                                    <Send className="w-4 h-4 mr-2" />
                                    Send Request
                                  </>
                                )}
                              </Button>
                            </div>
                          </DialogContent>
                        </Dialog>
                      </>
                    ) : (
                      <Button 
                        onClick={handleClaimTicket}
                        className="w-full bg-green-600 hover:bg-green-700 text-white"
                        disabled={isClaiming}
                      >
                        {isClaiming ? (
                          <>
                            <div className="animate-spin mr-2">
                              <Check className="w-4 h-4" />
                            </div>
                            Claiming...
                          </>
                        ) : (
                          <>
                            Claim This Ticket
                            <Check className="w-4 h-4 ml-2" />
                          </>
                        )}
                      </Button>
                    )}
                  </CardContent>
                </Card>

                {/* Collaboration Section - Only shown after claiming */}
                {isClaimed && (
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-lg font-semibold text-[#1f2937] flex items-center">
                        <Users className="w-5 h-5 mr-2" />
                        Team Collaboration
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      {/* Search for Researchers */}
                      <div className="space-y-3">
                        <h3 className="font-medium text-[#374151]">Add Collaborators</h3>
                        <div className="relative">
                          <Search className="absolute left-3 top-3 h-4 w-4 text-[#6b7280]" />
                          <Input
                            placeholder="Search researchers by name or expertise..."
                            value={searchQuery}
                            onChange={(e) => handleSearchResearchers(e.target.value)}
                            className="pl-9"
                          />
                        </div>

                        {/* Search Results */}
                        {isSearching && searchResults.length > 0 && (
                          <div className="border rounded-lg bg-white p-2 max-h-60 overflow-y-auto">
                            {searchResults.map((researcher) => (
                              <div key={researcher.id} className="flex items-center justify-between p-2 hover:bg-gray-50 rounded">
                                <div className="flex items-center space-x-3">
                                  <Avatar>
                                    <AvatarFallback className="bg-[#2563eb] text-white">
                                      {researcher.avatar}
                                    </AvatarFallback>
                                  </Avatar>
                                  <div>
                                    <p className="font-medium text-[#374151] text-sm">{researcher.name}</p>
                                    <p className="text-xs text-[#6b7280]">{researcher.expertise}</p>
                                  </div>
                                </div>
                                <Button 
                                  size="sm" 
                                  onClick={() => handleAddCollaborator(researcher)}
                                  disabled={collaborators.some(c => c.id === researcher.id)}
                                >
                                  {collaborators.some(c => c.id === researcher.id) ? "Added" : "Add"}
                                </Button>
                              </div>
                            ))}
                          </div>
                        )}

                        {isSearching && searchResults.length === 0 && searchQuery && (
                          <p className="text-sm text-[#6b7280] text-center py-4">No researchers found</p>
                        )}
                      </div>

                      <Separator />

                      {/* Current Collaborators */}
                      <div>
                        <h3 className="font-medium text-[#374151] mb-3">Current Team ({collaborators.length})</h3>
                        <div className="space-y-3">
                          {collaborators.map((collaborator) => (
                            <div key={collaborator.id} className="flex items-center justify-between p-3 bg-[#f9fafb] rounded-lg border border-[#e5e7eb]">
                              <div className="flex items-center space-x-3">
                                <Avatar>
                                  <AvatarFallback className="bg-[#2563eb] text-white">
                                    {collaborator.avatar}
                                  </AvatarFallback>
                                </Avatar>
                                <div>
                                  <p className="font-medium text-[#374151] text-sm">{collaborator.name}</p>
                                  <p className="text-xs text-[#6b7280]">{collaborator.email}</p>
                                </div>
                              </div>
                              <div className="flex items-center space-x-2">
                                <Badge variant="outline" className="bg-[#e5e7eb] text-xs">
                                  {collaborator.role}
                                </Badge>
                                {collaborator.role !== "Owner" && (
                                  <Button 
                                    variant="ghost" 
                                    size="sm" 
                                    className="h-8 w-8 p-0 text-red-500"
                                    onClick={() => handleRemoveCollaborator(collaborator.id)}
                                  >
                                    <X className="h-4 w-4" />
                                  </Button>
                                )}
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                )}

                {/* Ticket Details */}
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg font-semibold text-[#1f2937]">Ticket Details</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-3">
                      <div>
                        <span className="text-[#6b7280] text-sm">Category</span>
                        <div className="flex items-center space-x-2 mt-1">
                          <Tag className="w-4 h-4 text-[#6b7280]" />
                          <span className="text-[#374151] font-medium">{ticketData.field}</span>
                        </div>
                      </div>

                      <div>
                        <span className="text-[#6b7280] text-sm">Field</span>
                        <div className="flex items-center space-x-2 mt-1">
                          <Building className="w-4 h-4 text-[#6b7280]" />
                          <span className="text-[#374151] font-medium">{ticketData.field}</span>
                        </div>
                      </div>

                      <div>
                        <span className="text-[#6b7280] text-sm">Assigned Date</span>
                        <div className="flex items-center space-x-2 mt-1">
                          <Calendar className="w-4 h-4 text-[#6b7280]" />
                          <span className="text-[#374151] font-medium">{ticketData.createdAt}</span>
                        </div>
                      </div>

                      <div>
                        <span className="text-[#6b7280] text-sm">Estimated Time</span>
                        <div className="flex items-center space-x-2 mt-1">
                          <Clock className="w-4 h-4 text-[#6b7280]" />
                          <span className="text-[#374151] font-medium">{ticketData.estimatedTime}</span>
                        </div>
                      </div>

                      <div>
                        <span className="text-[#6b7280] text-sm">XP Reward</span>
                        <div className="flex items-center space-x-2 mt-1">
                          <Star className="w-4 h-4 text-[#6b7280]" />
                          <span className="text-[#374151] font-medium">{ticketData.xp} XP</span>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </main>
        </div>
      </div>
    </div>
  )
}