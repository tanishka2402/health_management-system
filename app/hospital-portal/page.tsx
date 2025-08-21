"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Progress } from "@/components/ui/progress"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import {
  Building2,
  Users,
  Bed,
  AlertTriangle,
  TestTube,
  UserPlus,
  Search,
  Filter,
  Download,
  Eye,
  Edit,
  CreditCard,
  FileText,
  Stethoscope,
  Star,
  Shield,
  Phone,
  Mail,
} from "lucide-react"

export default function HospitalPortalPage() {
  const [nftGenerationDialog, setNftGenerationDialog] = useState(false)
  const [admitPatientDialog, setAdmitPatientDialog] = useState(false)
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedPatient, setSelectedPatient] = useState(null)

  // Locomotive scroll effect
  useEffect(() => {
    const handleScroll = () => {
      const scrolled = window.pageYOffset
      const parallax = document.querySelectorAll(".parallax")
      const speed = 0.5

      parallax.forEach((element) => {
        const yPos = -(scrolled * speed)
        element.style.transform = `translateY(${yPos}px)`
      })
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const hospitalInfo = {
    name: "City General Hospital",
    code: "CGH-2024",
    location: "Bangalore, Karnataka",
    established: "1985",
    beds: { total: 500, occupied: 387, icu: 50, emergency: 25 },
  }

  const dashboardStats = [
    { title: "Total Patients", value: "387", change: "+23", icon: Users, color: "text-blue-500" },
    { title: "Bed Occupancy", value: "77.4%", change: "+2.1%", icon: Bed, color: "text-green-500" },
    { title: "Critical Patients", value: "28", change: "-3", icon: AlertTriangle, color: "text-red-500" },
    { title: "Staff on Duty", value: "156", change: "+8", icon: Users, color: "text-purple-500" },
  ]

  const patients = [
    {
      id: "P001",
      name: "Rajesh Kumar",
      age: 45,
      gender: "Male",
      condition: "Type 2 Diabetes",
      status: "stable",
      room: "A-201",
      doctor: "Dr. Sarah Wilson",
      admitted: "2024-01-15",
      nftCard: "NFT-2024-P001",
      phone: "+91 98765 43210",
      address: "123 MG Road, Bangalore",
      insurance: "Health Plus Premium",
    },
    {
      id: "P002",
      name: "Priya Sharma",
      age: 32,
      gender: "Female",
      condition: "Hypertension",
      status: "monitoring",
      room: "B-105",
      doctor: "Dr. Michael Chen",
      admitted: "2024-01-14",
      nftCard: "NFT-2024-P002",
      phone: "+91 87654 32109",
      address: "456 Brigade Road, Bangalore",
      insurance: "Star Health",
    },
    {
      id: "P003",
      name: "Amit Patel",
      age: 58,
      gender: "Male",
      condition: "Heart Disease",
      status: "critical",
      room: "ICU-03",
      doctor: "Dr. Sarah Wilson",
      admitted: "2024-01-13",
      nftCard: "NFT-2024-P003",
      phone: "+91 76543 21098",
      address: "789 Commercial Street, Bangalore",
      insurance: "ICICI Lombard",
    },
  ]

  const doctors = [
    {
      id: "D001",
      name: "Dr. Sarah Wilson",
      specialization: "Endocrinology",
      experience: "8 years",
      patients: 47,
      rating: 4.9,
      status: "on-duty",
      shift: "Morning",
      phone: "+91 99887 76655",
      email: "sarah.wilson@cgh.com",
    },
    {
      id: "D002",
      name: "Dr. Michael Chen",
      specialization: "Cardiology",
      experience: "12 years",
      patients: 38,
      rating: 4.8,
      status: "on-duty",
      shift: "Evening",
      phone: "+91 88776 65544",
      email: "michael.chen@cgh.com",
    },
    {
      id: "D003",
      name: "Dr. Priya Patel",
      specialization: "Internal Medicine",
      experience: "6 years",
      patients: 52,
      rating: 4.7,
      status: "off-duty",
      shift: "Night",
      phone: "+91 77665 54433",
      email: "priya.patel@cgh.com",
    },
  ]

  const bedStatus = [
    { ward: "General Ward A", total: 100, occupied: 78, available: 22 },
    { ward: "General Ward B", total: 100, occupied: 85, available: 15 },
    { ward: "ICU", total: 50, occupied: 42, available: 8 },
    { ward: "Emergency", total: 25, occupied: 18, available: 7 },
    { ward: "Pediatric", total: 75, occupied: 58, available: 17 },
    { ward: "Maternity", total: 50, occupied: 31, available: 19 },
  ]

  const labStats = [
    { test: "Blood Tests", pending: 45, completed: 123, urgent: 8 },
    { test: "X-Ray", pending: 12, completed: 67, urgent: 2 },
    { test: "MRI", pending: 8, completed: 23, urgent: 1 },
    { test: "CT Scan", pending: 15, completed: 34, urgent: 3 },
  ]

  const filteredPatients = patients.filter(
    (patient) =>
      patient.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      patient.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      patient.condition.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  const getStatusColor = (status) => {
    switch (status) {
      case "critical":
        return "bg-red-100 text-red-700 border-red-200"
      case "monitoring":
        return "bg-yellow-100 text-yellow-700 border-yellow-200"
      case "stable":
        return "bg-green-100 text-green-700 border-green-200"
      default:
        return "bg-gray-100 text-gray-700 border-gray-200"
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-violet-50 overflow-hidden">
      {/* Parallax Background Elements */}
      <div className="parallax fixed inset-0 opacity-10 pointer-events-none">
        <div className="absolute top-20 left-10 w-32 h-32 bg-purple-300 rounded-full blur-xl"></div>
        <div className="absolute top-40 right-20 w-24 h-24 bg-blue-300 rounded-full blur-lg"></div>
        <div className="absolute bottom-20 left-1/3 w-40 h-40 bg-violet-300 rounded-full blur-2xl"></div>
      </div>

      {/* Header */}
      <header className="bg-white/80 backdrop-blur-sm border-b border-purple-100 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center gap-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-r from-purple-500 to-violet-500">
                <Building2 className="h-5 w-5 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-800">MediDex Hospital Portal</h1>
                <p className="text-sm text-gray-600">
                  {hospitalInfo.name} • {hospitalInfo.location}
                </p>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <Badge variant="outline" className="bg-purple-50 border-purple-200">
                {hospitalInfo.code}
              </Badge>
              <Button
                variant="outline"
                size="sm"
                onClick={() => setAdmitPatientDialog(true)}
                className="border-purple-200 hover:bg-purple-50 transition-all duration-300 hover:scale-105"
              >
                <UserPlus className="mr-2 h-4 w-4" />
                Admit Patient
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => setNftGenerationDialog(true)}
                className="border-blue-200 hover:bg-blue-50 transition-all duration-300 hover:scale-105"
              >
                <CreditCard className="mr-2 h-4 w-4" />
                Generate NFT
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <Tabs defaultValue="dashboard" className="space-y-6">
          <TabsList className="grid w-full grid-cols-6 bg-white/70 backdrop-blur-sm">
            <TabsTrigger value="dashboard">Dashboard</TabsTrigger>
            <TabsTrigger value="patients">All Patients</TabsTrigger>
            <TabsTrigger value="doctors">Staff</TabsTrigger>
            <TabsTrigger value="beds">Bed Management</TabsTrigger>
            <TabsTrigger value="labs">Lab Reports</TabsTrigger>
            <TabsTrigger value="nft">NFT Management</TabsTrigger>
          </TabsList>

          <TabsContent value="dashboard" className="space-y-6">
            {/* Stats Grid */}
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
              {dashboardStats.map((stat, index) => (
                <Card
                  key={stat.title}
                  className="bg-white/70 backdrop-blur-sm border-purple-100 transition-all duration-500 hover:scale-105 hover:shadow-lg"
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
              {/* Bed Occupancy */}
              <Card className="bg-white/70 backdrop-blur-sm border-purple-100 transition-all duration-300 hover:shadow-lg">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-gray-800">
                    <Bed className="h-5 w-5 text-blue-500" />
                    Bed Occupancy Status
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {bedStatus.map((ward, index) => (
                      <div
                        key={ward.ward}
                        className="space-y-2 transition-all duration-300 hover:bg-blue-50/50 p-2 rounded"
                        style={{ animationDelay: `${index * 150}ms` }}
                      >
                        <div className="flex justify-between text-sm">
                          <span className="font-medium text-gray-800">{ward.ward}</span>
                          <span className="text-gray-600">
                            {ward.occupied}/{ward.total}
                          </span>
                        </div>
                        <Progress value={(ward.occupied / ward.total) * 100} className="h-2" />
                        <div className="flex justify-between text-xs text-gray-500">
                          <span>Occupied: {ward.occupied}</span>
                          <span>Available: {ward.available}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Critical Patients */}
              <Card className="bg-white/70 backdrop-blur-sm border-purple-100 transition-all duration-300 hover:shadow-lg">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-gray-800">
                    <AlertTriangle className="h-5 w-5 text-red-500" />
                    Critical Patients Monitor
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {patients
                      .filter((p) => p.status === "critical")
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
                              <p className="text-sm text-gray-600">
                                {patient.room} • {patient.doctor}
                              </p>
                            </div>
                          </div>
                          <Badge className={getStatusColor(patient.status)}>{patient.status}</Badge>
                        </div>
                      ))}

                    {patients
                      .filter((p) => p.status === "monitoring")
                      .map((patient, index) => (
                        <div
                          key={patient.id}
                          className="flex items-center justify-between p-3 border border-yellow-100 rounded-lg bg-yellow-50/30 transition-all duration-300 hover:bg-yellow-50/50 hover:scale-102"
                          style={{ animationDelay: `${(index + 1) * 100}ms` }}
                        >
                          <div className="flex items-center space-x-3">
                            <Avatar className="h-8 w-8">
                              <AvatarFallback className="bg-yellow-100 text-yellow-600">
                                {patient.name
                                  .split(" ")
                                  .map((n) => n[0])
                                  .join("")}
                              </AvatarFallback>
                            </Avatar>
                            <div>
                              <p className="font-medium text-gray-800">{patient.name}</p>
                              <p className="text-sm text-gray-600">
                                {patient.room} • {patient.doctor}
                              </p>
                            </div>
                          </div>
                          <Badge className={getStatusColor(patient.status)}>{patient.status}</Badge>
                        </div>
                      ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Lab Statistics */}
            <Card className="bg-white/70 backdrop-blur-sm border-purple-100 transition-all duration-300 hover:shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-gray-800">
                  <TestTube className="h-5 w-5 text-green-500" />
                  Laboratory Statistics
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                  {labStats.map((lab, index) => (
                    <div
                      key={lab.test}
                      className="p-3 border border-green-100 rounded-lg bg-green-50/30 transition-all duration-300 hover:bg-green-50/50 hover:scale-105"
                      style={{ animationDelay: `${index * 100}ms` }}
                    >
                      <h4 className="font-medium text-gray-800 mb-2">{lab.test}</h4>
                      <div className="space-y-1 text-sm">
                        <div className="flex justify-between">
                          <span className="text-gray-600">Pending:</span>
                          <span className="font-medium text-orange-600">{lab.pending}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Completed:</span>
                          <span className="font-medium text-green-600">{lab.completed}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Urgent:</span>
                          <span className="font-medium text-red-600">{lab.urgent}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="patients" className="space-y-6">
            <Card className="bg-white/70 backdrop-blur-sm border-purple-100">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="flex items-center gap-2 text-gray-800">
                      <Users className="h-5 w-5 text-purple-500" />
                      Patient Management
                    </CardTitle>
                    <CardDescription className="text-gray-600">
                      Comprehensive patient records and management system
                    </CardDescription>
                  </div>
                  <Button
                    className="bg-purple-500 hover:bg-purple-600 transition-all duration-300 hover:scale-105"
                    onClick={() => setAdmitPatientDialog(true)}
                  >
                    <UserPlus className="mr-2 h-4 w-4" />
                    Admit New Patient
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
                  <Button variant="outline" className="transition-all duration-300 hover:scale-105">
                    <Download className="mr-2 h-4 w-4" />
                    Export
                  </Button>
                </div>

                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Patient</TableHead>
                      <TableHead>Room</TableHead>
                      <TableHead>Condition</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Doctor</TableHead>
                      <TableHead>Admitted</TableHead>
                      <TableHead>NFT Card</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredPatients.map((patient, index) => (
                      <TableRow
                        key={patient.id}
                        className="transition-all duration-300 hover:bg-purple-50/30"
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
                          <Badge variant="outline" className="bg-blue-50 border-blue-200">
                            {patient.room}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <p className="text-sm">{patient.condition}</p>
                        </TableCell>
                        <TableCell>
                          <Badge className={getStatusColor(patient.status)}>{patient.status}</Badge>
                        </TableCell>
                        <TableCell>
                          <p className="text-sm">{patient.doctor}</p>
                        </TableCell>
                        <TableCell>
                          <p className="text-sm">{patient.admitted}</p>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center space-x-1">
                            <CreditCard className="h-4 w-4 text-purple-500" />
                            <span className="text-xs font-mono">{patient.nftCard}</span>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="flex space-x-2">
                            <Button
                              variant="ghost"
                              size="sm"
                              className="transition-all duration-300 hover:scale-110"
                              onClick={() => setSelectedPatient(patient)}
                            >
                              <Eye className="h-4 w-4" />
                            </Button>
                            <Button variant="ghost" size="sm" className="transition-all duration-300 hover:scale-110">
                              <Edit className="h-4 w-4" />
                            </Button>
                            <Button variant="ghost" size="sm" className="transition-all duration-300 hover:scale-110">
                              <FileText className="h-4 w-4" />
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

          <TabsContent value="doctors" className="space-y-6">
            <Card className="bg-white/70 backdrop-blur-sm border-purple-100">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-gray-800">
                  <Stethoscope className="h-5 w-5 text-green-500" />
                  Medical Staff Management
                </CardTitle>
                <CardDescription className="text-gray-600">
                  Monitor doctor performance, schedules, and patient assignments
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                  {doctors.map((doctor, index) => (
                    <Card
                      key={doctor.id}
                      className="bg-white/50 border-green-100 transition-all duration-300 hover:shadow-lg hover:scale-105"
                      style={{ animationDelay: `${index * 100}ms` }}
                    >
                      <CardHeader className="pb-3">
                        <div className="flex items-center space-x-3">
                          <Avatar className="h-12 w-12">
                            <AvatarFallback className="bg-green-100 text-green-600">
                              {doctor.name
                                .split(" ")
                                .slice(1)
                                .map((n) => n[0])
                                .join("")}
                            </AvatarFallback>
                          </Avatar>
                          <div>
                            <h3 className="font-semibold text-gray-800">{doctor.name}</h3>
                            <p className="text-sm text-gray-600">{doctor.specialization}</p>
                          </div>
                        </div>
                      </CardHeader>
                      <CardContent className="space-y-3">
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-gray-600">Experience:</span>
                          <span className="font-medium">{doctor.experience}</span>
                        </div>
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-gray-600">Patients:</span>
                          <span className="font-medium">{doctor.patients}</span>
                        </div>
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-gray-600">Rating:</span>
                          <div className="flex items-center space-x-1">
                            <Star className="h-4 w-4 text-yellow-500 fill-current" />
                            <span className="font-medium">{doctor.rating}</span>
                          </div>
                        </div>
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-gray-600">Status:</span>
                          <Badge
                            variant={doctor.status === "on-duty" ? "default" : "secondary"}
                            className={
                              doctor.status === "on-duty" ? "bg-green-100 text-green-700 border-green-200" : ""
                            }
                          >
                            {doctor.status}
                          </Badge>
                        </div>
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-gray-600">Shift:</span>
                          <span className="font-medium">{doctor.shift}</span>
                        </div>
                        <div className="flex space-x-2 pt-2">
                          <Button variant="outline" size="sm" className="flex-1">
                            <Phone className="mr-2 h-3 w-3" />
                            Call
                          </Button>
                          <Button variant="outline" size="sm" className="flex-1">
                            <Mail className="mr-2 h-3 w-3" />
                            Email
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="beds" className="space-y-6">
            <Card className="bg-white/70 backdrop-blur-sm border-purple-100">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-gray-800">
                  <Bed className="h-5 w-5 text-blue-500" />
                  Bed Management System
                </CardTitle>
                <CardDescription className="text-gray-600">
                  Real-time bed availability and occupancy management
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid gap-6 md:grid-cols-2">
                  {bedStatus.map((ward, index) => (
                    <Card
                      key={ward.ward}
                      className="bg-white/50 border-blue-100 transition-all duration-300 hover:shadow-lg hover:scale-105"
                      style={{ animationDelay: `${index * 100}ms` }}
                    >
                      <CardHeader className="pb-3">
                        <CardTitle className="text-lg">{ward.ward}</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="flex justify-between items-center">
                          <span className="text-sm text-gray-600">Occupancy Rate</span>
                          <span className="text-lg font-bold text-gray-800">
                            {Math.round((ward.occupied / ward.total) * 100)}%
                          </span>
                        </div>
                        <Progress value={(ward.occupied / ward.total) * 100} className="h-3" />
                        <div className="grid grid-cols-3 gap-3 text-center">
                          <div className="p-2 bg-blue-50 rounded">
                            <div className="text-lg font-bold text-blue-600">{ward.total}</div>
                            <div className="text-xs text-gray-600">Total</div>
                          </div>
                          <div className="p-2 bg-red-50 rounded">
                            <div className="text-lg font-bold text-red-600">{ward.occupied}</div>
                            <div className="text-xs text-gray-600">Occupied</div>
                          </div>
                          <div className="p-2 bg-green-50 rounded">
                            <div className="text-lg font-bold text-green-600">{ward.available}</div>
                            <div className="text-xs text-gray-600">Available</div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="labs" className="space-y-6">
            <Card className="bg-white/70 backdrop-blur-sm border-purple-100">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-gray-800">
                  <TestTube className="h-5 w-5 text-green-500" />
                  Laboratory Management
                </CardTitle>
                <CardDescription className="text-gray-600">
                  Track lab tests, results, and generate reports
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid gap-6 md:grid-cols-2">
                  <div className="space-y-4">
                    <h3 className="font-semibold text-gray-800">Test Statistics</h3>
                    {labStats.map((lab, index) => (
                      <Card
                        key={lab.test}
                        className="bg-white/50 border-green-100 transition-all duration-300 hover:shadow-lg hover:scale-105"
                        style={{ animationDelay: `${index * 100}ms` }}
                      >
                        <CardHeader className="pb-2">
                          <CardTitle className="text-base">{lab.test}</CardTitle>
                        </CardHeader>
                        <CardContent>
                          <div className="grid grid-cols-3 gap-3 text-center">
                            <div className="p-2 bg-orange-50 rounded">
                              <div className="text-lg font-bold text-orange-600">{lab.pending}</div>
                              <div className="text-xs text-gray-600">Pending</div>
                            </div>
                            <div className="p-2 bg-green-50 rounded">
                              <div className="text-lg font-bold text-green-600">{lab.completed}</div>
                              <div className="text-xs text-gray-600">Completed</div>
                            </div>
                            <div className="p-2 bg-red-50 rounded">
                              <div className="text-lg font-bold text-red-600">{lab.urgent}</div>
                              <div className="text-xs text-gray-600">Urgent</div>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>

                  <div className="space-y-4">
                    <h3 className="font-semibold text-gray-800">Recent Lab Reports</h3>
                    <div className="space-y-3">
                      {patients.map((patient, index) => (
                        <div
                          key={patient.id}
                          className="p-3 border border-green-100 rounded-lg bg-green-50/30 transition-all duration-300 hover:bg-green-50/50"
                          style={{ animationDelay: `${index * 100}ms` }}
                        >
                          <div className="flex items-center justify-between">
                            <div>
                              <p className="font-medium text-gray-800">{patient.name}</p>
                              <p className="text-sm text-gray-600">Blood Test • {patient.admitted}</p>
                            </div>
                            <div className="flex space-x-2">
                              <Button variant="outline" size="sm">
                                <Eye className="h-4 w-4" />
                              </Button>
                              <Button variant="outline" size="sm">
                                <Download className="h-4 w-4" />
                              </Button>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="nft" className="space-y-6">
            <Card className="bg-white/70 backdrop-blur-sm border-purple-100">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-gray-800">
                  <CreditCard className="h-5 w-5 text-purple-500" />
                  NFT Card Management
                </CardTitle>
                <CardDescription className="text-gray-600">
                  Generate and manage universal MediDex NFT cards for patients
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid gap-6 md:grid-cols-2">
                  <div className="space-y-4">
                    <h3 className="font-semibold text-gray-800">Generated NFT Cards</h3>
                    {patients.map((patient, index) => (
                      <div
                        key={patient.id}
                        className="p-4 border border-purple-100 rounded-lg bg-purple-50/30 transition-all duration-300 hover:bg-purple-50/50 hover:scale-105"
                        style={{ animationDelay: `${index * 100}ms` }}
                      >
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-3">
                            <Avatar>
                              <AvatarFallback className="bg-purple-100 text-purple-600">
                                {patient.name
                                  .split(" ")
                                  .map((n) => n[0])
                                  .join("")}
                              </AvatarFallback>
                            </Avatar>
                            <div>
                              <p className="font-medium text-gray-800">{patient.name}</p>
                              <p className="text-sm text-gray-600 font-mono">{patient.nftCard}</p>
                            </div>
                          </div>
                          <div className="flex space-x-2">
                            <Button variant="outline" size="sm">
                              <Eye className="h-4 w-4" />
                            </Button>
                            <Button variant="outline" size="sm">
                              <Download className="h-4 w-4" />
                            </Button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="space-y-4">
                    <h3 className="font-semibold text-gray-800">NFT Card Preview</h3>
                    <div className="relative">
                      <div className="bg-gradient-to-br from-purple-500 via-blue-500 to-cyan-500 rounded-xl p-6 text-white shadow-2xl transition-all duration-300 hover:scale-105">
                        <div className="flex justify-between items-start mb-4">
                          <div>
                            <p className="text-xs opacity-80">MediDex Universal Card</p>
                            <p className="text-lg font-bold">Sample Patient</p>
                          </div>
                          <Shield className="h-6 w-6 opacity-80" />
                        </div>

                        <div className="space-y-2 mb-4">
                          <div className="flex justify-between text-sm">
                            <span className="opacity-80">Patient ID:</span>
                            <span className="font-mono">P000</span>
                          </div>
                          <div className="flex justify-between text-sm">
                            <span className="opacity-80">Blood Group:</span>
                            <span className="font-semibold">O+</span>
                          </div>
                          <div className="flex justify-between text-sm">
                            <span className="opacity-80">Emergency:</span>
                            <span className="font-mono text-xs">+91 99999 99999</span>
                          </div>
                        </div>

                        <div className="flex justify-between items-end">
                          <div>
                            <p className="text-xs opacity-80">Valid Globally</p>
                            <p className="text-xs font-mono">NFT-2024-P000</p>
                          </div>
                          <div className="text-right">
                            <p className="text-xs opacity-80">Blockchain Verified</p>
                            <div className="flex space-x-1 mt-1">
                              <div className="w-2 h-2 bg-white rounded-full opacity-60"></div>
                              <div className="w-2 h-2 bg-white rounded-full opacity-80"></div>
                              <div className="w-2 h-2 bg-white rounded-full"></div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>

                    <Button
                      className="w-full bg-purple-500 hover:bg-purple-600 transition-all duration-300 hover:scale-105"
                      onClick={() => setNftGenerationDialog(true)}
                    >
                      <CreditCard className="mr-2 h-4 w-4" />
                      Generate New NFT Card
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>

      {/* Patient Details Dialog */}
      <Dialog open={!!selectedPatient} onOpenChange={() => setSelectedPatient(null)}>
        <DialogContent className="max-w-2xl bg-white">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2 text-gray-800">
              <Users className="h-5 w-5 text-purple-500" />
              Patient Details - {selectedPatient?.name}
            </DialogTitle>
            <DialogDescription className="text-gray-600">
              Complete patient information and medical records
            </DialogDescription>
          </DialogHeader>

          {selectedPatient && (
            <div className="space-y-6">
              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-3">
                  <h4 className="font-semibold text-gray-800">Personal Information</h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Patient ID:</span>
                      <span className="font-medium">{selectedPatient.id}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Age:</span>
                      <span className="font-medium">{selectedPatient.age} years</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Gender:</span>
                      <span className="font-medium">{selectedPatient.gender}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Phone:</span>
                      <span className="font-medium">{selectedPatient.phone}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Address:</span>
                      <span className="font-medium text-right">{selectedPatient.address}</span>
                    </div>
                  </div>
                </div>

                <div className="space-y-3">
                  <h4 className="font-semibold text-gray-800">Medical Information</h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Condition:</span>
                      <span className="font-medium">{selectedPatient.condition}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Status:</span>
                      <Badge className={getStatusColor(selectedPatient.status)}>{selectedPatient.status}</Badge>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Room:</span>
                      <span className="font-medium">{selectedPatient.room}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Doctor:</span>
                      <span className="font-medium">{selectedPatient.doctor}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Admitted:</span>
                      <span className="font-medium">{selectedPatient.admitted}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Insurance:</span>
                      <span className="font-medium">{selectedPatient.insurance}</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="border-t pt-4">
                <h4 className="font-semibold text-gray-800 mb-3">NFT Card Information</h4>
                <div className="flex items-center space-x-3 p-3 bg-purple-50 rounded-lg">
                  <CreditCard className="h-8 w-8 text-purple-500" />
                  <div>
                    <p className="font-medium text-gray-800">Universal MediDex Card</p>
                    <p className="text-sm text-gray-600 font-mono">{selectedPatient.nftCard}</p>
                  </div>
                  <div className="ml-auto">
                    <Badge className="bg-green-100 text-green-700 border-green-200">Active</Badge>
                  </div>
                </div>
              </div>

              <div className="flex justify-end space-x-2">
                <Button variant="outline" onClick={() => setSelectedPatient(null)}>
                  Close
                </Button>
                <Button className="bg-purple-500 hover:bg-purple-600">
                  <Edit className="mr-2 h-4 w-4" />
                  Edit Patient
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* NFT Generation Dialog */}
      <Dialog open={nftGenerationDialog} onOpenChange={setNftGenerationDialog}>
        <DialogContent className="max-w-md bg-white">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2 text-gray-800">
              <CreditCard className="h-5 w-5 text-purple-500" />
              Generate NFT Card
            </DialogTitle>
            <DialogDescription className="text-gray-600">
              Create a new universal MediDex NFT card for a patient
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4">
            <div className="space-y-2">
              <Label>Select Patient</Label>
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="Choose a patient" />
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
              <Label>Card Type</Label>
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="Select card type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="standard">Standard Card</SelectItem>
                  <SelectItem value="premium">Premium Card</SelectItem>
                  <SelectItem value="emergency">Emergency Card</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label>Additional Notes</Label>
              <Textarea placeholder="Any special instructions or notes..." />
            </div>

            <div className="flex justify-end space-x-2">
              <Button variant="outline" onClick={() => setNftGenerationDialog(false)}>
                Cancel
              </Button>
              <Button className="bg-purple-500 hover:bg-purple-600">
                <CreditCard className="mr-2 h-4 w-4" />
                Generate NFT Card
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Admit Patient Dialog */}
      <Dialog open={admitPatientDialog} onOpenChange={setAdmitPatientDialog}>
        <DialogContent className="max-w-2xl bg-white">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2 text-gray-800">
              <UserPlus className="h-5 w-5 text-purple-500" />
              Admit New Patient
            </DialogTitle>
            <DialogDescription className="text-gray-600">
              Register a new patient and assign them to the MediDex system
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4">
            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <Label>Full Name</Label>
                <Input placeholder="Enter patient's full name" />
              </div>
              <div className="space-y-2">
                <Label>Age</Label>
                <Input type="number" placeholder="Enter age" />
              </div>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <Label>Gender</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Select gender" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="male">Male</SelectItem>
                    <SelectItem value="female">Female</SelectItem>
                    <SelectItem value="other">Other</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Blood Group</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Select blood group" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="a+">A+</SelectItem>
                    <SelectItem value="a-">A-</SelectItem>
                    <SelectItem value="b+">B+</SelectItem>
                    <SelectItem value="b-">B-</SelectItem>
                    <SelectItem value="ab+">AB+</SelectItem>
                    <SelectItem value="ab-">AB-</SelectItem>
                    <SelectItem value="o+">O+</SelectItem>
                    <SelectItem value="o-">O-</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <Label>Phone Number</Label>
                <Input placeholder="Enter phone number" />
              </div>
              <div className="space-y-2">
                <Label>Aadhaar Number</Label>
                <Input placeholder="Enter 12-digit Aadhaar number" maxLength={12} />
              </div>
            </div>

            <div className="space-y-2">
              <Label>Address</Label>
              <Textarea placeholder="Enter complete address" />
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <Label>Condition/Diagnosis</Label>
                <Input placeholder="Enter medical condition" />
              </div>
              <div className="space-y-2">
                <Label>Assign Doctor</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Select doctor" />
                  </SelectTrigger>
                  <SelectContent>
                    {doctors.map((doctor) => (
                      <SelectItem key={doctor.id} value={doctor.id}>
                        {doctor.name} - {doctor.specialization}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <Label>Room Assignment</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Select room" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="a-201">A-201 (General Ward A)</SelectItem>
                    <SelectItem value="b-105">B-105 (General Ward B)</SelectItem>
                    <SelectItem value="icu-01">ICU-01 (Intensive Care)</SelectItem>
                    <SelectItem value="icu-02">ICU-02 (Intensive Care)</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Insurance Provider</Label>
                <Input placeholder="Enter insurance provider" />
              </div>
            </div>

            <div className="flex items-center space-x-2 p-3 bg-blue-50 rounded-lg">
              <input type="checkbox" id="generateNft" className="rounded" />
              <Label htmlFor="generateNft" className="text-sm">
                Generate MediDex NFT Card automatically upon admission
              </Label>
            </div>

            <div className="flex justify-end space-x-2">
              <Button variant="outline" onClick={() => setAdmitPatientDialog(false)}>
                Cancel
              </Button>
              <Button className="bg-purple-500 hover:bg-purple-600">
                <UserPlus className="mr-2 h-4 w-4" />
                Admit Patient
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  )
}
