"use client"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Shield, User, Stethoscope, Building2, Fingerprint, Eye, Smartphone, CreditCard } from "lucide-react"
import { useRouter } from "next/navigation"

export default function AuthPage() {
  const router = useRouter()

  const portals = [
    {
      id: "patient",
      title: "Patient Portal",
      description: "Access your medical records and manage appointments",
      icon: User,
      color: "from-blue-500 to-cyan-500",
      features: ["Biometric Login", "Medical Timeline", "NFT Card Access", "Appointment Booking"],
      route: "/auth/patient",
    },
    {
      id: "doctor",
      title: "Doctor Portal",
      description: "Manage patients and provide medical care",
      icon: Stethoscope,
      color: "from-green-500 to-emerald-500",
      features: ["Patient Management", "AI Diagnosis", "Prescription Tools", "Schedule Management"],
      route: "/auth/doctor",
    },
    {
      id: "hospital",
      title: "Hospital Portal",
      description: "Administrative dashboard and staff management",
      icon: Building2,
      color: "from-purple-500 to-violet-500",
      features: ["Bed Management", "Staff Monitoring", "NFT Generation", "Analytics Dashboard"],
      route: "/auth/hospital",
    },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-indigo-900 flex items-center justify-center p-4">
      <div className="w-full max-w-6xl">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-r from-blue-500 to-purple-500 shadow-2xl">
            <Shield className="h-10 w-10 text-white" />
          </div>
          <h1 className="text-4xl font-bold text-white mb-4">MediDex Healthcare</h1>
          <p className="text-xl text-blue-100 mb-2">Blockchain-Secured Universal Healthcare Platform</p>
          <div className="flex items-center justify-center gap-4 text-sm text-blue-200">
            <Badge variant="outline" className="bg-blue-500/20 border-blue-400 text-blue-100">
              🔗 Blockchain Secured
            </Badge>
            <Badge variant="outline" className="bg-purple-500/20 border-purple-400 text-purple-100">
              🎫 NFT Integration
            </Badge>
            <Badge variant="outline" className="bg-green-500/20 border-green-400 text-green-100">
              🤖 AI Powered
            </Badge>
          </div>
        </div>

        {/* Portal Selection */}
        <div className="grid gap-8 md:grid-cols-3">
          {portals.map((portal) => (
            <Card
              key={portal.id}
              className="bg-white/10 backdrop-blur-lg border-white/20 hover:bg-white/15 transition-all duration-300 group cursor-pointer"
            >
              <CardHeader className="text-center">
                <div
                  className={`mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-r ${portal.color} shadow-lg group-hover:scale-110 transition-transform duration-300`}
                >
                  <portal.icon className="h-8 w-8 text-white" />
                </div>
                <CardTitle className="text-2xl text-white">{portal.title}</CardTitle>
                <CardDescription className="text-blue-100">{portal.description}</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  {portal.features.map((feature) => (
                    <div key={feature} className="flex items-center gap-2 text-sm text-blue-100">
                      <div className="h-1.5 w-1.5 rounded-full bg-blue-400"></div>
                      {feature}
                    </div>
                  ))}
                </div>
                <Button
                  onClick={() => router.push(portal.route)}
                  className={`w-full bg-gradient-to-r ${portal.color} hover:opacity-90 text-white border-0 shadow-lg`}
                >
                  Access {portal.title}
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Security Features */}
        <div className="mt-12 text-center">
          <h3 className="text-lg font-semibold text-white mb-6">Advanced Security Features</h3>
          <div className="grid gap-4 md:grid-cols-4">
            {[
              { icon: Fingerprint, label: "Fingerprint Auth" },
              { icon: Eye, label: "Retina Scan" },
              { icon: Smartphone, label: "Mobile OTP" },
              { icon: CreditCard, label: "NFT Card Access" },
            ].map((feature) => (
              <div
                key={feature.label}
                className="flex flex-col items-center gap-2 p-4 bg-white/5 rounded-lg border border-white/10"
              >
                <feature.icon className="h-6 w-6 text-blue-300" />
                <span className="text-sm text-blue-100">{feature.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
