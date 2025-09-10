"use client"

import type React from "react"
import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Checkbox } from "@/components/ui/checkbox"
import { Eye, EyeOff, TrendingUp, Check } from "lucide-react"

export default function LoginPage() {
  const [showPassword, setShowPassword] = useState(false)
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [rememberMe, setRememberMe] = useState(false)
  const router = useRouter()

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    // Check for user credentials
    if (email.toLowerCase() === "user" && password === "0000") {
      router.push("/researcher-dashboard")
    }
    // Check for admin credentials
    else if (email.toLowerCase() === "admin" && password === "0000") {
      router.push("/admin-dashboard")
    }
    // Handle invalid credentials
    else {
      alert("Invalid email or password. Please try again.")
      console.log("Failed login attempt:", { email })
    }
  }

  return (
    <div className="min-h-screen bg-[#f9fafb] flex">
      {/* Left Side - Login Form */}
      <div className="flex-1 flex items-center justify-center p-8">
        <div className="w-full max-w-md space-y-8">
          {/* Logo and Header */}
          <div className="text-center">
            <div className="flex items-center justify-center mb-8">
              <div className="bg-[#2563eb] text-white px-3 py-1 rounded-md font-semibold text-sm">ETKAN AI</div>
            </div>
            <h1 className="text-2xl font-semibold text-[#1f2937] mb-2">Welcome back</h1>
            <p className="text-[#6b7280] text-sm">Sign in to continue to your researcher dashboard</p>
          </div>

          {/* Login Form */}
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-[#374151] mb-2">
                Email
              </label>
              <Input
                id="email"
                type="text" // Changed to text to easily allow "user" or "admin"
                placeholder="Enter 'user' or 'admin'"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full"
                required
              />
            </div>

            <div>
              <label htmlFor="password" className="block text-sm font-medium text-[#374151] mb-2">
                Password
              </label>
              <div className="relative">
                <Input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pr-10"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-[#6b7280] hover:text-[#374151]"
                >
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
              <div className="text-right mt-2">
                <a href="#" className="text-sm text-[#2563eb] hover:underline">
                  Forgot password?
                </a>
              </div>
            </div>

            <div className="flex items-center">
              <Checkbox
                id="remember"
                checked={rememberMe}
                onCheckedChange={(checked) => setRememberMe(checked as boolean)}
              />
              <label htmlFor="remember" className="ml-2 text-sm text-[#374151]">
                Remember me for 30 days
              </label>
            </div>

            <Button type="submit" className="w-full bg-[#2563eb] hover:bg-[#1d4ed8] text-white">
              Sign in
            </Button>

            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-[#e5e7eb]" />
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-2 bg-[#f9fafb] text-[#6b7280]">OR</span>
              </div>
            </div>

            <Button
              type="button"
              variant="outline"
              className="w-full border-[#d1d5db] text-[#374151] hover:bg-[#f3f4f6] bg-transparent"
            >
              <svg className="w-4 h-4 mr-2" viewBox="0 0 24 24">
                <path
                  fill="currentColor"
                  d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                />
                <path
                  fill="currentColor"
                  d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                />
                <path
                  fill="currentColor"
                  d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                />
                <path
                  fill="currentColor"
                  d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                />
              </svg>
              Sign in with Google
            </Button>
          </form>

          <div className="text-center">
            <p className="text-sm text-[#6b7280]">
              Don't have an account?{" "}
              <a href="#" className="text-[#2563eb] hover:underline">
                Contact administrator
              </a>
            </p>
          </div>
        </div>
      </div>

      {/* Right Side - Feature Highlights */}
      <div className="hidden lg:flex flex-1 bg-white p-12 flex-col justify-center">
        <div className="max-w-lg">
          {/* Icon */}
          <div className="mb-8">
            <div className="w-12 h-12 bg-[#e5e7eb] rounded-lg flex items-center justify-center">
              <TrendingUp className="w-6 h-6 text-[#6b7280]" />
            </div>
          </div>

          {/* Main Content */}
          <h2 className="text-2xl font-semibold text-[#1f2937] mb-4">Streamline your research workflow</h2>
          <p className="text-[#6b7280] mb-8 leading-relaxed">
            ETKAN AI helps you manage both AI-generated and custom research tasks in one place, with performance
            tracking and gamification to keep you motivated.
          </p>

          {/* Feature List */}
          <div className="space-y-4 mb-12">
            <div className="flex items-center">
              <div className="w-5 h-5 bg-[#22c55e] rounded-full flex items-center justify-center mr-3">
                <Check className="w-3 h-3 text-white" />
              </div>
              <span className="text-[#374151]">Track your performance with XP points and ranks</span>
            </div>
            <div className="flex items-center">
              <div className="w-5 h-5 bg-[#22c55e] rounded-full flex items-center justify-center mr-3">
                <Check className="w-3 h-3 text-white" />
              </div>
              <span className="text-[#374151]">Manage AI-generated papers and custom client tasks</span>
            </div>
            <div className="flex items-center">
              <div className="w-5 h-5 bg-[#22c55e] rounded-full flex items-center justify-center mr-3">
                <Check className="w-3 h-3 text-white" />
              </div>
              <span className="text-[#374151]">Monitor SLA compliance and improve productivity</span>
            </div>
          </div>

          {/* Testimonial */}
          <div className="flex items-start space-x-3">
            <div className="w-10 h-10 bg-[#e5e7eb] rounded-full flex items-center justify-center">
              <div className="w-6 h-6 bg-[#6b7280] rounded-full"></div>
            </div>
            <div>
              <p className="text-[#374151] italic mb-2">
                "ETKAN AI has transformed how our team handles research reviews. The gamification aspect makes it
                engaging and productive."
              </p>
              <p className="text-sm text-[#6b7280]">Sarah Johnson, Lead Researcher</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}