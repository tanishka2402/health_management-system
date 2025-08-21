"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Download,
  Calendar,
  Activity,
  Heart,
  TestTube,
  Pill,
  User,
  Weight,
  Stethoscope,
  CreditCard,
  Shield,
  Droplets,
  Thermometer,
  Zap,
  Edit,
  Save,
} from "lucide-react"

export default function PatientPortalPage() {
  const [timelineOpen, setTimelineOpen] = useState(false)
  const [nftDialogOpen, setNftDialogOpen] = useState(false)
  const [editingPersonalInfo, setEditingPersonalInfo] = useState(false)
  const [searchHospital, setSearchHospital] = useState("")
  const [aiChatOpen, setAiChatOpen] = useState(false)

  // Locomotive scroll effect
  useEffect(() => {
    const handleScroll = () => {
      const scrolled = window.pageYOffset
      const parallax = document.querySelectorAll(".parallax")
      const speed = 0.2

      parallax.forEach((element) => {
        const yPos = -(scrolled * speed)
        element.style.transform = `translateY(${yPos}px)`
      })
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const [personalInfo, setPersonalInfo] = useState({
    name: "Rajesh Kumar",
    age: 45,
    bloodGroup: "B+",
    phone: "+91 98765 43210",
    email: "rajesh.kumar@email.com",
    address: "123 MG Road, Bangalore, Karnataka 560001",
    emergencyContact: "Priya Kumar - +91 98765 43211",
    localGuardian: "Dr. Amit Sharma - +91 98765 43212",
    familyMembers: [
      { name: "Priya Kumar", relation: "Wife", contact: "+91 98765 43211" },
      { name: "Arjun Kumar", relation: "Son", contact: "+91 98765 43213" },
      { name: "Kavya Kumar", relation: "Daughter", contact: "+91 98765 43214" },
    ],
  })

  const patientData = {
    id: "P001",
    lastVisit: "2024-01-15",
    bmi: 24.5,
    weight: "75 kg",
    height: "175 cm",
    knownAllergies: ["Penicillin", "Shellfish"],
    chronicConditions: ["Type 2 Diabetes", "Hypertension"],
  }

  const vitals = [
    { name: "Blood Pressure", value: "120/80", status: "normal", icon: Heart, trend: "+2%" },
    { name: "Heart Rate", value: "72 bpm", status: "normal", icon: Activity, trend: "-1%" },
    { name: "Blood Sugar", value: "110 mg/dL", status: "normal", icon: TestTube, trend: "-5%" },
    { name: "Cholesterol", value: "180 mg/dL", status: "normal", icon: Droplets, trend: "-8%" },
    { name: "Body Temperature", value: "98.6°F", status: "normal", icon: Thermometer, trend: "0%" },
    { name: "Oxygen Saturation", value: "98%", status: "normal", icon: Zap, trend: "+1%" },
  ]

  const medications = [
    {
      name: "Metformin",
      dosage: "500mg",
      frequency: "Twice daily",
      compliance: 85,
      doctor: "Dr. Sarah Wilson",
      reason: "Type 2 Diabetes management",
      nextDose: "8:00 PM",
      remaining: "15 days",
    },
    {
      name: "Lisinopril",
      dosage: "10mg",
      frequency: "Once daily",
      compliance: 92,
      doctor: "Dr. Sarah Wilson",
      reason: "Blood pressure control",
      nextDose: "9:00 AM",
      remaining: "22 days",
    },
    {
      name: "Aspirin",
      dosage: "81mg",
      frequency: "Once daily",
      compliance: 78,
      doctor: "Dr. Michael Chen",
      reason: "Cardiovascular protection",
      nextDose: "9:00 AM",
      remaining: "8 days",
    },
  ]

  const hospitals = [
    {
      id: "h001",
      name: "City General Hospital",
      distance: "2.5 km",
      rating: 4.8,
      specialties: ["Cardiology", "Diabetes"],
    },
    {
      id: "h002",
      name: "Metro Medical Center",
      distance: "3.2 km",
      rating: 4.6,
      specialties: ["Internal Medicine", "Endocrinology"],
    },
    {
      id: "h003",
      name: "Regional Health Institute",
      distance: "5.1 km",
      rating: 4.9,
      specialties: ["Cardiology", "Neurology"],
    },
  ]

  const timelineData = [
    {
      id: 1,
      date: "2024-01-15",
      type: "medication",
      title: "Medication Updated",
      description: "Metformin dosage increased to 500mg twice daily",
      doctor: "Dr. Sarah Wilson",
      hospital: "City General Hospital",
      icon: Pill,
      color: "bg-blue-100 text-blue-600",
    },
    {
      id: 2,
      date: "2024-01-15",
      type: "weight",
      title: "Weight Recorded",
      description: "Current weight: 75 kg (decreased by 2 kg)",
      doctor: "Dr. Sarah Wilson",
      hospital: "City General Hospital",
      icon: Weight,
      color: "bg-green-100 text-green-600",
    },
    {
      id: 3,
      date: "2024-01-10",
      type: "condition",
      title: "Health Condition Update",
      description: "Diabetes management showing improvement. HbA1c levels stable.",
      doctor: "Dr. Sarah Wilson",
      hospital: "City General Hospital",
      icon: Heart,
      color: "bg-purple-100 text-purple-600",
    },
    {
      id: 4,
      date: "2024-01-08",
      type: "case",
      title: "New Case Opened",
      description: "Routine cardiac evaluation - ECG and stress test ordered",
      doctor: "Dr. Michael Chen",
      hospital: "Heart Care Center",
      icon: Stethoscope,
      color: "bg-orange-100 text-orange-600",
    },
  ]

  const handleSavePersonalInfo = () => {
    setEditingPersonalInfo(false)
    // Save logic here
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 overflow-hidden">
      {/* Parallax Background Elements */}
      <div className="parallax fixed inset-0 opacity-10 pointer-events-none">
        <div className="absolute top-20 left-10 w-32 h-32 bg-blue-300 rounded-full blur-xl animate-pulse"></div>
        <div className="absolute top-40 right-20 w-24 h-24 bg-purple-300 rounded-full blur-lg animate-pulse delay-1000"></div>
        <div className="absolute bottom-20 left-1/3 w-40 h-40 bg-cyan-300 rounded-full blur-2xl animate-pulse delay-2000"></div>
      </div>

      {/* Header */}
      <header className="bg-white/80 backdrop-blur-sm border-b border-blue-100 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center gap-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-r from-blue-500 to-purple-500 transition-all duration-300 hover:scale-110">
                <Shield className="h-5 w-5 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-800">MediDex Patient Portal</h1>
                <p className="text-sm text-gray-600">Welcome back, {personalInfo.name}</p>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <Badge variant="outline" className="bg-blue-50 border-blue-200">
                ID: {patientData.id}
              </Badge>
              <Button
                variant="outline"
                size="sm"
                onClick={() => setNftDialogOpen(true)}
                className="border-purple-200 hover:bg-purple-50 transition-all duration-300 hover:scale-105"
              >
                <CreditCard className="mr-2 h-4 w-4" />
                NFT Card
              </Button>
              <Button
                variant="outline"
                size="sm"
                className="border-blue-200 hover:bg-blue-50 transition-all duration-300 hover:scale-105"
              >
                <Calendar className="mr-2 h-4 w-4" />
                Book Appointment
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <Tabs defaultValue="overview" className="space-y-6">
          <TabsList className="grid w-full grid-cols-6 bg-white/70 backdrop-blur-sm">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="personal">Personal Info</TabsTrigger>
            <TabsTrigger value="timeline">Timeline</TabsTrigger>
            <TabsTrigger value="medications">Medications</TabsTrigger>
            <TabsTrigger value="hospitals">Find Hospitals</TabsTrigger>
            <TabsTrigger value="ai-assistant">AI Assistant</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {/* Patient Summary */}
              <Card className="bg-white/70 backdrop-blur-sm border-blue-100 transition-all duration-300 hover:shadow-lg hover:scale-105">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-gray-800">
                    <User className="h-5 w-5 text-blue-500" />
                    Patient Summary
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex items-center gap-3">
                    <Avatar className="h-12 w-12">
                      <AvatarImage src="/placeholder.svg?height=48&width=48" />
                      <AvatarFallback>RK</AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="font-semibold text-gray-800">{personalInfo.name}</p>
                      <p className="text-sm text-gray-600">
                        {personalInfo.age} years • {personalInfo.bloodGroup}
                      </p>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-3 text-sm">
                    <div>
                      <span className="text-gray-600">BMI:</span>
                      <span className="font-medium text-gray-800 ml-2">{patientData.bmi}</span>
                    </div>
                    <div>
                      <span className="text-gray-600">Weight:</span>
                      <span className="font-medium text-gray-800 ml-2">{patientData.weight}</span>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <p className="text-sm font-medium text-gray-700">Known Allergies:</p>
                    <div className="flex flex-wrap gap-1">
                      {patientData.knownAllergies.map((allergy) => (
                        <Badge key={allergy} variant="destructive" className="text-xs">
                          {allergy}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Current Vitals */}
              <Card className="md:col-span-2 bg-white/70 backdrop-blur-sm border-blue-100 transition-all duration-300 hover:shadow-lg">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-gray-800">
                    <Activity className="h-5 w-5 text-green-500" />
                    Current Vitals & Health Metrics
                  </CardTitle>
                  <CardDescription className="text-gray-600">Latest recorded measurements with trends</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                    {vitals.map((vital, index) => (
                      <div
                        key={vital.name}
                        className="flex items-center justify-between p-3 border border-blue-100 rounded-lg bg-white/50 transition-all duration-300 hover:bg-white/70 hover:scale-105"
                        style={{ animationDelay: `${index * 100}ms` }}
                      >
                        <div className="flex items-center space-x-3">
                          <vital.icon className="h-5 w-5 text-blue-500" />
                          <div>
                            <p className="font-medium text-gray-800 text-sm">{vital.name}</p>
                            <p className="text-sm text-gray-600">{vital.value}</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <Badge
                            variant={vital.status === "normal" ? "default" : "destructive"}
                            className="bg-green-100 text-green-700 border-green-200 text-xs"
                          >
                            {vital.status}
                          </Badge>
                          <p className="text-xs text-gray-500 mt-1">{vital.trend}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Quick Actions */}
              <Card className="md:col-span-3 bg-white/70 backdrop-blur-sm border-blue-100 transition-all duration-300 hover:shadow-lg">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-gray-800">
                    <Zap className="h-5 w-5 text-yellow-500" />
                    Quick Actions & Alerts
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid gap-4 md:grid-cols-3">
                    <div className="p-4 border border-blue-200 rounded-lg bg-blue-50/50 transition-all duration-300 hover:bg-blue-50/70 hover:scale-105">
                      <div className="flex items-center space-x-2 mb-2">
                        <Calendar className="h-5 w-5 text-blue-600" />
                        <p className="font-medium text-gray-800">Upcoming Appointment</p>
                      </div>
                      <p className="text-sm text-gray-600">Follow-up with Dr. Sarah Wilson</p>
                      <p className="text-xs text-blue-600 font-medium">January 22, 2024 at 10:00 AM</p>
                    </div>
                    <div className="p-4 border border-orange-200 rounded-lg bg-orange-50/50 transition-all duration-300 hover:bg-orange-50/70 hover:scale-105">
                      <div className="flex items-center space-x-2 mb-2">
                        <Pill className="h-5 w-5 text-orange-600" />
                        <p className="font-medium text-gray-800">Medication Reminder</p>
                      </div>
                      <p className="text-sm text-gray-600">Metformin due in 2 hours</p>
                      <p className="text-xs text-orange-600 font-medium">500mg at 8:00 PM</p>
                    </div>
                    <div className="p-4 border border-green-200 rounded-lg bg-green-50/50 transition-all duration-300 hover:bg-green-50/70 hover:scale-105">
                      <div className="flex items-center space-x-2 mb-2">
                        <TestTube className="h-5 w-5 text-green-600" />
                        <p className="font-medium text-gray-800">Lab Results Ready</p>
                      </div>
                      <p className="text-sm text-gray-600">Blood work completed</p>
                      <Button
                        variant="outline"
                        size="sm"
                        className="mt-2 text-xs transition-all duration-300 hover:scale-105"
                      >
                        <Download className="mr-1 h-3 w-3" />
                        Download
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="personal" className="space-y-6">
            <Card className="bg-white/70 backdrop-blur-sm border-blue-100 transition-all duration-300 hover:shadow-lg">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="flex items-center gap-2 text-gray-800">
                      <User className="h-5 w-5 text-blue-500" />
                      Personal Information
                    </CardTitle>
                    <CardDescription className="text-gray-600">
                      Manage your personal details and emergency contacts
                    </CardDescription>
                  </div>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => (editingPersonalInfo ? handleSavePersonalInfo() : setEditingPersonalInfo(true))}
                    className="border-blue-200 hover:bg-blue-50 transition-all duration-300 hover:scale-105"
                  >
                    {editingPersonalInfo ? (
                      <>
                        <Save className="mr-2 h-4 w-4" />
                        Save Changes
                      </>
                    ) : (
                      <>
                        <Edit className="mr-2 h-4 w-4" />
                        Edit Info
                      </>
                    )}
                  </Button>
                </div>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid gap-6 md:grid-cols-2">
                  <div className="space-y-4">
                    <h3 className="font-semibold text-gray-800">Basic Information</h3>
                    <div className="space-y-3">
                      <div>
                        <Label className="text-sm text-gray-600">Full Name</Label>
                        {editingPersonalInfo ? (
                          <Input
                            value={personalInfo.name}
                            onChange={(e) => setPersonalInfo({ ...personalInfo, name: e.target.value })}
                            className="mt-1 transition-all duration-300 focus:scale-105"
                          />
                        ) : (
                          <p className="font-medium text-gray-800">{personalInfo.name}</p>
                        )}
                      </div>
                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <Label className="text-sm text-gray-600">Age</Label>
                          {editingPersonalInfo ? (
                            <Input
                              type="number"
                              value={personalInfo.age}
                              onChange={(e) =>
                                setPersonalInfo({ ...personalInfo, age: Number.parseInt(e.target.value) })
                              }
                              className="mt-1 transition-all duration-300 focus:scale-105"
                            />
                          ) : (
                            <p className="font-medium text-gray-800">{personalInfo.age} years</p>
                          )}
                        </div>
                        <div>
                          <Label className="text-sm text-gray-600">Blood Group</Label>
                          <p className="font-medium text-gray-800">{personalInfo.bloodGroup}</p>
                        </div>
                      </div>
                      <div>
                        <Label className="text-sm text-gray-600">Phone Number</Label>
                        {editingPersonalInfo ? (
                          <Input
                            value={personalInfo.phone}
                            onChange={(e) => setPersonalInfo({ ...personalInfo, phone: e.target.value })}
                            className="mt-1 transition-all duration-300 focus:scale-105"
                          />
                        ) : (
                          <p className="font-medium text-gray-800">{personalInfo.phone}</p>
                        )}
                      </div>
                      <div>
                        <Label className="text-sm text-gray-600">Email</Label>
                        {editingPersonalInfo ? (
                          <Input
                            type="email"
                            value={personalInfo.email}
                            onChange={(e) => setPersonalInfo({ ...personalInfo, email: e.target.value })}
                            className="mt-1 transition-all duration-300 focus:scale-105"
                          />
                        ) : (
                          <p className="font-medium text-gray-800">{personalInfo.email}</p>
                        )}
                      </div>
                      <div>
                        <Label className="text-sm text-gray-600">Address</Label>
                        {editingPersonalInfo ? (
                          <Input
                            value={personalInfo.address}
                            onChange={(e) => setPersonalInfo({ ...personalInfo, address: e.target.value })}
                            className="mt-1 transition-all duration-300 focus:scale-105"
                          />
                        ) : (
                          <p className="font-medium text-gray-800">{personalInfo.address}</p>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <h3 className="font-semibold text-gray-800">Emergency Contacts</h3>
                    <div className="space-y-3">
                      <div>
                        <Label className="text-sm text-gray-600">Emergency Contact</Label>
                        <p className="font-medium text-gray-800">{personalInfo.emergencyContact}</p>
                      </div>
                      <div>
                        <Label className="text-sm text-gray-600">Local Guardian</Label>
                        <p className="font-medium text-gray-800">{personalInfo.localGuardian}</p>
                      </div>
                    </div>

                    <div className="space-y-3">
                      <h4 className="font-semibold text-gray-800">Family Members</h4>
                      {personalInfo.familyMembers.map((member, index) => (
                        <div
                          key={index}
                          className="p-3 border border-blue-100 rounded-lg bg-blue-50/30 transition-all duration-300 hover:bg-blue-50/50"
                        >
                          <p className="font-medium text-gray-800">{member.name}</p>
                          <p className="text-sm text-gray-600">
                            {member.relation} • {member.contact}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="border-t pt-4">
                  <h3 className="font-semibold text-gray-800 mb-3">Health Information</h3>
                  <div className="grid gap-4 md:grid-cols-2">
                    <div>
                      <Label className="text-sm text-gray-600">Chronic Conditions</Label>
                      <div className="flex flex-wrap gap-2 mt-1">
                        {patientData.chronicConditions.map((condition) => (
                          <Badge key={condition} variant="secondary" className="bg-yellow-100 text-yellow-800">
                            {condition}
                          </Badge>
                        ))}
                      </div>
                    </div>
                    <div>
                      <Label className="text-sm text-gray-600">Known Allergies</Label>
                      <div className="flex flex-wrap gap-2 mt-1">
                        {patientData.knownAllergies.map((allergy) => (
                          <Badge key={allergy} variant="destructive" className="text-xs">
                            {allergy}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Add the remaining TabsContent sections */}
          <TabsContent value="timeline" className="space-y-6">
            <Card className="bg-white/70 backdrop-blur-sm border-blue-100 transition-all duration-300 hover:shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-gray-800">
                  <Activity className="h-5 w-5 text-purple-500" />
                  Complete Medical Timeline
                </CardTitle>
                <CardDescription className="text-gray-600">
                  Your complete medical history with all treatments, medications, and health updates
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {timelineData.map((item, index) => (
                    <div key={item.id} className="relative" style={{ animationDelay: `${index * 100}ms` }}>
                      {index !== timelineData.length - 1 && (
                        <div className="absolute left-6 top-12 w-0.5 h-16 bg-gradient-to-b from-blue-200 to-purple-200"></div>
                      )}

                      <div className="flex items-start space-x-4">
                        <div
                          className={`flex h-12 w-12 items-center justify-center rounded-full ${item.color} border-2 border-white shadow-sm transition-all duration-300 hover:scale-110`}
                        >
                          <item.icon className="h-5 w-5" />
                        </div>

                        <div className="flex-1 min-w-0">
                          <div className="bg-white/80 backdrop-blur-sm border border-blue-100 rounded-lg p-4 shadow-sm transition-all duration-300 hover:shadow-md">
                            <div className="flex items-center justify-between mb-2">
                              <h3 className="text-sm font-semibold text-gray-800">{item.title}</h3>
                              <Badge variant="outline" className="text-xs bg-blue-50 border-blue-200">
                                {item.date}
                              </Badge>
                            </div>

                            <p className="text-sm text-gray-700 mb-3">{item.description}</p>

                            <div className="flex items-center justify-between text-xs text-gray-500">
                              <div className="flex items-center space-x-4">
                                <div className="flex items-center space-x-1">
                                  <User className="h-3 w-3" />
                                  <span>{item.doctor}</span>
                                </div>
                                <div className="flex items-center space-x-1">
                                  <Stethoscope className="h-3 w-3" />
                                  <span>{item.hospital}</span>
                                </div>
                              </div>
                              <Badge variant="outline" className="text-xs bg-gray-50 border-gray-200">
                                {item.type}
                              </Badge>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="medications" className="space-y-6">
            <Card className="bg-white/70 backdrop-blur-sm border-blue-100 transition-all duration-300 hover:shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-gray-800">
                  <Pill className="h-5 w-5 text-pink-500" />
                  Current Medications
                </CardTitle>
                <CardDescription className="text-gray-600">
                  Track your medications, dosages, and compliance
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {medications.map((med, index) => (
                    <div
                      key={med.name}
                      className="p-4 border border-blue-100 rounded-lg bg-white/50 transition-all duration-300 hover:bg-white/70 hover:scale-105"
                      style={{ animationDelay: `${index * 100}ms` }}
                    >
                      <div className="flex items-start justify-between mb-3">
                        <div>
                          <h3 className="font-semibold text-gray-800">{med.name}</h3>
                          <p className="text-sm text-gray-600">
                            {med.dosage} • {med.frequency}
                          </p>
                          <p className="text-xs text-gray-500">Prescribed by {med.doctor}</p>
                        </div>
                        <div className="text-right">
                          <Badge
                            variant={med.compliance >= 80 ? "default" : "destructive"}
                            className={med.compliance >= 80 ? "bg-green-100 text-green-700 border-green-200" : ""}
                          >
                            {med.compliance}% Compliance
                          </Badge>
                          <p className="text-xs text-gray-500 mt-1">{med.remaining} remaining</p>
                        </div>
                      </div>

                      <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span className="text-gray-600">Reason:</span>
                          <span className="text-gray-800">{med.reason}</span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span className="text-gray-600">Next Dose:</span>
                          <span className="text-gray-800 font-medium">{med.nextDose}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="hospitals" className="space-y-6">
            <Card className="bg-white/70 backdrop-blur-sm border-blue-100 transition-all duration-300 hover:shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-gray-800">
                  <Stethoscope className="h-5 w-5 text-blue-500" />
                  Find Hospitals & Book Appointments
                </CardTitle>
                <CardDescription className="text-gray-600">
                  Search for hospitals and book appointments with doctors
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {hospitals.map((hospital, index) => (
                    <div
                      key={hospital.id}
                      className="p-4 border border-blue-100 rounded-lg bg-white/50 transition-all duration-300 hover:bg-white/70 hover:scale-105"
                      style={{ animationDelay: `${index * 100}ms` }}
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex items-start space-x-3">
                          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-100">
                            <Stethoscope className="h-5 w-5 text-blue-600" />
                          </div>
                          <div>
                            <h3 className="font-semibold text-gray-800">{hospital.name}</h3>
                            <div className="flex items-center space-x-4 text-sm text-gray-600 mt-1">
                              <span>{hospital.distance}</span>
                              <span>⭐ {hospital.rating}</span>
                            </div>
                            <div className="flex flex-wrap gap-1 mt-2">
                              {hospital.specialties.map((specialty) => (
                                <Badge key={specialty} variant="outline" className="text-xs">
                                  {specialty}
                                </Badge>
                              ))}
                            </div>
                          </div>
                        </div>
                        <Button
                          size="sm"
                          className="bg-blue-500 hover:bg-blue-600 transition-all duration-300 hover:scale-105"
                        >
                          <Calendar className="mr-2 h-4 w-4" />
                          Book Appointment
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="ai-assistant" className="space-y-6">
            <Card className="bg-white/70 backdrop-blur-sm border-blue-100 transition-all duration-300 hover:shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-gray-800">
                  <Activity className="h-5 w-5 text-purple-500" />
                  AI Health Assistant
                </CardTitle>
                <CardDescription className="text-gray-600">
                  Get instant answers to health questions and personalized recommendations
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="p-4 border border-purple-100 rounded-lg bg-purple-50/50 transition-all duration-300 hover:bg-purple-50/70">
                    <div className="flex items-center space-x-2 mb-3">
                      <Activity className="h-5 w-5 text-purple-600" />
                      <p className="font-medium text-gray-800">AI Health Insights</p>
                    </div>
                    <div className="space-y-2 text-sm">
                      <p className="text-gray-700">• Your diabetes management is showing excellent progress</p>
                      <p className="text-gray-700">• Blood pressure readings are consistently within normal range</p>
                      <p className="text-gray-700">• Consider scheduling your quarterly HbA1c test next week</p>
                    </div>
                  </div>

                  <Button className="w-full bg-purple-500 hover:bg-purple-600 transition-all duration-300 hover:scale-105">
                    <Activity className="mr-2 h-4 w-4" />
                    Chat with AI Assistant
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
