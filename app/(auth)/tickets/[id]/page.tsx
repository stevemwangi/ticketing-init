import { notFound } from "next/navigation"
import { format } from "date-fns"
import { getTicketById } from "../../../actions"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Paperclip, Forward, ArrowUpRight } from "lucide-react"

export default async function TicketPage({ params }: { params: { id: string } }) {
  const ticket = await getTicketById(params.id)

  if (!ticket) {
    notFound()
  }

  const priorityColors = {
    low: "bg-green-500/10 text-green-500 border-green-500/20",
    medium: "bg-yellow-500/10 text-yellow-500 border-yellow-500/20",
    high: "bg-red-500/10 text-red-500 border-red-500/20",
  }

  const activityLog = [
    { user: "John Doe", action: "Created ticket", time: "2023-06-20T10:30:00Z" },
    { user: "Jane Smith", action: "Updated priority to High", time: "2023-06-21T14:15:00Z" },
    { user: "Alice Johnson", action: "Assigned to Bob Brown", time: "2023-06-22T09:45:00Z" },
  ]

  return (
    <div className="container mx-auto p-6">
      <Card className="w-full max-w-3xl mx-auto backdrop-blur-md bg-white/10 border border-white/20 shadow-lg rounded-2xl overflow-hidden">
        <CardHeader>
          <div className="flex justify-between items-start">
            <div>
              <CardTitle className="text-2xl text-gray-800">{ticket.title}</CardTitle>
              <CardDescription className="text-gray-600">Ticket ID: {ticket.id}</CardDescription>
            </div>
            <Badge className={`${priorityColors[ticket.priority]} px-3 py-1 text-sm font-medium rounded-full`}>
              {ticket.priority.charAt(0).toUpperCase() + ticket.priority.slice(1)}
            </Badge>
          </div>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-white/5 p-4 rounded-xl backdrop-blur-sm">
              <p className="text-sm font-medium text-gray-500">Created By</p>
              <p className="text-gray-700">{ticket.createdBy}</p>
            </div>
            <div className="bg-white/5 p-4 rounded-xl backdrop-blur-sm">
              <p className="text-sm font-medium text-gray-500">Assigned To</p>
              <p className="text-gray-700">{ticket.assignedTo || "Unassigned"}</p>
            </div>
            <div className="bg-white/5 p-4 rounded-xl backdrop-blur-sm">
              <p className="text-sm font-medium text-gray-500">Created On</p>
              <p className="text-gray-700">{format(new Date(ticket.createdAt), "PPP")}</p>
            </div>
            <div className="bg-white/5 p-4 rounded-xl backdrop-blur-sm">
              <p className="text-sm font-medium text-gray-500">Status</p>
              <p className="text-gray-700">{ticket.status}</p>
            </div>
          </div>
          <div className="bg-white/5 p-4 rounded-xl backdrop-blur-sm">
            <p className="text-sm font-medium text-gray-500 mb-2">Description</p>
            <p className="text-gray-700">{ticket.description}</p>
          </div>
          <div className="bg-white/5 p-4 rounded-xl backdrop-blur-sm">
            <p className="text-sm font-medium text-gray-500 mb-2">Attachments</p>
            {ticket.attachments && ticket.attachments.length > 0 ? (
              <ul className="space-y-2">
                {ticket.attachments.map((attachment, index) => (
                  <li key={index} className="flex items-center">
                    <Paperclip className="h-4 w-4 mr-2 text-gray-500" />
                    <a href={attachment.url} className="text-blue-500 hover:text-blue-600 transition-colors">
                      {attachment.name}
                    </a>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-gray-500 italic">No attachments</p>
            )}
          </div>
          <div className="bg-white/5 p-4 rounded-xl backdrop-blur-sm">
            <p className="text-sm font-medium text-gray-500 mb-2">Activity Log</p>
            <ul className="space-y-2">
              {activityLog.map((activity, index) => (
                <li key={index} className="bg-white/10 p-3 rounded-lg text-sm backdrop-blur-sm">
                  <span className="font-medium text-gray-700">{activity.user}</span>{" "}
                  <span className="text-gray-600">{activity.action}</span>{" "}
                  <span className="text-gray-500">- {format(new Date(activity.time), "PPp")}</span>
                </li>
              ))}
            </ul>
          </div>
        </CardContent>
        <CardFooter className="flex justify-between bg-gray-50/10 backdrop-blur-sm">
          <div className="space-x-2">
            <Button variant="outline" className="bg-white/50 hover:bg-white/80 transition-colors">
              Edit Ticket
            </Button>
            <Button className="bg-orange-500/80 hover:bg-orange-500 text-white transition-colors">Close Ticket</Button>
          </div>
          <div className="space-x-2">
            <Button variant="outline" className="bg-white/50 hover:bg-white/80 transition-colors flex items-center">
              <Forward className="h-4 w-4 mr-2" />
              Forward
            </Button>
            <Button variant="outline" className="bg-white/50 hover:bg-white/80 transition-colors flex items-center">
              <ArrowUpRight className="h-4 w-4 mr-2" />
              Escalate
            </Button>
          </div>
        </CardFooter>
      </Card>
    </div>
  )
}

