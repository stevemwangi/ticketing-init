'use client'

import { useState, useEffect } from 'react'
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { createTicket, updateTicket, getTeamMembers } from '@/app/actions'

export function TicketForm({ ticket, onSuccess }: { ticket?: any, onSuccess: () => void }) {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [teamMembers, setTeamMembers] = useState([])

  useEffect(() => {
    const fetchTeamMembers = async () => {
      const members = await getTeamMembers()
      setTeamMembers(members)
    }
    fetchTeamMembers()
  }, [])

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsSubmitting(true)
    const formData = new FormData(e.currentTarget)
    if (ticket) {
      await updateTicket(formData)
    } else {
      await createTicket(formData)
    }
    setIsSubmitting(false)
    onSuccess()
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {ticket && <Input type="hidden" name="id" value={ticket.id} />}
      <Input type="text" name="title" placeholder="Ticket Title" defaultValue={ticket?.title} required />
      <Textarea name="description" placeholder="Ticket Description" defaultValue={ticket?.description} required />
      <Select name="priority" defaultValue={ticket?.priority || 'low'}>
        <SelectTrigger>
          <SelectValue placeholder="Select Priority" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="low">Low</SelectItem>
          <SelectItem value="medium">Medium</SelectItem>
          <SelectItem value="high">High</SelectItem>
        </SelectContent>
      </Select>
      {ticket && (
        <>
          <Select name="status" defaultValue={ticket.status}>
            <SelectTrigger>
              <SelectValue placeholder="Select Status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="open">Open</SelectItem>
              <SelectItem value="in-progress">In Progress</SelectItem>
              <SelectItem value="closed">Closed</SelectItem>
              <SelectItem value="escalated">Escalated</SelectItem>
            </SelectContent>
          </Select>
          <Select name="assignedTo" defaultValue={ticket.assignedTo || ''}>
            <SelectTrigger>
              <SelectValue placeholder="Assign To" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="">Unassigned</SelectItem>
              {teamMembers.map((member: any) => (
                <SelectItem key={member.id} value={member.id}>{member.name}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </>
      )}
      <Button type="submit" disabled={isSubmitting}>
        {isSubmitting ? 'Submitting...' : ticket ? 'Update Ticket' : 'Create Ticket'}
      </Button>
    </form>
  )
}

