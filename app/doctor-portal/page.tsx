"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import {
  Stethoscope,
  Users,
  Calendar,
  AlertTriangle,
  Plus,
  Search,
  FileText,
  Pill,
  Eye,
  Edit,
  Heart,
  Activity,
  TestTube,
  Bot,
  MessageCircle,
  TrendingUp,
  Filter,
} from "lucide-react"

export default function DoctorPortalPage() {
  const [selectedPatient, setSelectedPatient] = useState(null)
  const [prescriptionDialog, setPrescriptionDialog] = useState(false)
  const [searchTerm, setSearchTerm] = useState("")

  // Locomotive scroll effect
  useEffect(() => {
    const handleScroll = () => {
      const scrolled = window.pageYOffset
      const parallax = document.querySelectorAll(".parallax")
      const speed = 0.4

      parallax.forEach((element) => {
        const yPos = -(scrolled * speed)
        element.style.transform = `translateY(${yPos}px)`
      })
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const doctorInfo = {
    name: "Dr. Sarah Wilson",
    specialization: "Endocrinology",
    hospital: "City General Hospital",
    license: "MD-2019-8847",
    experience: "8 years",
  }

  const dashboardStats = [
    { title: "Total Patients", value: "247", change: "+12", icon: Users, color: "text-blue-500" },
    { title: "Today's Appointments", value: "18", change: "+3", icon: Calendar, color: "text-green-500" },
    { title: "Critical Patients", value: "5", change: "-1", icon: AlertTriangle, color: "text-red-500" },
    { title: "Pending Reports", value: "23", change: "+7", icon: FileText, color: "text-orange-500" },
  ]

  const patients = [
    {
      id: "P001",
      name: "Rajesh Kumar",
      age: 45,
      gender: "Male",
      condition: "Type 2 Diabetes",
      status: "stable",
      priority: "medium",
      lastVisit: "2024-01-15",
      nextAppointment: "2024-01-22",
      vitals: { bp: "120/80", hr: "72", glucose: "110" },
      medications: ["Metformin 500mg", "Lisinopril 10mg"],
      alerts: 0,
    },
    {
      id: "P002",
      name: "Priya Sharma",
      age: 32,
      gender: "Female",
      condition: "Hypertension",
      status: "monitoring",
      priority: "high",
      lastVisit: "2024-01-14",
      nextAppointment: "2024-01-20",
      vitals: { bp: "145/95", hr: "85", glucose: "95" },
      medications: ["Amlodipine 5mg", "Hydrochlorothiazide 25mg"],
      alerts: 2,
    },
    {
      id: "P003",
      name: "Amit Patel",
      age: 58,
      gender: "Male",
      condition: "Heart Disease",
      status: "critical",
      priority: "critical",
      lastVisit: "2024-01-13",
      nextAppointment: "2024-01-18",
      vitals: { bp: "160/100", hr: "95", glucose: "140" },
      medications: ["Atorvastatin 40mg", "Metoprolol 50mg", "Aspirin 81mg"],
      alerts: 3,
    },
  ]

  const appointments = [
    { time: "09:00", patient: "Rajesh Kumar", type: "Follow-up", status: "confirmed" },
    { time: "09:30", patient: "Priya Sharma", type: "Check-up", status: "confirmed" },
    { time: "10:00", patient: "Amit Patel", type: "Emergency", status: "urgent" },
    { time: "10:30", patient: "Sunita Devi", type: "Consultation", status: "pending" },
    { time: "11:00", patient: "Vikram Singh", type: "Follow-up", status: "confirmed" },
  ]

  const filteredPatients = patients.filter(
    (patient) =>
      patient.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      patient.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      patient.condition.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  const getPriorityColor = (priority) => {
    switch (priority) {
      case "critical":
        return "bg-red-100 text-red-700 border-red-200"
      case "high":
        return "bg-orange-100 text-orange-700 border-orange-200"
      case "medium":
        return "bg-yellow-100 text-yellow-700 border-yellow-200"
      default:
        return "bg-green-100 text-green-700 border-green-200"
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-emerald-50 overflow-hidden">
      {/* Parallax Background Elements */}
      <div className="parallax fixed inset-0 opacity-10 pointer-events-none">
        <div className="absolute top-20 left-10 w-32 h-32 bg-green-300 rounded-full blur-xl animate-pulse"></div>
        <div className="absolute top-40 right-20 w-24 h-24 bg-emerald-300 rounded-full blur-lg animate-pulse delay-1000"></div>
        <div className="absolute bottom-20 left-1/3 w-40 h-40 bg-teal-300 rounded-full blur-2xl animate-pulse delay-2000"></div>
      </div>

      {/* Header */}
      <header className="bg-white/80 backdrop-blur-sm border-b border-green-100 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center gap-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-r from-green-500 to-emerald-500 transition-all duration-300 hover:scale-110">
                <Stethoscope className="h-5 w-5 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-800">MediDex Doctor Portal</h1>
                <p className="text-sm text-gray-600">Welcome, {doctorInfo.name}</p>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <Badge variant="outline" className="bg-green-50 border-green-200">
                {doctorInfo.specialization}
              </Badge>
              <Button
                variant="outline"
                size="sm"
                className="border-green-200 hover:bg-green-50 transition-all duration-300 hover:scale-105"
              >
                <Plus className="mr-2 h-4 w-4" />
                Add Patient
              </Button>
              <Button
                variant="outline"
                size="sm"
                className="border-blue-200 hover:bg-blue-50 transition-all duration-300 hover:scale-105"
              >
                <Bot className="mr-2 h-4 w-4" />
                AI Assist
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <Tabs defaultValue="dashboard" className="space-y-6">
          <TabsList className="grid w-full grid-cols-5 bg-white/70 backdrop-blur-sm">
            <TabsTrigger value="dashboard">Dashboard</TabsTrigger>
            <TabsTrigger value="patients">All Patients</TabsTrigger>
            <TabsTrigger value="appointments">Appointments</TabsTrigger>
            <TabsTrigger value="critical">Critical Care</TabsTrigger>
            <TabsTrigger value="ai-tools">AI Tools</TabsTrigger>
          </TabsList>

          <TabsContent value="dashboard" className="space-y-6">
            {/* Stats Grid */}
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
              {dashboardStats.map((stat, index) => (
                <Card
                  key={stat.title}
                  className="bg-white/70 backdrop-blur-sm border-green-100 transition-all duration-500 hover:scale-105 hover:shadow-lg"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium text-gray-700">{stat.title}</CardTitle>
                    <stat.icon className={`h-4 w-4 ${stat.color}`} />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold text-gray-800">{stat.value}</div>
                    <p className="text-xs text-gray-600">{stat.change} from yesterday</p>
                  </CardContent>
                </Card>
              ))}
            </div>

            <div className="grid gap-6 md:grid-cols-2">
              {/* Today's Schedule */}
              <Card className="bg-white/70 backdrop-blur-sm border-green-100 transition-all duration-300 hover:shadow-lg">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-gray-800">
                    <Calendar className="h-5 w-5 text-green-500" />
                    Today's Schedule
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {appointments.map((apt, index) => (
                      <div
                        key={index}
                        className="flex items-center justify-between p-3 border border-green-100 rounded-lg bg-white/50 transition-all duration-300 hover:bg-white/70 hover:scale-102"
                        style={{ animationDelay: `${index * 100}ms` }}
                      >
                        <div className="flex items-center space-x-3">
                          <div className="text-sm font-mono text-gray-600">{apt.time}</div>
                          <div>
                            <p className="font-medium text-gray-800">{apt.patient}</p>
                            <p className="text-sm text-gray-600">{apt.type}</p>
                          </div>
                        </div>
                        <Badge
                          variant={apt.status === "urgent" ? "destructive" : "default"}
                          className={apt.status === "confirmed" ? "bg-green-100 text-green-700 border-green-200" : ""}
                        >
                          {apt.status}
                        </Badge>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Critical Patients */}
              <Card className="bg-white/70 backdrop-blur-sm border-green-100 transition-all duration-300 hover:shadow-lg">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-gray-800">
                    <AlertTriangle className="h-5 w-5 text-red-500" />
                    Critical Patients
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {patients
                      .filter((p) => p.priority === "critical" || p.priority === "high")
                      .map((patient, index) => (
                        <div
                          key={patient.id}
                          className="flex items-center justify-between p-3 border border-red-100 rounded-lg bg-red-50/30 transition-all duration-300 hover:bg-red-50/50 hover:scale-102"
                          style={{ animationDelay: `${index * 100}ms` }}
                        >
                          <div className="flex items-center space-x-3">
                            <Avatar className="h-8 w-8">
                              <AvatarFallback className="bg-red-100 text-red-600">
                                {patient.name
                                  .split(" ")
                                  .map((n) => n[0])
                                  .join("")}
                              </AvatarFallback>
                            </Avatar>
                            <div>
                              <p className="font-medium text-gray-800">{patient.name}</p>
                              <p className="text-sm text-gray-600">{patient.condition}</p>
                            </div>
                          </div>
                          <div className="text-right">
                            <Badge className={getPriorityColor(patient.priority)}>{patient.priority}</Badge>
                            {patient.alerts > 0 && <p className="text-xs text-red-600 mt-1">{patient.alerts} alerts</p>}
                          </div>
                        </div>
                      ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="patients" className="space-y-6">
            <Card className="bg-white/70 backdrop-blur-sm border-green-100">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="flex items-center gap-2 text-gray-800">
                      <Users className="h-5 w-5 text-green-500" />
                      Patient Management
                    </CardTitle>
                    <CardDescription className="text-gray-600">
                      Manage patient records, prescriptions, and treatment plans
                    </CardDescription>
                  </div>
                  <Button className="bg-green-500 hover:bg-green-600 transition-all duration-300 hover:scale-105">
                    <Plus className="mr-2 h-4 w-4" />
                    Add New Patient
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="flex items-center space-x-2 mb-6">
                  <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
                    <Input
                      placeholder="Search patients by name, ID, or condition..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-10 transition-all duration-300 focus:scale-105"
                    />
                  </div>
                  <Button variant="outline" className="transition-all duration-300 hover:scale-105">
                    <Filter className="mr-2 h-4 w-4" />
                    Filter
                  </Button>
                </div>

                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Patient</TableHead>
                      <TableHead>Condition</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Vitals</TableHead>
                      <TableHead>Last Visit</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredPatients.map((patient, index) => (
                      <TableRow
                        key={patient.id}
                        className="transition-all duration-300 hover:bg-green-50/30"
                        style={{ animationDelay: `${index * 50}ms` }}
                      >
                        <TableCell>
                          <div className="flex items-center space-x-3">
                            <Avatar>
                              <AvatarFallback>
                                {patient.name
                                  .split(" ")
                                  .map((n) => n[0])
                                  .join("")}
                              </AvatarFallback>
                            </Avatar>
                            <div>
                              <p className="font-medium">{patient.name}</p>
                              <p className="text-sm text-gray-600">
                                {patient.id} • {patient.age}y • {patient.gender}
                              </p>
                            </div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <p className="text-sm">{patient.condition}</p>
                        </TableCell>
                        <TableCell>
                          <div className="space-y-1">
                            <Badge className={getPriorityColor(patient.priority)}>{patient.status}</Badge>
                            {patient.alerts > 0 && (
                              <Badge variant="destructive" className="text-xs">
                                {patient.alerts} alerts
                              </Badge>
                            )}
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="text-xs space-y-1">
                            <div>BP: {patient.vitals.bp}</div>
                            <div>HR: {patient.vitals.hr}</div>
                            <div>Glucose: {patient.vitals.glucose}</div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <p className="text-sm">{patient.lastVisit}</p>
                        </TableCell>
                        <TableCell>
                          <div className="flex space-x-2">
                            <Button variant="ghost" size="sm" className="transition-all duration-300 hover:scale-110">
                              <Eye className="h-4 w-4" />
                            </Button>
                            <Button variant="ghost" size="sm" className="transition-all duration-300 hover:scale-110">
                              <Edit className="h-4 w-4" />
                            </Button>
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => setPrescriptionDialog(true)}
                              className="transition-all duration-300 hover:scale-110"
                            >
                              <Pill className="h-4 w-4" />
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="appointments" className="space-y-6">
            <Card className="bg-white/70 backdrop-blur-sm border-green-100">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-gray-800">
                  <Calendar className="h-5 w-5 text-blue-500" />
                  Appointment Management
                </CardTitle>
                <CardDescription className="text-gray-600">View and manage your appointment schedule</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid gap-4 md:grid-cols-3">
                  <div className="md:col-span-2">
                    <div className="space-y-3">
                      {appointments.map((apt, index) => (
                        <div
                          key={index}
                          className="flex items-center justify-between p-4 border border-blue-100 rounded-lg bg-white/50 transition-all duration-300 hover:bg-white/70 hover:scale-102"
                          style={{ animationDelay: `${index * 100}ms` }}
                        >
                          <div className="flex items-center space-x-4">
                            <div className="text-center">
                              <div className="text-lg font-bold text-gray-800">{apt.time}</div>
                              <div className="text-xs text-gray-600">Today</div>
                            </div>
                            <div>
                              <p className="font-medium text-gray-800">{apt.patient}</p>
                              <p className="text-sm text-gray-600">{apt.type}</p>
                            </div>
                          </div>
                          <div className="flex items-center space-x-2">
                            <Badge
                              variant={apt.status === "urgent" ? "destructive" : "default"}
                              className={
                                apt.status === "confirmed" ? "bg-green-100 text-green-700 border-green-200" : ""
                              }
                            >
                              {apt.status}
                            </Badge>
                            <Button variant="outline" size="sm" className="transition-all duration-300 hover:scale-110">
                              <MessageCircle className="h-4 w-4" />
                            </Button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-4">
                    <Card className="bg-blue-50/50 border-blue-200">
                      <CardHeader className="pb-3">
                        <CardTitle className="text-sm">Quick Stats</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span>Today's Total:</span>
                          <span className="font-medium">18</span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span>Completed:</span>
                          <span className="font-medium">12</span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span>Remaining:</span>
                          <span className="font-medium">6</span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span>Urgent:</span>
                          <span className="font-medium text-red-600">1</span>
                        </div>
                      </CardContent>
                    </Card>

                    <Button className="w-full bg-blue-500 hover:bg-blue-600 transition-all duration-300 hover:scale-105">
                      <Plus className="mr-2 h-4 w-4" />
                      Schedule Appointment
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="critical" className="space-y-6">
            <Card className="bg-white/70 backdrop-blur-sm border-red-100">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-gray-800">
                  <AlertTriangle className="h-5 w-5 text-red-500" />
                  Critical Patient Monitoring
                </CardTitle>
                <CardDescription className="text-gray-600">
                  Real-time monitoring of patients requiring immediate attention
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {patients
                    .filter((p) => p.priority === "critical" || p.alerts > 0)
                    .map((patient, index) => (
                      <div
                        key={patient.id}
                        className="p-4 border-2 border-red-200 rounded-lg bg-red-50/30 transition-all duration-300 hover:bg-red-50/50 hover:scale-102"
                        style={{ animationDelay: `${index * 100}ms` }}
                      >
                        <div className="flex items-start justify-between mb-3">
                          <div className="flex items-center space-x-3">
                            <Avatar className="h-10 w-10">
                              <AvatarFallback className="bg-red-100 text-red-600">
                                {patient.name
                                  .split(" ")
                                  .map((n) => n[0])
                                  .join("")}
                              </AvatarFallback>
                            </Avatar>
                            <div>
                              <p className="font-semibold text-gray-800">{patient.name}</p>
                              <p className="text-sm text-gray-600">
                                {patient.condition} • {patient.age}y
                              </p>
                            </div>
                          </div>
                          <Badge className={getPriorityColor(patient.priority)}>{patient.priority} priority</Badge>
                        </div>

                        <div className="grid gap-3 md:grid-cols-3 mb-3">
                          <div className="flex items-center space-x-2">
                            <Heart className="h-4 w-4 text-red-500" />
                            <span className="text-sm">BP: {patient.vitals.bp}</span>
                          </div>
                          <div className="flex items-center space-x-2">
                            <Activity className="h-4 w-4 text-blue-500" />
                            <span className="text-sm">HR: {patient.vitals.hr}</span>
                          </div>
                          <div className="flex items-center space-x-2">
                            <TestTube className="h-4 w-4 text-green-500" />
                            <span className="text-sm">Glucose: {patient.vitals.glucose}</span>
                          </div>
                        </div>

                        {patient.alerts > 0 && (
                          <div className="mb-3 p-2 bg-red-100 border border-red-200 rounded text-sm text-red-800">
                            <AlertTriangle className="h-4 w-4 inline mr-2" />
                            {patient.alerts} active alert{patient.alerts > 1 ? "s" : ""} requiring attention
                          </div>
                        )}

                        <div className="flex space-x-2">
                          <Button
                            size="sm"
                            variant="outline"
                            className="border-red-200 hover:bg-red-50 transition-all duration-300 hover:scale-105"
                          >
                            <Eye className="mr-2 h-4 w-4" />
                            View Details
                          </Button>
                          <Button
                            size="sm"
                            className="bg-red-500 hover:bg-red-600 transition-all duration-300 hover:scale-105"
                          >
                            <MessageCircle className="mr-2 h-4 w-4" />
                            Contact Patient
                          </Button>
                        </div>
                      </div>
                    ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="ai-tools" className="space-y-6">
            <div className="grid gap-6 md:grid-cols-2">
              <Card className="bg-white/70 backdrop-blur-sm border-purple-100 transition-all duration-300 hover:shadow-lg hover:scale-105">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-gray-800">
                    <Bot className="h-5 w-5 text-purple-500" />
                    AI Diagnosis Assistant
                  </CardTitle>
                  <CardDescription className="text-gray-600">
                    Get AI-powered insights for patient diagnosis and treatment
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="p-3 border border-purple-100 rounded-lg bg-purple-50/30">
                    <p className="text-sm text-gray-700 mb-2">
                      <strong>Patient Analysis:</strong> Rajesh Kumar
                    </p>
                    <p className="text-xs text-gray-600">
                      AI suggests monitoring HbA1c levels more frequently based on recent glucose trends. Consider
                      adjusting Metformin dosage if next reading exceeds 7.5%.
                    </p>
                  </div>
                  <Button className="w-full bg-purple-500 hover:bg-purple-600 transition-all duration-300 hover:scale-105">
                    <Bot className="mr-2 h-4 w-4" />
                    Analyze Patient
                  </Button>
                </CardContent>
              </Card>

              <Card className="bg-white/70 backdrop-blur-sm border-blue-100 transition-all duration-300 hover:shadow-lg hover:scale-105">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-gray-800">
                    <TrendingUp className="h-5 w-5 text-blue-500" />
                    Treatment Analytics
                  </CardTitle>
                  <CardDescription className="text-gray-600">
                    Track treatment effectiveness and patient outcomes
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Treatment Success Rate:</span>
                      <span className="font-medium text-green-600">94.2%</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span>Patient Compliance:</span>
                      <span className="font-medium text-blue-600">87.5%</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span>Readmission Rate:</span>
                      <span className="font-medium text-orange-600">3.1%</span>
                    </div>
                  </div>
                  <Button
                    variant="outline"
                    className="w-full border-blue-200 hover:bg-blue-50 transition-all duration-300 hover:scale-105"
                  >
                    <TrendingUp className="mr-2 h-4 w-4" />
                    View Detailed Analytics
                  </Button>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>

      {/* Prescription Dialog */}
      <Dialog open={prescriptionDialog} onOpenChange={setPrescriptionDialog}>
        <DialogContent className="max-w-2xl bg-white">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2 text-gray-800">
              <Pill className="h-5 w-5 text-green-500" />
              Create Prescription
            </DialogTitle>
            <DialogDescription className="text-gray-600">
              Add medications and treatment instructions for the patient
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4">
            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <Label>Patient</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Select patient" />
                  </SelectTrigger>
                  <SelectContent>
                    {patients.map((patient) => (
                      <SelectItem key={patient.id} value={patient.id}>
                        {patient.name} ({patient.id})
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Medication</Label>
                <Input placeholder="Enter medication name" />
              </div>
            </div>

            <div className="grid gap-4 md:grid-cols-3">
              <div className="space-y-2">
                <Label>Dosage</Label>
                <Input placeholder="e.g., 500mg" />
              </div>
              <div className="space-y-2">
                <Label>Frequency</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Select frequency" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="once">Once daily</SelectItem>
                    <SelectItem value="twice">Twice daily</SelectItem>
                    <SelectItem value="thrice">Three times daily</SelectItem>
                    <SelectItem value="four">Four times daily</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Duration</Label>
                <Input placeholder="e.g., 30 days" />
              </div>
            </div>

            <div className="space-y-2">
              <Label>Instructions</Label>
              <Textarea placeholder="Special instructions for the patient..." />
            </div>

            <div className="flex justify-end space-x-2">
              <Button variant="outline" onClick={() => setPrescriptionDialog(false)}>
                Cancel
              </Button>
              <Button className="bg-green-500 hover:bg-green-600 transition-all duration-300 hover:scale-105">
                <Pill className="mr-2 h-4 w-4" />
                Create Prescription
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  )
}
