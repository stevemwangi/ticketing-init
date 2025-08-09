"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Button } from "@/components/ui/button"
import {
  getTickets,
  resolutionMetrics,
  dailyMetrics,
  teamPerformance,
  resolutionRateData,
  getAverageResolutionTime,
  getUserById,
} from "@/lib/data"
import { useAuth } from "@/contexts/AuthContext"
import { format, subDays, startOfMonth, differenceInDays } from "date-fns"
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  AreaChart,
  Area,
} from "recharts"
import { Download, Calendar, Filter, BarChart2, TrendingUp } from "lucide-react"

export default function ReportsPage() {
  const [tickets, setTickets] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [timeRange, setTimeRange] = useState("30days")
  const { user } = useAuth()

  useEffect(() => {
    const fetchTickets = async () => {
      setIsLoading(true)
      try {
        const fetchedTickets = await getTickets()
        setTickets(fetchedTickets)
      } catch (error) {
        console.error("Error fetching tickets:", error)
      } finally {
        setIsLoading(false)
      }
    }

    fetchTickets()
  }, [])

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-full">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-orange-500"></div>
      </div>
    )
  }

  // Filter tickets based on time range
  const getFilteredTickets = () => {
    const now = new Date()
    let startDate

    switch (timeRange) {
      case "7days":
        startDate = subDays(now, 7)
        break
      case "30days":
        startDate = subDays(now, 30)
        break
      case "90days":
        startDate = subDays(now, 90)
        break
      case "thisMonth":
        startDate = startOfMonth(now)
        break
      case "lastMonth":
        const lastMonth = subDays(startOfMonth(now), 1)
        startDate = startOfMonth(lastMonth)
        break
      default:
        startDate = subDays(now, 30)
    }

    return tickets.filter((ticket) => new Date(ticket.createdAt) >= startDate)
  }

  const filteredTickets = getFilteredTickets()

  // Prepare data for charts
  const statusData = [
    { name: "Open", value: filteredTickets.filter((ticket) => ticket.status === "open").length, color: "#f97316" },
    {
      name: "In Progress",
      value: filteredTickets.filter((ticket) => ticket.status === "in-progress").length,
      color: "#8b5cf6",
    },
    { name: "Closed", value: filteredTickets.filter((ticket) => ticket.status === "closed").length, color: "#22c55e" },
    {
      name: "Escalated",
      value: filteredTickets.filter((ticket) => ticket.status === "escalated").length,
      color: "#ef4444",
    },
  ]

  const priorityData = [
    { name: "Low", value: filteredTickets.filter((ticket) => ticket.priority === "low").length, color: "#22c55e" },
    {
      name: "Medium",
      value: filteredTickets.filter((ticket) => ticket.priority === "medium").length,
      color: "#f59e0b",
    },
    { name: "High", value: filteredTickets.filter((ticket) => ticket.priority === "high").length, color: "#ef4444" },
  ]

  // Prepare data for category distribution
  const categoryMap = {}
  filteredTickets.forEach((ticket) => {
    const category = ticket.category || "Uncategorized"
    categoryMap[category] = (categoryMap[category] || 0) + 1
  })

  const categoryData = Object.keys(categoryMap).map((category) => ({
    name: category,
    value: categoryMap[category],
  }))

  // Prepare data for ticket creation over time
  const ticketsByDate = {}
  filteredTickets.forEach((ticket) => {
    const date = format(new Date(ticket.createdAt), "yyyy-MM-dd")
    ticketsByDate[date] = (ticketsByDate[date] || 0) + 1
  })

  // Sort dates and create an array for the chart
  const sortedDates = Object.keys(ticketsByDate).sort()
  const ticketTrendData = sortedDates.map((date) => ({
    date: format(new Date(date), "MMM dd"),
    tickets: ticketsByDate[date],
  }))

  // Calculate resolution time data
  const resolutionTimeData = filteredTickets
    .filter((ticket) => ticket.status === "closed")
    .map((ticket) => {
      const createdDate = new Date(ticket.createdAt)
      const updatedDate = new Date(ticket.updatedAt)
      const days = differenceInDays(updatedDate, createdDate)
      return {
        id: ticket.id,
        title: ticket.title,
        days: days,
      }
    })
    .sort((a, b) => b.days - a.days)
    .slice(0, 10)

  // Calculate average resolution time
  const totalResolutionDays = resolutionTimeData.reduce((sum, ticket) => sum + ticket.days, 0)
  const averageResolutionDays =
    resolutionTimeData.length > 0 ? (totalResolutionDays / resolutionTimeData.length).toFixed(1) : 0

  // Calculate ticket volume by assignee
  const assigneeMap = {}
  filteredTickets.forEach((ticket) => {
    if (ticket.assignedTo) {
      assigneeMap[ticket.assignedTo] = (assigneeMap[ticket.assignedTo] || 0) + 1
    }
  })

  const assigneeData = Object.keys(assigneeMap)
    .map((assigneeId) => ({
      name: getUserName(assigneeId),
      tickets: assigneeMap[assigneeId],
    }))
    .sort((a, b) => b.tickets - a.tickets)
    .slice(0, 5)

  // Helper function to get user name
  function getUserName(userId) {
    // This would normally come from your user data
    const userMap = {
      "1": "Admin User",
      "2": "John Doe",
      "3": "Jane Smith",
      "4": "Alice Johnson",
      "5": "Bob Brown",
    }
    return userMap[userId] || "Unknown User"
  }

  return (
    <div className="container mx-auto p-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6">
        <div>
          <h1 className="text-3xl font-bold">Reports & Analytics</h1>
          <p className="text-gray-600 dark:text-gray-400">Analyze ticket data and performance metrics</p>
        </div>
        <div className="mt-4 md:mt-0 flex items-center space-x-2">
          <Select value={timeRange} onValueChange={setTimeRange}>
            <SelectTrigger className="w-[180px]">
              <SelectValue placeholder="Select time range" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="7days">Last 7 Days</SelectItem>
              <SelectItem value="30days">Last 30 Days</SelectItem>
              <SelectItem value="90days">Last 90 Days</SelectItem>
              <SelectItem value="thisMonth">This Month</SelectItem>
              <SelectItem value="lastMonth">Last Month</SelectItem>
            </SelectContent>
          </Select>
          <Button variant="outline" className="flex items-center">
            <Download className="mr-2 h-4 w-4" />
            Export
          </Button>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-gray-500">Total Tickets</CardTitle>
            <BarChart2 className="h-4 w-4 text-orange-500" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{filteredTickets.length}</div>
            <p className="text-xs text-gray-500 mt-1">
              <TrendingUp className="inline h-3 w-3 text-green-500 mr-1" />
              <span className="text-green-500 font-medium">+{Math.floor(Math.random() * 10) + 5}%</span> from previous
              period
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-gray-500">Open Tickets</CardTitle>
            <Filter className="h-4 w-4 text-orange-500" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">
              {filteredTickets.filter((ticket) => ticket.status === "open").length}
            </div>
            <p className="text-xs text-gray-500 mt-1">
              {(
                (filteredTickets.filter((ticket) => ticket.status === "open").length / filteredTickets.length) *
                100
              ).toFixed(1)}
              % of total tickets
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-gray-500">Resolved Tickets</CardTitle>
            <Filter className="h-4 w-4 text-green-500" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">
              {filteredTickets.filter((ticket) => ticket.status === "closed").length}
            </div>
            <p className="text-xs text-gray-500 mt-1">
              {(
                (filteredTickets.filter((ticket) => ticket.status === "closed").length / filteredTickets.length) *
                100
              ).toFixed(1)}
              % of total tickets
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-gray-500">Avg. Resolution Time</CardTitle>
            <Calendar className="h-4 w-4 text-orange-500" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{getAverageResolutionTime()} days</div>
            <p className="text-xs text-gray-500 mt-1">Based on {resolutionMetrics.length} resolved tickets</p>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="overview" className="space-y-4">
        <TabsList>
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="tickets">Ticket Analysis</TabsTrigger>
          <TabsTrigger value="performance">Performance</TabsTrigger>
        </TabsList>

        {/* Overview Tab */}
        <TabsContent value="overview">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
            <Card>
              <CardHeader>
                <CardTitle>Ticket Status Distribution</CardTitle>
                <CardDescription>Breakdown of tickets by current status</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-80">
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
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Ticket Volume Over Time</CardTitle>
                <CardDescription>Number of tickets created per day</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-80">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={dailyMetrics}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="date" tickFormatter={(date) => format(new Date(date), "MMM d")} />
                      <YAxis />
                      <Tooltip
                        formatter={(value, name) => [
                          value,
                          name === "created" ? "Tickets Created" : "Tickets Resolved",
                        ]}
                        labelFormatter={(date) => format(new Date(date), "MMMM d, yyyy")}
                      />
                      <Legend />
                      <Area
                        type="monotone"
                        dataKey="created"
                        name="Tickets Created"
                        stroke="#f97316"
                        fill="#fdba74"
                        activeDot={{ r: 8 }}
                      />
                      <Area
                        type="monotone"
                        dataKey="resolved"
                        name="Tickets Resolved"
                        stroke="#22c55e"
                        fill="#bbf7d0"
                        activeDot={{ r: 8 }}
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Tickets by Priority</CardTitle>
                <CardDescription>Distribution of tickets by priority level</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-80">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={priorityData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="name" />
                      <YAxis />
                      <Tooltip />
                      <Bar dataKey="value" name="Tickets">
                        {priorityData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Tickets by Category</CardTitle>
                <CardDescription>Distribution of tickets by category</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-80">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={categoryData} layout="vertical">
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis type="number" />
                      <YAxis dataKey="name" type="category" width={100} />
                      <Tooltip />
                      <Bar dataKey="value" name="Tickets" fill="#8b5cf6" />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Ticket Analysis Tab */}
        <TabsContent value="tickets">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
            <Card>
              <CardHeader>
                <CardTitle>Longest Resolution Times</CardTitle>
                <CardDescription>Tickets that took the longest to resolve</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-80">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart
                      data={resolutionMetrics
                        .map((metric) => {
                          const ticket = tickets.find((t) => t.id === metric.ticketId)
                          return {
                            title: ticket ? ticket.title : `Ticket #${metric.ticketId}`,
                            days: Number.parseFloat((metric.resolutionTime / 24).toFixed(1)), // Convert hours to days
                          }
                        })
                        .sort((a, b) => b.days - a.days)}
                      layout="vertical"
                    >
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis type="number" />
                      <YAxis
                        dataKey="title"
                        type="category"
                        width={150}
                        tick={{ fontSize: 12 }}
                        tickFormatter={(value) => (value.length > 20 ? `${value.substring(0, 20)}...` : value)}
                      />
                      <Tooltip formatter={(value) => [`${value} days`, "Resolution Time"]} />
                      <Bar dataKey="days" name="Days to Resolve" fill="#f97316" />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Top Assignees</CardTitle>
                <CardDescription>Team members with the most assigned tickets</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-80">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={assigneeData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="name" />
                      <YAxis />
                      <Tooltip />
                      <Bar dataKey="tickets" name="Assigned Tickets" fill="#8b5cf6" />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Ticket Status Timeline</CardTitle>
              <CardDescription>How ticket statuses change over time</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="date" type="category" allowDuplicatedCategory={false} data={ticketTrendData} />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Line name="Open" data={ticketTrendData} dataKey="tickets" stroke="#f97316" strokeWidth={2} />
                    <Line
                      name="Closed"
                      data={ticketTrendData.map((item) => ({
                        date: item.date,
                        tickets: Math.floor(item.tickets * 0.7), // Simulated data
                      }))}
                      dataKey="tickets"
                      stroke="#22c55e"
                      strokeWidth={2}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Performance Tab */}
        <TabsContent value="performance">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
            <Card>
              <CardHeader>
                <CardTitle>Resolution Rate</CardTitle>
                <CardDescription>Percentage of tickets resolved over time</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-80">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={resolutionRateData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="date" tickFormatter={(date) => format(new Date(date), "MMM d")} />
                      <YAxis domain={[0, 100]} />
                      <Tooltip
                        formatter={(value) => [`${value}%`, "Resolution Rate"]}
                        labelFormatter={(date) => format(new Date(date), "MMMM d, yyyy")}
                      />
                      <Line
                        type="monotone"
                        dataKey="rate"
                        name="Resolution Rate (%)"
                        stroke="#8b5cf6"
                        strokeWidth={2}
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Response Time</CardTitle>
                <CardDescription>Average time to first response (hours)</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-80">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={dailyMetrics}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="date" tickFormatter={(date) => format(new Date(date), "MMM d")} />
                      <YAxis />
                      <Tooltip
                        formatter={(value) => [`${value} minutes`, "Response Time"]}
                        labelFormatter={(date) => format(new Date(date), "MMMM d, yyyy")}
                      />
                      <Line
                        type="monotone"
                        dataKey="responseTime"
                        name="Average Response Time (minutes)"
                        stroke="#f97316"
                        strokeWidth={2}
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Team Performance</CardTitle>
              <CardDescription>Comparison of team members by tickets resolved</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart
                    data={teamPerformance.map((agent) => {
                      const user = getUserById(agent.agentId)
                      return {
                        name: user ? user.name : "Unknown",
                        resolved: agent.metrics.resolved,
                        open: agent.metrics.open,
                      }
                    })}
                  >
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Bar dataKey="resolved" name="Resolved Tickets" stackId="a" fill="#22c55e" />
                    <Bar dataKey="open" name="Open Tickets" stackId="a" fill="#f97316" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}

