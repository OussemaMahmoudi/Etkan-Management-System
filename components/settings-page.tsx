"use client"

import { useState } from "react"
import {
  Settings,
  Save,
  Users,
  Database,
  Shield,
  Bell,
  Globe,
  Server,
  Code,
  FileText,
  Lock,
  Mail,
  Calendar,
  Download,
  Upload,
  Trash2,
  RefreshCw,
  Eye,
  EyeOff,
  CheckCircle,
  XCircle,
  Plus,
  Edit,
  Menu,
  Home,
  FolderOpen,
  BarChart3,
  Activity,
  HelpCircle,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Separator } from "@/components/ui/separator"

export default function SettingsPage() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true)
  const [activeTab, setActiveTab] = useState("general")
  const [settings, setSettings] = useState({
    // General Settings
    siteName: "ETKAN AI Research Platform",
    siteDescription: "Advanced AI Research Collaboration Platform",
    timezone: "UTC-4",
    dateFormat: "MM/DD/YYYY",
    language: "english",
    maintenanceMode: false,
    
    // User Management
    userRegistration: true,
    emailVerification: true,
    maxUsers: 100,
    sessionTimeout: 24,
    
    // System Settings
    cacheEnabled: true,
    compressionEnabled: true,
    backupFrequency: "daily",
    logRetention: 30,
    
    // Security Settings
    twoFactorAuth: true,
    passwordMinLength: 8,
    passwordRequireSpecial: true,
    loginAttempts: 5,
    sessionLifetime: 24,
    
    // Notification Settings
    emailNotifications: true,
    ticketAssigned: true,
    ticketCompleted: true,
    systemAlerts: true,
    weeklyReports: true,
    
    // API Settings
    apiEnabled: true,
    apiRateLimit: 1000,
    apiKeyExpiration: 90,
    webhooksEnabled: true,
  })

  const handleSettingChange = (key: string, value: any) => {
    setSettings(prev => ({
      ...prev,
      [key]: value
    }))
  }

  const saveSettings = () => {
    console.log("Saving settings:", settings)
    // In a real application, this would save to your backend
  }

  const resetToDefaults = () => {
    if (confirm("Are you sure you want to reset all settings to default values?")) {
      console.log("Resetting to default settings")
      // Reset logic would go here
    }
  }

  const exportSettings = () => {
    console.log("Exporting settings")
    const dataStr = JSON.stringify(settings, null, 2)
    const dataUri = 'data:application/json;charset=utf-8,'+ encodeURIComponent(dataStr)
    const exportFileDefaultName = 'etkan-settings.json'
    
    const linkElement = document.createElement('a')
    linkElement.setAttribute('href', dataUri)
    linkElement.setAttribute('download', exportFileDefaultName)
    linkElement.click()
  }

  const systemStats = {
    totalUsers: 47,
    activeUsers: 32,
    totalTickets: 245,
    completedTickets: 198,
    storageUsed: "2.4GB",
    systemUptime: "99.98%",
    lastBackup: "2025-08-25 23:45"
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
              { href: "/admin-dashboard", icon: Home, label: "Dashboard" },
              { href: "/ticket-management", icon: FolderOpen, label: "Ticket Management" },
              { href: "/reviewer-management", icon: Users, label: "Reviewer Management" },
              { href: "/task-templates", icon: Database, label: "Task Templates" },
              { href: "/analytics-page", icon: Activity, label: "Analytics" },
              { href: "/reports", icon: FileText, label: "Reports" },
              { href: "/settings", icon: Settings, label: "Settings", active: true },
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
              <h1 className="text-2xl font-semibold text-[#1f2937]">System Settings</h1>
              <p className="text-[#6b7280]">Configure and manage platform settings</p>
            </div>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-4 ml-4">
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
          </div>
        </header>

        <div className="flex-1 p-6 overflow-auto">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
            {/* Settings Navigation */}
            <div className="lg:col-span-1">
              <Card>
                <CardHeader>
                  <CardTitle>Configuration</CardTitle>
                  <CardDescription>System settings categories</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    {[
                      { id: "general", label: "General Settings", icon: Settings },
                      { id: "users", label: "User Management", icon: Users },
                      { id: "system", label: "System Config", icon: Server },
                      { id: "security", label: "Security", icon: Shield },
                      { id: "notifications", label: "Notifications", icon: Bell },
                      { id: "api", label: "API Settings", icon: Code },
                      { id: "backup", label: "Backup & Restore", icon: Database },
                    ].map((item) => (
                      <Button 
                        key={item.id}
                        variant={activeTab === item.id ? "default" : "ghost"}
                        className="w-full justify-start "
                        onClick={() => setActiveTab(item.id)}
                      >
                        <item.icon className="w-4 h-4 mr-2" />
                        {item.label}
                      </Button>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* System Status */}
              <Card className="mt-6">
                <CardHeader>
                  <CardTitle>System Status</CardTitle>
                  <CardDescription>Current platform metrics</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3 text-sm">
                    <div className="flex justify-between">
                      <span className="text-[#6b7280]">Total Users</span>
                      <span className="font-medium">{systemStats.totalUsers}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-[#6b7280]">Active Users</span>
                      <span className="font-medium">{systemStats.activeUsers}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-[#6b7280]">Total Tickets</span>
                      <span className="font-medium">{systemStats.totalTickets}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-[#6b7280]">Storage Used</span>
                      <span className="font-medium">{systemStats.storageUsed}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-[#6b7280]">System Uptime</span>
                      <Badge variant="outline" className="bg-green-100 text-green-800">
                        {systemStats.systemUptime}
                      </Badge>
                    </div>
                    <Separator className="my-2" />
                    <div className="flex justify-between items-center">
                      <span className="text-[#6b7280]">Last Backup</span>
                      <span className="text-xs text-[#6b7280]">{systemStats.lastBackup}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Settings Content */}
            <div className="lg:col-span-3">
              <Card>
                <CardHeader className="flex flex-row items-center justify-between">
                  <div>
                    <CardTitle className="flex items-center gap-2">
                      <Settings className="w-5 h-5" />
                      {activeTab === "general" && "General Settings"}
                      {activeTab === "users" && "User Management"}
                      {activeTab === "system" && "System Configuration"}
                      {activeTab === "security" && "Security Settings"}
                      {activeTab === "notifications" && "Notification Settings"}
                      {activeTab === "api" && "API Configuration"}
                      {activeTab === "backup" && "Backup & Restore"}
                    </CardTitle>
                    <CardDescription>
                      {activeTab === "general" && "Configure basic platform settings and preferences"}
                      {activeTab === "users" && "Manage user accounts and registration settings"}
                      {activeTab === "system" && "System performance and maintenance configuration"}
                      {activeTab === "security" && "Security policies and access controls"}
                      {activeTab === "notifications" && "Email and system notification preferences"}
                      {activeTab === "api" && "API access and integration settings"}
                      {activeTab === "backup" && "Data backup and restoration management"}
                    </CardDescription>
                  </div>
                  <div className="flex gap-2">
                    <Button variant="outline" onClick={resetToDefaults}>
                      <RefreshCw className="w-4 h-4 mr-2" />
                      Reset Defaults
                    </Button>
                    <Button onClick={saveSettings}>
                      <Save className="w-4 h-4 mr-2" />
                      Save Changes
                    </Button>
                  </div>
                </CardHeader>

                <CardContent>
                  {/* General Settings */}
                  {activeTab === "general" && (
                    <div className="space-y-6">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                          <Label htmlFor="siteName">Platform Name</Label>
                          <Input
                            id="siteName"
                            value={settings.siteName}
                            onChange={(e) => handleSettingChange("siteName", e.target.value)}
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="siteDescription">Platform Description</Label>
                          <Input
                            id="siteDescription"
                            value={settings.siteDescription}
                            onChange={(e) => handleSettingChange("siteDescription", e.target.value)}
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        <div className="space-y-2">
                          <Label htmlFor="timezone">Timezone</Label>
                          <Select value={settings.timezone} onValueChange={(v) => handleSettingChange("timezone", v)}>
                            <SelectTrigger>
                              <SelectValue placeholder="Select timezone" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="UTC-4">UTC-4 (Eastern Time)</SelectItem>
                              <SelectItem value="UTC-5">UTC-5 (Central Time)</SelectItem>
                              <SelectItem value="UTC-6">UTC-6 (Mountain Time)</SelectItem>
                              <SelectItem value="UTC-7">UTC-7 (Pacific Time)</SelectItem>
                              <SelectItem value="UTC+0">UTC+0 (GMT)</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>

                        <div className="space-y-2">
                          <Label htmlFor="dateFormat">Date Format</Label>
                          <Select value={settings.dateFormat} onValueChange={(v) => handleSettingChange("dateFormat", v)}>
                            <SelectTrigger>
                              <SelectValue placeholder="Select format" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="MM/DD/YYYY">MM/DD/YYYY</SelectItem>
                              <SelectItem value="DD/MM/YYYY">DD/MM/YYYY</SelectItem>
                              <SelectItem value="YYYY-MM-DD">YYYY-MM-DD</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>

                        <div className="space-y-2">
                          <Label htmlFor="language">Language</Label>
                          <Select value={settings.language} onValueChange={(v) => handleSettingChange("language", v)}>
                            <SelectTrigger>
                              <SelectValue placeholder="Select language" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="english">English</SelectItem>
                              <SelectItem value="spanish">Spanish</SelectItem>
                              <SelectItem value="french">French</SelectItem>
                              <SelectItem value="german">German</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      </div>

                      <div className="flex items-center justify-between p-4 border rounded-lg">
                        <div className="space-y-0.5">
                          <Label htmlFor="maintenanceMode">Maintenance Mode</Label>
                          <p className="text-sm text-[#6b7280]">Enable to put the system under maintenance</p>
                        </div>
                        <Switch
                          id="maintenanceMode"
                          checked={settings.maintenanceMode}
                          onCheckedChange={(v) => handleSettingChange("maintenanceMode", v)}
                        />
                      </div>
                    </div>
                  )}

                  {/* User Management */}
                  {activeTab === "users" && (
                    <div className="space-y-6">
                      <div className="flex items-center justify-between p-4 border rounded-lg">
                        <div className="space-y-0.5">
                          <Label htmlFor="userRegistration">User Registration</Label>
                          <p className="text-sm text-[#6b7280]">Allow new users to register accounts</p>
                        </div>
                        <Switch
                          id="userRegistration"
                          checked={settings.userRegistration}
                          onCheckedChange={(v) => handleSettingChange("userRegistration", v)}
                        />
                      </div>

                      <div className="flex items-center justify-between p-4 border rounded-lg">
                        <div className="space-y-0.5">
                          <Label htmlFor="emailVerification">Email Verification</Label>
                          <p className="text-sm text-[#6b7280]">Require email verification for new accounts</p>
                        </div>
                        <Switch
                          id="emailVerification"
                          checked={settings.emailVerification}
                          onCheckedChange={(v) => handleSettingChange("emailVerification", v)}
                        />
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                          <Label htmlFor="maxUsers">Maximum Users</Label>
                          <Input
                            id="maxUsers"
                            type="number"
                            value={settings.maxUsers}
                            onChange={(e) => handleSettingChange("maxUsers", parseInt(e.target.value))}
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="sessionTimeout">Session Timeout (hours)</Label>
                          <Input
                            id="sessionTimeout"
                            type="number"
                            value={settings.sessionTimeout}
                            onChange={(e) => handleSettingChange("sessionTimeout", parseInt(e.target.value))}
                          />
                        </div>
                      </div>
                    </div>
                  )}

                  {/* System Configuration */}
                  {activeTab === "system" && (
                    <div className="space-y-6">
                      <div className="flex items-center justify-between p-4 border rounded-lg">
                        <div className="space-y-0.5">
                          <Label htmlFor="cacheEnabled">Cache Enabled</Label>
                          <p className="text-sm text-[#6b7280]">Enable system caching for better performance</p>
                        </div>
                        <Switch
                          id="cacheEnabled"
                          checked={settings.cacheEnabled}
                          onCheckedChange={(v) => handleSettingChange("cacheEnabled", v)}
                        />
                      </div>

                      <div className="flex items-center justify-between p-4 border rounded-lg">
                        <div className="space-y-0.5">
                          <Label htmlFor="compressionEnabled">Compression Enabled</Label>
                          <p className="text-sm text-[#6b7280]">Enable GZIP compression for faster loading</p>
                        </div>
                        <Switch
                          id="compressionEnabled"
                          checked={settings.compressionEnabled}
                          onCheckedChange={(v) => handleSettingChange("compressionEnabled", v)}
                        />
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                          <Label htmlFor="backupFrequency">Backup Frequency</Label>
                          <Select value={settings.backupFrequency} onValueChange={(v) => handleSettingChange("backupFrequency", v)}>
                            <SelectTrigger>
                              <SelectValue placeholder="Select frequency" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="hourly">Hourly</SelectItem>
                              <SelectItem value="daily">Daily</SelectItem>
                              <SelectItem value="weekly">Weekly</SelectItem>
                              <SelectItem value="monthly">Monthly</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="logRetention">Log Retention (days)</Label>
                          <Input
                            id="logRetention"
                            type="number"
                            value={settings.logRetention}
                            onChange={(e) => handleSettingChange("logRetention", parseInt(e.target.value))}
                          />
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Security Settings */}
                  {activeTab === "security" && (
                    <div className="space-y-6">
                      <div className="flex items-center justify-between p-4 border rounded-lg">
                        <div className="space-y-0.5">
                          <Label htmlFor="twoFactorAuth">Two-Factor Authentication</Label>
                          <p className="text-sm text-[#6b7280]">Require 2FA for all user accounts</p>
                        </div>
                        <Switch
                          id="twoFactorAuth"
                          checked={settings.twoFactorAuth}
                          onCheckedChange={(v) => handleSettingChange("twoFactorAuth", v)}
                        />
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                          <Label htmlFor="passwordMinLength">Minimum Password Length</Label>
                          <Input
                            id="passwordMinLength"
                            type="number"
                            value={settings.passwordMinLength}
                            onChange={(e) => handleSettingChange("passwordMinLength", parseInt(e.target.value))}
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="loginAttempts">Max Login Attempts</Label>
                          <Input
                            id="loginAttempts"
                            type="number"
                            value={settings.loginAttempts}
                            onChange={(e) => handleSettingChange("loginAttempts", parseInt(e.target.value))}
                          />
                        </div>
                      </div>

                      <div className="flex items-center justify-between p-4 border rounded-lg">
                        <div className="space-y-0.5">
                          <Label htmlFor="passwordRequireSpecial">Require Special Characters</Label>
                          <p className="text-sm text-[#6b7280]">Passwords must contain special characters</p>
                        </div>
                        <Switch
                          id="passwordRequireSpecial"
                          checked={settings.passwordRequireSpecial}
                          onCheckedChange={(v) => handleSettingChange("passwordRequireSpecial", v)}
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="sessionLifetime">Session Lifetime (hours)</Label>
                        <Input
                          id="sessionLifetime"
                          type="number"
                          value={settings.sessionLifetime}
                          onChange={(e) => handleSettingChange("sessionLifetime", parseInt(e.target.value))}
                        />
                      </div>
                    </div>
                  )}

                  {/* Backup & Restore */}
                  {activeTab === "backup" && (
                    <div className="space-y-6">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <Card>
                          <CardHeader>
                            <CardTitle className="flex items-center gap-2">
                              <Download className="w-5 h-5" />
                              Backup Data
                            </CardTitle>
                            <CardDescription>Create a backup of the system data</CardDescription>
                          </CardHeader>
                          <CardContent>
                            <Button className="w-full" onClick={exportSettings}>
                              <Download className="w-4 h-4 mr-2" />
                              Download Backup
                            </Button>
                            <p className="text-sm text-[#6b7280] mt-2">Last backup: {systemStats.lastBackup}</p>
                          </CardContent>
                        </Card>

                        <Card>
                          <CardHeader>
                            <CardTitle className="flex items-center gap-2">
                              <Upload className="w-5 h-5" />
                              Restore Data
                            </CardTitle>
                            <CardDescription>Restore from a backup file</CardDescription>
                          </CardHeader>
                          <CardContent>
                            <Button variant="outline" className="w-full">
                              <Upload className="w-4 h-4 mr-2" />
                              Upload Backup
                            </Button>
                          </CardContent>
                        </Card>
                      </div>

                      <Card>
                        <CardHeader>
                          <CardTitle className="flex items-center gap-2">
                            <Trash2 className="w-5 h-5" />
                            Data Cleanup
                          </CardTitle>
                          <CardDescription>Manage and clean system data</CardDescription>
                        </CardHeader>
                        <CardContent>
                          <div className="space-y-4">
                            <Button variant="outline" className="w-full">
                              <Trash2 className="w-4 h-4 mr-2" />
                              Clear Cache
                            </Button>
                            <Button variant="outline" className="w-full">
                              <Trash2 className="w-4 h-4 mr-2" />
                              Purge Old Logs
                            </Button>
                            <Button variant="outline" className="w-full text-red-600 hover:text-red-700">
                              <Trash2 className="w-4 h-4 mr-2" />
                              Reset All Data
                            </Button>
                          </div>
                        </CardContent>
                      </Card>
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}