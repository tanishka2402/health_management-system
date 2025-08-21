"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Shield, Fingerprint, Eye, Smartphone, CreditCard, User, ArrowLeft, CheckCircle } from "lucide-react"
import { useRouter } from "next/navigation"

export default function PatientAuthPage() {
  const [authMethod, setAuthMethod] = useState("biometric")
  const [aadhaarNumber, setAadhaarNumber] = useState("")
  const [mobileNumber, setMobileNumber] = useState("")
  const [otp, setOtp] = useState("")
  const [biometricStep, setBiometricStep] = useState(0)
  const [nftCardId, setNftCardId] = useState("")
  const router = useRouter()

  // Locomotive scroll effect
  useEffect(() => {
    const handleScroll = () => {
      const scrolled = window.pageYOffset
      const parallax = document.querySelectorAll(".parallax")
      const speed = 0.3

      parallax.forEach((element) => {
        const yPos = -(scrolled * speed)
        element.style.transform = `translateY(${yPos}px)`
      })
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const biometricSteps = [
    { id: 0, title: "Fingerprint Scan", icon: Fingerprint, status: "pending" },
    { id: 1, title: "Retina Scan", icon: Eye, status: "pending" },
    { id: 2, title: "Mobile Verification", icon: Smartphone, status: "pending" },
  ]

  const handleBiometricAuth = () => {
    // Simulate biometric authentication
    if (biometricStep < 2) {
      setBiometricStep(biometricStep + 1)
    } else {
      router.push("/patient-portal")
    }
  }

  const handleMobileAuth = () => {
    if (mobileNumber && otp) {
      router.push("/patient-portal")
    }
  }

  const handleNftAuth = () => {
    if (nftCardId) {
      router.push("/patient-portal")
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-indigo-900 flex items-center justify-center p-4 overflow-hidden">
      {/* Parallax Background Elements */}
      <div className="parallax fixed inset-0 opacity-20 pointer-events-none">
        <div className="absolute top-20 left-10 w-32 h-32 bg-blue-400 rounded-full blur-xl animate-pulse"></div>
        <div className="absolute top-40 right-20 w-24 h-24 bg-cyan-400 rounded-full blur-lg animate-pulse delay-1000"></div>
        <div className="absolute bottom-20 left-1/3 w-40 h-40 bg-indigo-400 rounded-full blur-2xl animate-pulse delay-2000"></div>
      </div>

      <div className="w-full max-w-md relative z-10">
        <Button
          variant="ghost"
          onClick={() => router.push("/auth")}
          className="mb-4 text-blue-200 hover:text-white hover:bg-white/10 transition-all duration-300 hover:scale-105"
        >
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Portal Selection
        </Button>

        <Card className="bg-white/10 backdrop-blur-lg border-white/20 transition-all duration-500 hover:bg-white/15 hover:scale-105">
          <CardHeader className="text-center">
            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-r from-blue-500 to-cyan-500 shadow-lg transition-all duration-300 hover:scale-110">
              <User className="h-8 w-8 text-white" />
            </div>
            <CardTitle className="text-2xl text-white">Patient Portal Access</CardTitle>
            <CardDescription className="text-blue-100">
              Secure authentication with blockchain verification
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Tabs value={authMethod} onValueChange={setAuthMethod} className="w-full">
              <TabsList className="grid w-full grid-cols-3 bg-white/10">
                <TabsTrigger value="biometric" className="text-xs transition-all duration-300 hover:scale-105">
                  Biometric
                </TabsTrigger>
                <TabsTrigger value="mobile" className="text-xs transition-all duration-300 hover:scale-105">
                  Mobile OTP
                </TabsTrigger>
                <TabsTrigger value="nft" className="text-xs transition-all duration-300 hover:scale-105">
                  NFT Card
                </TabsTrigger>
              </TabsList>

              <TabsContent value="biometric" className="space-y-6 mt-6">
                <div className="text-center">
                  <Badge variant="outline" className="mb-4 bg-blue-500/20 border-blue-400 text-blue-100">
                    Multi-Factor Biometric Authentication
                  </Badge>
                </div>

                <div className="space-y-4">
                  {biometricSteps.map((step, index) => (
                    <div
                      key={step.id}
                      className="flex items-center space-x-4 p-3 rounded-lg bg-white/5 border border-white/10 transition-all duration-300 hover:bg-white/10"
                      style={{ animationDelay: `${index * 100}ms` }}
                    >
                      <div
                        className={`flex h-10 w-10 items-center justify-center rounded-full transition-all duration-500 ${
                          index <= biometricStep ? "bg-green-500 scale-110" : "bg-gray-500"
                        }`}
                      >
                        {index < biometricStep ? (
                          <CheckCircle className="h-5 w-5 text-white" />
                        ) : index === biometricStep ? (
                          <step.icon className="h-5 w-5 text-white animate-pulse" />
                        ) : (
                          <step.icon className="h-5 w-5 text-white" />
                        )}
                      </div>
                      <div className="flex-1">
                        <p className="text-white font-medium">{step.title}</p>
                        <p className="text-sm text-blue-200">
                          {index < biometricStep ? "Completed" : index === biometricStep ? "In Progress" : "Pending"}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                <Progress value={(biometricStep / 2) * 100} className="h-2" />

                <Button
                  onClick={handleBiometricAuth}
                  className="w-full bg-gradient-to-r from-blue-500 to-cyan-500 hover:opacity-90 text-white transition-all duration-300 hover:scale-105"
                  disabled={biometricStep >= 3}
                >
                  {biometricStep < 2 ? `Complete ${biometricSteps[biometricStep].title}` : "Access Portal"}
                </Button>
              </TabsContent>

              <TabsContent value="mobile" className="space-y-4 mt-6">
                <div className="text-center">
                  <Badge variant="outline" className="mb-4 bg-green-500/20 border-green-400 text-green-100">
                    Mobile + Aadhaar Verification
                  </Badge>
                </div>

                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="aadhaar" className="text-white">
                      Aadhaar Number
                    </Label>
                    <Input
                      id="aadhaar"
                      type="text"
                      placeholder="Enter 12-digit Aadhaar number"
                      value={aadhaarNumber}
                      onChange={(e) => setAadhaarNumber(e.target.value)}
                      maxLength={12}
                      className="bg-white/10 border-white/20 text-white placeholder:text-blue-200 transition-all duration-300 focus:scale-105"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="mobile" className="text-white">
                      Mobile Number
                    </Label>
                    <Input
                      id="mobile"
                      type="tel"
                      placeholder="Enter registered mobile number"
                      value={mobileNumber}
                      onChange={(e) => setMobileNumber(e.target.value)}
                      className="bg-white/10 border-white/20 text-white placeholder:text-blue-200 transition-all duration-300 focus:scale-105"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="otp" className="text-white">
                      OTP
                    </Label>
                    <Input
                      id="otp"
                      type="text"
                      placeholder="Enter 6-digit OTP"
                      value={otp}
                      onChange={(e) => setOtp(e.target.value)}
                      maxLength={6}
                      className="bg-white/10 border-white/20 text-white placeholder:text-blue-200 transition-all duration-300 focus:scale-105"
                    />
                  </div>
                </div>

                <Button
                  onClick={handleMobileAuth}
                  className="w-full bg-gradient-to-r from-green-500 to-emerald-500 hover:opacity-90 text-white transition-all duration-300 hover:scale-105"
                >
                  Verify & Login
                </Button>
              </TabsContent>

              <TabsContent value="nft" className="space-y-4 mt-6">
                <div className="text-center">
                  <Badge variant="outline" className="mb-4 bg-purple-500/20 border-purple-400 text-purple-100">
                    Universal NFT Card Access
                  </Badge>
                </div>

                <div className="space-y-4">
                  <div className="text-center p-6 border-2 border-dashed border-white/20 rounded-lg transition-all duration-300 hover:border-white/40">
                    <CreditCard className="h-12 w-12 text-purple-400 mx-auto mb-3 transition-all duration-300 hover:scale-110" />
                    <p className="text-white font-medium mb-2">Scan or Enter NFT Card</p>
                    <p className="text-sm text-blue-200">Use your MediDex NFT card for instant access</p>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="nftCard" className="text-white">
                      NFT Card ID
                    </Label>
                    <Input
                      id="nftCard"
                      type="text"
                      placeholder="Enter NFT card identifier"
                      value={nftCardId}
                      onChange={(e) => setNftCardId(e.target.value)}
                      className="bg-white/10 border-white/20 text-white placeholder:text-blue-200 transition-all duration-300 focus:scale-105"
                    />
                  </div>
                </div>

                <Button
                  onClick={handleNftAuth}
                  className="w-full bg-gradient-to-r from-purple-500 to-violet-500 hover:opacity-90 text-white transition-all duration-300 hover:scale-105"
                >
                  Access with NFT Card
                </Button>
              </TabsContent>
            </Tabs>

            <div className="mt-6 text-center">
              <div className="flex items-center justify-center gap-2 text-sm text-blue-200">
                <Shield className="h-4 w-4" />
                <span>Secured by Blockchain Technology</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
