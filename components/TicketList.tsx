"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { escalateTicket, getTeamMembers } from "@/app/actions"
import { Badge } from "@/components/ui/badge"
import { format } from "date-fns"

export function TicketList({ tickets }) {
  const [teamMembers, setTeamMembers] = useState([])
  const [selectedTicket, setSelectedTicket] = useState(null)
  const [escalatingTicket, setEscalatingTicket] = useState(null)

  useEffect(() => {
    const fetchTeamMembers = async () => {
      const members = await getTeamMembers()
      setTeamMembers(members)
    }
    fetchTeamMembers()
  }, [])

  const handleEscalate = async (ticketId: string, assigneeId: string) => {
    await escalateTicket(ticketId, assigneeId)
    setEscalatingTicket(null)
  }

  const getPriorityColor = (priority) => {
    const colors = {
      low: "bg-green-500/10 text-green-500 border-green-500/20",
      medium: "bg-yellow-500/10 text-yellow-500 border-yellow-500/20",
      high: "bg-red-500/10 text-red-500 border-red-500/20",
    }
    return colors[priority] || colors.medium
  }

  return (
    <div className="flex flex-col space-y-4">
      {tickets.map((ticket: any) => (
        <div key={ticket.id} className="transform transition-all duration-300 hover:translate-x-1">
          <Card className="w-full backdrop-blur-md bg-white/10 border border-white/20 shadow-lg rounded-2xl overflow-hidden">
            <CardHeader>
              <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4">
                <div className="space-y-1">
                  <CardTitle className="text-lg font-semibold text-gray-800">{ticket.title}</CardTitle>
                  <CardDescription className="text-sm text-gray-600">
                    Created {format(new Date(ticket.createdAt), "PPp")}
                  </CardDescription>
                </div>
                <div className="flex items-center gap-2">
                  <Badge className={`${getPriorityColor(ticket.priority)} px-2 py-1 text-xs font-medium rounded-full`}>
                    {ticket.priority.charAt(0).toUpperCase() + ticket.priority.slice(1)}
                  </Badge>
                  <Badge className="bg-gray-100 text-gray-600 px-2 py-1 text-xs font-medium rounded-full">
                    #{ticket.id}
                  </Badge>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <p className="text-sm text-gray-600 line-clamp-2">{ticket.description}</p>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <p className="text-gray-500">Status</p>
                    <p className="font-medium text-gray-700">{ticket.status}</p>
                  </div>
                  <div>
                    <p className="text-gray-500">Assigned To</p>
                    <p className="font-medium text-gray-700">{ticket.assignedTo || "Unassigned"}</p>
                  </div>
                </div>
              </div>
            </CardContent>
            <CardFooter className="flex flex-wrap justify-between gap-2 bg-gray-50/50">
              <Link href={`/tickets/${ticket.id}`} passHref>
                <Button variant="outline" className="bg-white/50 hover:bg-white/80 transition-colors">
                  View Details
                </Button>
              </Link>
              <div className="flex gap-2">
                <Dialog>
                  <DialogTrigger asChild>
                    <Button
                      variant="outline"
                      className="bg-white/50 hover:bg-white/80 transition-colors"
                      onClick={() => setSelectedTicket(ticket)}
                    >
                      Edit
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="backdrop-blur-md bg-white/90">
                    <DialogHeader>
                      <DialogTitle>Edit Ticket</DialogTitle>
                      <DialogDescription>Update the ticket details below.</DialogDescription>
                    </DialogHeader>
                    {/* Placeholder for TicketForm component */}
                    <div className="p-4">Edit form would go here</div>
                  </DialogContent>
                </Dialog>
                <Dialog>
                  <DialogTrigger asChild>
                    <Button
                      className="bg-orange-500/80 hover:bg-orange-500 text-white transition-colors"
                      disabled={ticket.status === "escalated"}
                      onClick={() => setEscalatingTicket(ticket)}
                    >
                      Escalate
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="backdrop-blur-md bg-white/90">
                    <DialogHeader>
                      <DialogTitle>Escalate Ticket</DialogTitle>
                      <DialogDescription>Select a team member to escalate this ticket to.</DialogDescription>
                    </DialogHeader>
                    {escalatingTicket && (
                      <Select onValueChange={(value) => handleEscalate(escalatingTicket.id, value)}>
                        <SelectTrigger className="bg-white/50">
                          <SelectValue placeholder="Select Team Member" />
                        </SelectTrigger>
                        <SelectContent>
                          {teamMembers.map((member: any) => (
                            <SelectItem key={member.id} value={member.id}>
                              {member.name}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    )}
                  </DialogContent>
                </Dialog>
              </div>
            </CardFooter>
          </Card>
        </div>
      ))}
    </div>
  )
}

