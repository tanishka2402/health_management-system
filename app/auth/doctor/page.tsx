"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Stethoscope, ArrowLeft, Shield, Building2 } from "lucide-react"
import { useRouter } from "next/navigation"

export default function DoctorAuthPage() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [hospitalId, setHospitalId] = useState("")
  const [licenseNumber, setLicenseNumber] = useState("")
  const router = useRouter()

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault()
    if (email && password && hospitalId && licenseNumber) {
      router.push("/doctor-portal")
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-green-900 to-emerald-900 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <Button
          variant="ghost"
          onClick={() => router.push("/auth")}
          className="mb-4 text-green-200 hover:text-white hover:bg-white/10"
        >
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Portal Selection
        </Button>

        <Card className="bg-white/10 backdrop-blur-lg border-white/20">
          <CardHeader className="text-center">
            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-r from-green-500 to-emerald-500 shadow-lg">
              <Stethoscope className="h-8 w-8 text-white" />
            </div>
            <CardTitle className="text-2xl text-white">Doctor Portal Access</CardTitle>
            <CardDescription className="text-green-100">
              Secure SSO authentication for medical professionals
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="text-center mb-6">
              <Badge variant="outline" className="bg-green-500/20 border-green-400 text-green-100">
                Medical Professional SSO
              </Badge>
            </div>

            <form onSubmit={handleLogin} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="email" className="text-white">
                  Professional Email
                </Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="doctor@hospital.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="bg-white/10 border-white/20 text-white placeholder:text-green-200"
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
                  className="bg-white/10 border-white/20 text-white placeholder:text-green-200"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="hospital" className="text-white">
                  Hospital Affiliation
                </Label>
                <Select value={hospitalId} onValueChange={setHospitalId}>
                  <SelectTrigger className="bg-white/10 border-white/20 text-white">
                    <SelectValue placeholder="Select your hospital" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="h001">City General Hospital</SelectItem>
                    <SelectItem value="h002">Metro Medical Center</SelectItem>
                    <SelectItem value="h003">Regional Health Institute</SelectItem>
                    <SelectItem value="h004">University Hospital</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="license" className="text-white">
                  Medical License Number
                </Label>
                <Input
                  id="license"
                  type="text"
                  placeholder="Enter license number"
                  value={licenseNumber}
                  onChange={(e) => setLicenseNumber(e.target.value)}
                  className="bg-white/10 border-white/20 text-white placeholder:text-green-200"
                />
              </div>

              <Button
                type="submit"
                className="w-full bg-gradient-to-r from-green-500 to-emerald-500 hover:opacity-90 text-white"
              >
                Access Doctor Portal
              </Button>
            </form>

            <div className="mt-6 space-y-3">
              <div className="flex items-center justify-center gap-2 text-sm text-green-200">
                <Shield className="h-4 w-4" />
                <span>Blockchain-Verified Credentials</span>
              </div>
              <div className="flex items-center justify-center gap-2 text-sm text-green-200">
                <Building2 className="h-4 w-4" />
                <span>Multi-Hospital Access</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
