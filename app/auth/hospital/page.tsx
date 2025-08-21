"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Building2, ArrowLeft, Shield, Users } from "lucide-react"
import { useRouter } from "next/navigation"

export default function HospitalAuthPage() {
  const [adminEmail, setAdminEmail] = useState("")
  const [password, setPassword] = useState("")
  const [hospitalCode, setHospitalCode] = useState("")
  const [adminRole, setAdminRole] = useState("")
  const router = useRouter()

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault()
    if (adminEmail && password && hospitalCode && adminRole) {
      router.push("/hospital-portal")
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-violet-900 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <Button
          variant="ghost"
          onClick={() => router.push("/auth")}
          className="mb-4 text-purple-200 hover:text-white hover:bg-white/10"
        >
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Portal Selection
        </Button>

        <Card className="bg-white/10 backdrop-blur-lg border-white/20">
          <CardHeader className="text-center">
            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-r from-purple-500 to-violet-500 shadow-lg">
              <Building2 className="h-8 w-8 text-white" />
            </div>
            <CardTitle className="text-2xl text-white">Hospital Portal Access</CardTitle>
            <CardDescription className="text-purple-100">Administrative access for hospital management</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="text-center mb-6">
              <Badge variant="outline" className="bg-purple-500/20 border-purple-400 text-purple-100">
                Hospital Administration
              </Badge>
            </div>

            <form onSubmit={handleLogin} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="adminEmail" className="text-white">
                  Administrator Email
                </Label>
                <Input
                  id="adminEmail"
                  type="email"
                  placeholder="admin@hospital.com"
                  value={adminEmail}
                  onChange={(e) => setAdminEmail(e.target.value)}
                  className="bg-white/10 border-white/20 text-white placeholder:text-purple-200"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="password" className="text-white">
                  Password
                </Label>
                <Input
                  id="password"
                  type="password"
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="bg-white/10 border-white/20 text-white placeholder:text-purple-200"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="hospitalCode" className="text-white">
                  Hospital Code
                </Label>
                <Input
                  id="hospitalCode"
                  type="text"
                  placeholder="Enter hospital identifier"
                  value={hospitalCode}
                  onChange={(e) => setHospitalCode(e.target.value)}
                  className="bg-white/10 border-white/20 text-white placeholder:text-purple-200"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="role" className="text-white">
                  Administrative Role
                </Label>
                <Select value={adminRole} onValueChange={setAdminRole}>
                  <SelectTrigger className="bg-white/10 border-white/20 text-white">
                    <SelectValue placeholder="Select your role" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="super-admin">Super Administrator</SelectItem>
                    <SelectItem value="medical-admin">Medical Administrator</SelectItem>
                    <SelectItem value="it-admin">IT Administrator</SelectItem>
                    <SelectItem value="finance-admin">Finance Administrator</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <Button
                type="submit"
                className="w-full bg-gradient-to-r from-purple-500 to-violet-500 hover:opacity-90 text-white"
              >
                Access Hospital Portal
              </Button>
            </form>

            <div className="mt-6 space-y-3">
              <div className="flex items-center justify-center gap-2 text-sm text-purple-200">
                <Shield className="h-4 w-4" />
                <span>Enterprise-Grade Security</span>
              </div>
              <div className="flex items-center justify-center gap-2 text-sm text-purple-200">
                <Users className="h-4 w-4" />
                <span>Multi-Role Access Control</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
