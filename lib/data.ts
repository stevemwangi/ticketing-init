// Types for our data
export interface User {
    id: string
    name: string
    email: string
    role: "admin" | "agent" | "user"
    avatar?: string
    department?: string
  }
  
  export interface Comment {
    id: string
    ticketId: string
    userId: string
    userName: string
    text: string
    createdAt: string
  }
  
  export interface Attachment {
    id: string
    ticketId: string
    name: string
    url: string
    size: number
    type: string
    uploadedBy: string
    uploadedAt: string
  }
  
  export interface ResolutionMetric {
    ticketId: string
    resolvedAt: string
    responseTime: number // minutes until first response
    resolutionTime: number // hours until resolution
  }
  
  export interface DailyMetric {
    date: string
    created: number
    resolved: number
    responseTime: number // average response time in minutes
  }
  
  export interface Ticket {
    id: string
    title: string
    description: string
    priority: "low" | "medium" | "high"
    status: "open" | "in-progress" | "closed" | "escalated"
    category: string
    assignedTo: string | null
    createdBy: string
    createdAt: string
    updatedAt: string
    dueDate?: string
    attachments: Attachment[]
    comments: Comment[]
    tags?: string[]
    firstResponseAt?: string
    resolvedAt?: string
  }
  
  export interface Department {
    id: string
    name: string
  }
  
  export interface Category {
    id: string
    name: string
  }
  
  // Static data
  export const users: User[] = [
    {
      id: "1",
      name: "Admin User",
      email: "admin@example.com",
      role: "admin",
      avatar: "https://i.pravatar.cc/150?u=admin@example.com",
      department: "IT",
    },
    {
      id: "2",
      name: "John Doe",
      email: "john@example.com",
      role: "agent",
      avatar: "https://i.pravatar.cc/150?u=john@example.com",
      department: "Support",
    },
    {
      id: "3",
      name: "Jane Smith",
      email: "jane@example.com",
      role: "agent",
      avatar: "https://i.pravatar.cc/150?u=jane@example.com",
      department: "Development",
    },
    {
      id: "4",
      name: "Alice Johnson",
      email: "alice@example.com",
      role: "user",
      avatar: "https://i.pravatar.cc/150?u=alice@example.com",
    },
    {
      id: "5",
      name: "Bob Brown",
      email: "bob@example.com",
      role: "user",
      avatar: "https://i.pravatar.cc/150?u=bob@example.com",
    },
  ]
  
  export const departments: Department[] = [
    { id: "1", name: "IT" },
    { id: "2", name: "Support" },
    { id: "3", name: "Development" },
    { id: "4", name: "Sales" },
    { id: "5", name: "Marketing" },
  ]
  
  export const categories: Category[] = [
    { id: "1", name: "Technical Issue" },
    { id: "2", name: "Billing" },
    { id: "3", name: "Feature Request" },
    { id: "4", name: "Account" },
    { id: "5", name: "Other" },
  ]
  
  export const tickets: Ticket[] = [
    {
      id: "1",
      title: "Unable to access dashboard",
      description:
        "When trying to log in to the dashboard, I receive a 404 error. I've tried clearing my cache and using different browsers, but the issue persists.",
      priority: "high",
      status: "open",
      category: "Technical Issue",
      assignedTo: "2", // John Doe
      createdBy: "4", // Alice Johnson
      createdAt: "2023-06-15T10:00:00Z",
      updatedAt: "2023-06-15T10:00:00Z",
      dueDate: "2023-06-17T10:00:00Z",
      attachments: [
        {
          id: "a1",
          ticketId: "1",
          name: "error-screenshot.png",
          url: "/attachments/error-screenshot.png",
          size: 245000,
          type: "image/png",
          uploadedBy: "4",
          uploadedAt: "2023-06-15T10:00:00Z",
        },
      ],
      comments: [
        {
          id: "c1",
          ticketId: "1",
          userId: "2",
          userName: "John Doe",
          text: "I'll look into this right away. Can you provide your browser version?",
          createdAt: "2023-06-15T10:30:00Z",
        },
        {
          id: "c2",
          ticketId: "1",
          userId: "4",
          userName: "Alice Johnson",
          text: "I'm using Chrome version 114.0.5735.133",
          createdAt: "2023-06-15T10:45:00Z",
        },
      ],
      tags: ["login", "dashboard", "error"],
    },
    {
      id: "2",
      title: "Feature request: Dark mode",
      description:
        "It would be great if we could have a dark mode option for the application. This would help reduce eye strain when working late at night.",
      priority: "medium",
      status: "in-progress",
      category: "Feature Request",
      assignedTo: "3", // Jane Smith
      createdBy: "5", // Bob Brown
      createdAt: "2023-06-16T14:30:00Z",
      updatedAt: "2023-06-17T09:15:00Z",
      attachments: [],
      comments: [
        {
          id: "c3",
          ticketId: "2",
          userId: "3",
          userName: "Jane Smith",
          text: "Thanks for the suggestion! We're actually working on this feature already. I'll update you when we have a timeline for release.",
          createdAt: "2023-06-16T15:00:00Z",
        },
      ],
      tags: ["ui", "dark-mode", "enhancement"],
    },
    {
      id: "3",
      title: "Billing discrepancy on invoice #INV-2023-06-01",
      description:
        "I was charged $59.99 on my last invoice, but my plan should be $49.99/month. Please review and adjust accordingly.",
      priority: "high",
      status: "closed",
      category: "Billing",
      assignedTo: "2", // John Doe
      createdBy: "5", // Bob Brown
      createdAt: "2023-06-10T08:20:00Z",
      updatedAt: "2023-06-11T11:30:00Z",
      attachments: [
        {
          id: "a2",
          ticketId: "3",
          name: "invoice.pdf",
          url: "/attachments/invoice.pdf",
          size: 125000,
          type: "application/pdf",
          uploadedBy: "5",
          uploadedAt: "2023-06-10T08:20:00Z",
        },
      ],
      comments: [
        {
          id: "c4",
          ticketId: "3",
          userId: "2",
          userName: "John Doe",
          text: "I've reviewed your account and found the issue. You were charged for an add-on service that was activated on June 1st. I've removed it and issued a refund for the difference.",
          createdAt: "2023-06-10T10:15:00Z",
        },
        {
          id: "c5",
          ticketId: "3",
          userId: "5",
          userName: "Bob Brown",
          text: "Thank you for the quick resolution!",
          createdAt: "2023-06-11T09:30:00Z",
        },
      ],
      tags: ["billing", "invoice", "refund"],
    },
    {
      id: "4",
      title: "Need help setting up API integration",
      description:
        "I'm trying to integrate your API with our CRM system but getting authentication errors. I've followed the documentation but still having issues.",
      priority: "medium",
      status: "open",
      category: "Technical Issue",
      assignedTo: null,
      createdBy: "4", // Alice Johnson
      createdAt: "2023-06-18T16:45:00Z",
      updatedAt: "2023-06-18T16:45:00Z",
      attachments: [
        {
          id: "a3",
          ticketId: "4",
          name: "api-error-log.txt",
          url: "/attachments/api-error-log.txt",
          size: 3500,
          type: "text/plain",
          uploadedBy: "4",
          uploadedAt: "2023-06-18T16:45:00Z",
        },
      ],
      comments: [],
      tags: ["api", "integration", "authentication"],
    },
    {
      id: "5",
      title: "Application crashes when exporting large reports",
      description:
        "When I try to export a report with more than 1000 rows, the application crashes. This happens consistently on Chrome and Firefox.",
      priority: "high",
      status: "escalated",
      category: "Technical Issue",
      assignedTo: "3", // Jane Smith
      createdBy: "5", // Bob Brown
      createdAt: "2023-06-17T11:20:00Z",
      updatedAt: "2023-06-18T09:10:00Z",
      dueDate: "2023-06-19T17:00:00Z",
      attachments: [],
      comments: [
        {
          id: "c6",
          ticketId: "5",
          userId: "3",
          userName: "Jane Smith",
          text: "I've been able to reproduce this issue. It appears to be a memory allocation problem. I'm escalating this to our development team for immediate attention.",
          createdAt: "2023-06-17T14:30:00Z",
        },
        {
          id: "c7",
          ticketId: "5",
          userId: "1",
          userName: "Admin User",
          text: "Development team is working on a fix. We'll deploy a patch by end of day tomorrow.",
          createdAt: "2023-06-18T09:10:00Z",
        },
      ],
      tags: ["bug", "crash", "reports"],
    },
    {
      id: "6",
      title: "Request for additional user licenses",
      description: "Our team is growing and we need to add 5 more user licenses to our account. Please provide a quote.",
      priority: "low",
      status: "closed",
      category: "Account",
      assignedTo: "2", // John Doe
      createdBy: "4", // Alice Johnson
      createdAt: "2023-06-14T09:00:00Z",
      updatedAt: "2023-06-14T15:30:00Z",
      attachments: [],
      comments: [
        {
          id: "c8",
          ticketId: "6",
          userId: "2",
          userName: "John Doe",
          text: "I've sent a quote to your email for the additional licenses. Please let me know if you have any questions.",
          createdAt: "2023-06-14T10:15:00Z",
        },
        {
          id: "c9",
          ticketId: "6",
          userId: "4",
          userName: "Alice Johnson",
          text: "Quote received and approved. Please proceed with the addition.",
          createdAt: "2023-06-14T13:20:00Z",
        },
        {
          id: "c10",
          ticketId: "6",
          userId: "2",
          userName: "John Doe",
          text: "Licenses have been added to your account. You should see them available now.",
          createdAt: "2023-06-14T15:30:00Z",
        },
      ],
      tags: ["account", "licenses", "upgrade"],
    },
    {
      id: "7",
      title: "Login page loads slowly",
      description: "The login page takes about 10-15 seconds to load. This started happening after the latest update.",
      priority: "medium",
      status: "in-progress",
      category: "Technical Issue",
      assignedTo: "2", // John Doe
      createdBy: "5", // Bob Brown
      createdAt: "2023-06-19T08:30:00Z",
      updatedAt: "2023-06-19T10:45:00Z",
      attachments: [],
      comments: [
        {
          id: "c11",
          ticketId: "7",
          userId: "2",
          userName: "John Doe",
          text: "Thanks for reporting this. I'm investigating the issue now. Could you let me know your location and internet connection speed?",
          createdAt: "2023-06-19T09:15:00Z",
        },
        {
          id: "c12",
          ticketId: "7",
          userId: "5",
          userName: "Bob Brown",
          text: "I'm in New York City with a 300Mbps fiber connection. Other websites load quickly, it's just your login page that's slow.",
          createdAt: "2023-06-19T09:45:00Z",
        },
        {
          id: "c13",
          ticketId: "7",
          userId: "2",
          userName: "John Doe",
          text: "We've identified an issue with one of our CDN providers in the US East region. We're working on rerouting traffic. Should be resolved within the next hour.",
          createdAt: "2023-06-19T10:45:00Z",
        },
      ],
      tags: ["performance", "login", "slow"],
    },
    {
      id: "8",
      title: "Need to reset 2FA",
      description: "I got a new phone and need to reset my two-factor authentication. Please advise on the process.",
      priority: "medium",
      status: "open",
      category: "Account",
      assignedTo: null,
      createdBy: "4", // Alice Johnson
      createdAt: "2023-06-20T11:25:00Z",
      updatedAt: "2023-06-20T11:25:00Z",
      attachments: [],
      comments: [],
      tags: ["2fa", "security", "account"],
    },
    {
      id: "9",
      title: "Suggestion for improved reporting",
      description:
        "It would be helpful to have the ability to schedule reports to be automatically generated and emailed to stakeholders on a recurring basis.",
      priority: "low",
      status: "open",
      category: "Feature Request",
      assignedTo: null,
      createdBy: "5", // Bob Brown
      createdAt: "2023-06-19T16:50:00Z",
      updatedAt: "2023-06-19T16:50:00Z",
      attachments: [],
      comments: [],
      tags: ["reports", "automation", "feature"],
    },
    {
      id: "10",
      title: "Data import failed",
      description:
        "I tried to import our customer data CSV but received an error about invalid format. The file works fine in Excel.",
      priority: "high",
      status: "in-progress",
      category: "Technical Issue",
      assignedTo: "3", // Jane Smith
      createdBy: "4", // Alice Johnson
      createdAt: "2023-06-20T09:15:00Z",
      updatedAt: "2023-06-20T10:30:00Z",
      attachments: [
        {
          id: "a4",
          ticketId: "10",
          name: "customer-data-sample.csv",
          url: "/attachments/customer-data-sample.csv",
          size: 52000,
          type: "text/csv",
          uploadedBy: "4",
          uploadedAt: "2023-06-20T09:15:00Z",
        },
      ],
      comments: [
        {
          id: "c14",
          ticketId: "10",
          userId: "3",
          userName: "Jane Smith",
          text: "I've looked at your CSV file and noticed that it uses semicolons as delimiters instead of commas. Our system expects comma-delimited files. Could you resave the file with comma delimiters and try again?",
          createdAt: "2023-06-20T10:30:00Z",
        },
      ],
      tags: ["import", "data", "csv"],
    },
  ]
  
  // Resolution time metrics
  export const resolutionMetrics: ResolutionMetric[] = [
    { ticketId: "1", resolvedAt: "2023-06-16T15:30:00Z", responseTime: 30, resolutionTime: 29.5 },
    { ticketId: "2", resolvedAt: "2023-06-18T10:45:00Z", responseTime: 25, resolutionTime: 44.25 },
    { ticketId: "3", resolvedAt: "2023-06-11T11:30:00Z", responseTime: 120, resolutionTime: 27.16 },
    { ticketId: "5", resolvedAt: "2023-06-19T14:20:00Z", responseTime: 180, resolutionTime: 51.33 },
    { ticketId: "6", resolvedAt: "2023-06-14T15:30:00Z", responseTime: 75, resolutionTime: 6.5 },
    { ticketId: "10", resolvedAt: "2023-06-21T12:15:00Z", responseTime: 45, resolutionTime: 27 },
  ]
  
  // Daily metrics for the past 14 days
  export const dailyMetrics: DailyMetric[] = [
    { date: "2023-06-07", created: 4, resolved: 2, responseTime: 35 },
    { date: "2023-06-08", created: 7, resolved: 3, responseTime: 42 },
    { date: "2023-06-09", created: 5, resolved: 6, responseTime: 28 },
    { date: "2023-06-10", created: 3, resolved: 4, responseTime: 31 },
    { date: "2023-06-11", created: 8, resolved: 5, responseTime: 45 },
    { date: "2023-06-12", created: 6, resolved: 7, responseTime: 33 },
    { date: "2023-06-13", created: 9, resolved: 4, responseTime: 38 },
    { date: "2023-06-14", created: 5, resolved: 8, responseTime: 29 },
    { date: "2023-06-15", created: 7, resolved: 6, responseTime: 36 },
    { date: "2023-06-16", created: 8, resolved: 7, responseTime: 42 },
    { date: "2023-06-17", created: 10, resolved: 9, responseTime: 27 },
    { date: "2023-06-18", created: 6, resolved: 8, responseTime: 34 },
    { date: "2023-06-19", created: 4, resolved: 5, responseTime: 30 },
    { date: "2023-06-20", created: 9, resolved: 7, responseTime: 38 },
  ]
  
  // Team performance metrics
  export const teamPerformance = [
    {
      agentId: "1", // Admin User
      metrics: {
        assigned: 12,
        resolved: 9,
        open: 3,
        avgResponseTime: 23, // minutes
        avgResolutionTime: 18.5, // hours
        satisfaction: 4.7, // out of 5
      },
    },
    {
      agentId: "2", // John Doe
      metrics: {
        assigned: 25,
        resolved: 19,
        open: 6,
        avgResponseTime: 31, // minutes
        avgResolutionTime: 24.2, // hours
        satisfaction: 4.5, // out of 5
      },
    },
    {
      agentId: "3", // Jane Smith
      metrics: {
        assigned: 18,
        resolved: 14,
        open: 4,
        avgResponseTime: 18, // minutes
        avgResolutionTime: 22.8, // hours
        satisfaction: 4.8, // out of 5
      },
    },
  ]
  
  // Resolution rate over time (percentage resolved within SLA)
  export const resolutionRateData = [
    { date: "2023-06-07", rate: 82 },
    { date: "2023-06-08", rate: 78 },
    { date: "2023-06-09", rate: 85 },
    { date: "2023-06-10", rate: 90 },
    { date: "2023-06-11", rate: 72 },
    { date: "2023-06-12", rate: 86 },
    { date: "2023-06-13", rate: 91 },
    { date: "2023-06-14", rate: 88 },
    { date: "2023-06-15", rate: 76 },
    { date: "2023-06-16", rate: 83 },
    { date: "2023-06-17", rate: 89 },
    { date: "2023-06-18", rate: 92 },
    { date: "2023-06-19", rate: 85 },
    { date: "2023-06-20", rate: 87 },
  ]
  
  // Helper functions to work with the data
  export function getUserById(id: string): User | undefined {
    return users.find((user) => user.id === id)
  }
  
  export function getUserName(id: string): string {
    const user = getUserById(id)
    return user ? user.name : "Unknown User"
  }
  
  export function getTicketsByUserId(userId: string): Ticket[] {
    return tickets.filter((ticket) => ticket.createdBy === userId || ticket.assignedTo === userId)
  }
  
  export function getTicketsByStatus(status: string): Ticket[] {
    return tickets.filter((ticket) => ticket.status === status)
  }
  
  export function getTicketsByPriority(priority: string): Ticket[] {
    return tickets.filter((ticket) => ticket.priority === priority)
  }
  
  export function getTicketsByCategory(category: string): Ticket[] {
    return tickets.filter((ticket) => ticket.category === category)
  }
  
  export function getRecentTickets(limit = 5): Ticket[] {
    return [...tickets].sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()).slice(0, limit)
  }
  
  export function getRecentlyResolvedTickets(limit = 5): Ticket[] {
    return tickets
      .filter((ticket) => ticket.status === "closed")
      .sort((a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime())
      .slice(0, limit)
  }
  
  // Get average response time in minutes for all tickets
  export function getAverageResponseTime(): number {
    const total = resolutionMetrics.reduce((sum, metric) => sum + metric.responseTime, 0)
    return resolutionMetrics.length > 0 ? Math.round(total / resolutionMetrics.length) : 0
  }
  
  // Get average resolution time in hours for all tickets
  export function getAverageResolutionTime(): number {
    const total = resolutionMetrics.reduce((sum, metric) => sum + metric.resolutionTime, 0)
    const avg = resolutionMetrics.length > 0 ? total / resolutionMetrics.length : 0
    return Number.parseFloat(avg.toFixed(1))
  }
  
  // Get metrics for specific date range
  export function getMetricsForDateRange(startDate: Date, endDate: Date) {
    const filteredTickets = tickets.filter((ticket) => {
      const ticketDate = new Date(ticket.createdAt)
      return ticketDate >= startDate && ticketDate <= endDate
    })
  
    const filteredMetrics = dailyMetrics.filter((metric) => {
      const metricDate = new Date(metric.date)
      return metricDate >= startDate && metricDate <= endDate
    })
  
    return {
      tickets: filteredTickets,
      metrics: filteredMetrics,
      totalCreated: filteredMetrics.reduce((sum, day) => sum + day.created, 0),
      totalResolved: filteredMetrics.reduce((sum, day) => sum + day.resolved, 0),
      avgResponseTime: filteredMetrics.reduce((sum, day) => sum + day.responseTime, 0) / filteredMetrics.length,
    }
  }
  
  // Get performance metrics for a specific agent
  export function getAgentPerformance(agentId: string) {
    return teamPerformance.find((agent) => agent.agentId === agentId)?.metrics || null
  }
  
  export function getTickets(): Ticket[] {
    return tickets
  }
  
  