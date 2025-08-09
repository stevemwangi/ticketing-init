"use client"

import { useState, useEffect, useRef } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { getTickets, getUserTickets } from "@/app/actions"
import { useAuth } from "@/contexts/AuthContext"
import { getUserById } from "@/lib/data" 
import { gsap } from "gsap"
import { format } from "date-fns"
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts"
import { CheckCircle, Clock, AlertTriangle, BarChart2, TrendingUp, User, Calendar, ArrowRight, Plus } from "lucide-react"
import Link from "next/link"

export default function DashboardPage() {
  const [tickets, setTickets] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const { user } = useAuth()
  const statsRef = useRef(null)
  const chartsRef = useRef(null)
  const recentTicketsRef = useRef(null)

  useEffect(() => {
    const fetchTickets = async () => {
      setIsLoading(true)
      try {
        let fetchedTickets = []

        if (user) {
          // If user is admin or agent, show all tickets
          if (user.role === "admin") {
            fetchedTickets = await getTickets()
          } else if (user.role === "agent") {
            // For agents, show tickets assigned to them or in their department
            const allTickets = await getTickets()
            fetchedTickets = allTickets.filter(
              (ticket) => ticket.assignedTo === user.id || (ticket.assignedTo === null && !ticket.department), // Unassigned tickets
            )
          } else {
            // For regular users, only show tickets they created
            fetchedTickets = await getUserTickets(user.id)
          }
        }

        setTickets(fetchedTickets)
      } catch (error) {
        console.error("Error fetching tickets:", error)
      } finally {
        setIsLoading(false)
      }
    }

    if (user) {
      fetchTickets()
    }
  }, [user])

  useEffect(() => {
    if (!isLoading) {
      // Animate stats cards
      gsap.from(statsRef.current?.children, {
        opacity: 0,
        y: 20,
        stagger: 0.1,
        duration: 0.6,
        ease: "power3.out",
      })

      // Animate charts
      gsap.from(chartsRef.current?.children, {
        opacity: 0,
        y: 30,
        stagger: 0.2,
        duration: 0.8,
        ease: "power3.out",
        delay: 0.3,
      })

      // Animate recent tickets
      gsap.from(recentTicketsRef.current?.children, {
        opacity: 0,
        x: -20,
        stagger: 0.1,
        duration: 0.5,
        ease: "power2.out",
        delay: 0.6,
      })
    }
  }, [isLoading])

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-full">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-orange-500"></div>
      </div>
    )
  }

  // Calculate statistics
  const totalTickets = tickets.length
  const openTickets = tickets.filter((ticket) => ticket.status === "open").length
  const inProgressTickets = tickets.filter((ticket) => ticket.status === "in-progress").length
  const resolvedTickets = tickets.filter((ticket) => ticket.status === "closed").length
  const highPriorityTickets = tickets.filter((ticket) => ticket.priority === "high").length

  // Prepare chart data
  const statusData = [
    { name: "Open", value: openTickets, color: "#f97316" },
    { name: "In Progress", value: inProgressTickets, color: "#8b5cf6" },
    { name: "Resolved", value: resolvedTickets, color: "#22c55e" },
  ]

  const priorityData = [
    { name: "Low", value: tickets.filter((ticket) => ticket.priority === "low").length },
    { name: "Medium", value: tickets.filter((ticket) => ticket.priority === "medium").length },
    { name: "High", value: tickets.filter((ticket) => ticket.priority === "high").length },
  ]

  // Mock data for trend chart (in a real app, this would come from the database)
  const trendData = [
    { name: "Week 1", tickets: 5 },
    { name: "Week 2", tickets: 8 },
    { name: "Week 3", tickets: 6 },
    { name: "Week 4", tickets: 12 },
    { name: "Week 5", tickets: 9 },
    { name: "Week 6", tickets: 15 },
  ]

  // Get recent tickets - limit to 3
  const recentTickets = [...tickets]
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    .slice(0, 3)

  // Get recently resolved tickets - limit to 3
  const recentlyResolved = tickets
    .filter((ticket) => ticket.status === "closed")
    .sort((a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime())
    .slice(0, 3)

  // Function to get user name from ID
  const getAssigneeName = (assignedToId) => {
    if (!assignedToId) return "Unassigned"
    const user = getUserById(assignedToId)
    return user ? user.name : "Unknown User"
  }

  return (
    <div className="p-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6">
        <div>
          <h1 className="text-3xl font-bold">Welcome, {user?.name}</h1>
          <p className="text-gray-600">Here's an overview of your tickets</p>
        </div>
        <div className="mt-4 md:mt-0">
          <Button className="bg-orange-400 hover:bg-orange-600 text-white">
              <Plus className="mr-2 h-5 w-5 strong" />
              <h3>New Ticket</h3> 
          </Button>
        </div>
      </div>

      {/* Stats Cards */}
      <div ref={statsRef} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <Card className="border-orange-200 bg-white bg-opacity-90 backdrop-filter backdrop-blur-lg shadow-md hover:shadow-lg transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-gray-500">Your Tickets</CardTitle>
            <BarChart2 className="h-4 w-4 text-orange-500" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-gray-800">{totalTickets}</div>
            <p className="text-xs text-gray-500 mt-1">
              <TrendingUp className="inline h-3 w-3 text-green-500 mr-1" />
              <span className="text-green-500 font-medium">+5%</span> from last week
            </p>
          </CardContent>
        </Card>

        <Card className="border-orange-200 bg-white bg-opacity-90 backdrop-filter backdrop-blur-lg shadow-md hover:shadow-lg transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-gray-500">Open Tickets</CardTitle>
            <Clock className="h-4 w-4 text-orange-500" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-gray-800">{openTickets}</div>
            <div className="w-full bg-gray-200 rounded-full h-1.5 mt-2">
              <div
                className="bg-orange-500 h-1.5 rounded-full"
                style={{ width: `${totalTickets ? (openTickets / totalTickets) * 100 : 0}%` }}
              ></div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-orange-200 bg-white bg-opacity-90 backdrop-filter backdrop-blur-lg shadow-md hover:shadow-lg transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-gray-500">Resolved Tickets</CardTitle>
            <CheckCircle className="h-4 w-4 text-green-500" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-gray-800">{resolvedTickets}</div>
            <div className="w-full bg-gray-200 rounded-full h-1.5 mt-2">
              <div
                className="bg-green-500 h-1.5 rounded-full"
                style={{ width: `${totalTickets ? (resolvedTickets / totalTickets) * 100 : 0}%` }}
              ></div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-orange-200 bg-white bg-opacity-90 backdrop-filter backdrop-blur-lg shadow-md hover:shadow-lg transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-gray-500">High Priority</CardTitle>
            <AlertTriangle className="h-4 w-4 text-red-500" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-gray-800">{highPriorityTickets}</div>
            <div className="w-full bg-gray-200 rounded-full h-1.5 mt-2">
              <div
                className="bg-red-500 h-1.5 rounded-full"
                style={{ width: `${totalTickets ? (highPriorityTickets / totalTickets) * 100 : 0}%` }}
              ></div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Recent Tickets and Resolved Tickets */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        <Card className="border-orange-200 bg-white bg-opacity-90 backdrop-filter backdrop-blur-lg shadow-md">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>Recent Tickets </CardTitle>
            <Link href="/tickets">
              <Button variant="ghost" size="sm" className="text-orange-500 hover:text-orange-600">
                View All <ArrowRight className="ml-1 h-4 w-4" />
              </Button>
            </Link>
          </CardHeader>
          <CardContent>
            <div ref={recentTicketsRef} className="space-y-4">
              {recentTickets.length > 0 ? (
                recentTickets.map((ticket) => (
                  <Link href={`/tickets/${ticket.id}`} key={ticket.id}>
                    <div className="bg-gray-50 rounded-lg p-4 hover:bg-gray-100 transition-colors cursor-pointer">
                      <div className="flex justify-between items-start">
                        <div>
                          <h3 className="font-medium text-gray-800">{ticket.title}</h3>
                          <p className="text-sm text-gray-500 mt-1 line-clamp-1">{ticket.description}</p>
                        </div>
                        <Badge
                          className={`
                            ${
                              ticket.priority === "high"
                                ? "bg-red-100 text-red-800 border-red-200"
                                : ticket.priority === "medium"
                                  ? "bg-yellow-100 text-yellow-800 border-yellow-200"
                                  : "bg-green-100 text-green-800 border-green-200"
                            }
                          `}
                        >
                          {ticket.priority}
                        </Badge>
                      </div>
                      <div className="flex justify-between items-center mt-3 text-xs text-gray-500">
                        <div className="flex items-center">
                          <User className="h-3 w-3 mr-1" />
                          {getAssigneeName(ticket.assignedTo)}
                        </div>
                        <div>{format(new Date(ticket.createdAt), "MMM d, yyyy")}</div>
                      </div>
                    </div>
                  </Link>
                ))
              ) : (
                <div className="text-center py-8 text-gray-500">
                  <BarChart2 className="h-12 w-12 mx-auto text-gray-300 mb-3" />
                  <p>No tickets found</p>
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        <Card className="border-green-200 bg-white bg-opacity-90 backdrop-filter backdrop-blur-lg shadow-md">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>Recently Resolved</CardTitle>
            <Link href="/tickets?status=closed">
              <Button variant="ghost" size="sm" className="text-green-500 hover:text-green-600">
                View All <ArrowRight className="ml-1 h-4 w-4" />
              </Button>
            </Link>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentlyResolved.length > 0 ? (
                recentlyResolved.map((ticket) => (
                  <Link href={`/tickets/${ticket.id}`} key={ticket.id}>
                    <div className="bg-green-50 rounded-lg p-4 hover:bg-green-100 transition-colors cursor-pointer">
                      <div className="flex justify-between items-start">
                        <div>
                          <h3 className="font-medium text-gray-800">{ticket.title}</h3>
                          <p className="text-sm text-gray-500 mt-1 line-clamp-1">{ticket.description}</p>
                        </div>
                        <CheckCircle className="h-5 w-5 text-green-500" />
                      </div>
                      <div className="flex justify-between items-center mt-3 text-xs text-gray-500">
                        <div className="flex items-center">
                          <User className="h-3 w-3 mr-1" />
                          {getAssigneeName(ticket.assignedTo)}
                        </div>
                        <div>{format(new Date(ticket.updatedAt), "MMM d, yyyy")}</div>
                      </div>
                    </div>
                  </Link>
                ))
              ) : (
                <div className="text-center py-8 text-gray-500">
                  <CheckCircle className="h-12 w-12 mx-auto text-gray-300 mb-3" />
                  <p>No tickets have been resolved yet</p>
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Charts */}
      <div ref={chartsRef} className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="border-violet-200 bg-white bg-opacity-90 backdrop-filter backdrop-blur-lg shadow-md">
          <CardHeader>
            <CardTitle>Your Ticket Status</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-80">
              {totalTickets > 0 ? (
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={statusData}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={100}
                      paddingAngle={5}
                      dataKey="value"
                      label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                    >
                      {statusData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                    <Legend />
                  </PieChart>
                </ResponsiveContainer>
              ) : (
                <div className="flex items-center justify-center h-full text-gray-500">No data available</div>
              )}
            </div>
          </CardContent>
        </Card>

        <Card className="border-violet-200 bg-white bg-opacity-90 backdrop-filter backdrop-blur-lg shadow-md">
          <CardHeader>
            <CardTitle>Ticket Activity</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={trendData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Line type="monotone" dataKey="tickets" stroke="#8b5cf6" strokeWidth={2} activeDot={{ r: 8 }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

