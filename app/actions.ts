"use server"

import { revalidatePath } from "next/cache"
import { tickets, users, getUserById, type Ticket, type Comment, type Attachment } from "@/lib/data"

// Local copy of tickets that we can modify
let localTickets = [...tickets]

/**
 * Retrieves all tickets from the static data
 *
 * @returns {Array} Array of ticket objects
 */
export async function getTickets() {
  // In a real application, this would query a database
  return localTickets
}

/**
 * Retrieves a specific ticket by its ID
 *
 * @param {string} id - The ID of the ticket to retrieve
 * @returns {Object|null} The ticket object if found, null otherwise
 */
export async function getTicketById(id: string) {
  // Find the ticket with the matching ID
  return localTickets.find((ticket) => ticket.id === id) || null
}

/**
 * Retrieves all team members for ticket assignment
 *
 * @returns {Array} Array of team member objects
 */
export async function getTeamMembers() {
  // Return only users who are agents or admins
  return users.filter((user) => user.role === "agent" || user.role === "admin")
}

/**
 * Creates a new ticket in the system
 *
 * @param {FormData} formData - Form data containing ticket details
 * @returns {Object} Object containing success status and the created ticket
 */
export async function createTicket(formData: FormData) {
  // Extract ticket information from the form data
  const title = formData.get("title") as string
  const description = formData.get("description") as string
  const priority = formData.get("priority") as "low" | "medium" | "high"
  const category = (formData.get("category") as string) || "Technical Issue" // Default to technical if not provided
  const currentUserId = "4" // Hardcoded for now, in a real app would come from auth context

  // Create a new ticket object with a unique ID
  const newTicket: Ticket = {
    id: (localTickets.length + 1).toString(), // Generate a simple ID (in a real app, use UUID or database-generated ID)
    title,
    description,
    priority,
    category,
    status: "open", // New tickets are always created with "open" status
    assignedTo: null, // New tickets are unassigned by default
    createdBy: currentUserId, // In a real app, this would come from the auth context
    createdAt: new Date().toISOString(), // Current timestamp
    updatedAt: new Date().toISOString(),
    attachments: [], // Empty attachments array
    comments: [], // Empty comments array
    tags: [],
  }

  // Add the new ticket to the beginning of the tickets array
  localTickets.unshift(newTicket)

  // Revalidate the tickets page to reflect the changes
  revalidatePath("/tickets")
  revalidatePath("/dashboard")

  // Return success status and the created ticket
  return { success: true, ticket: newTicket }
}

/**
 * Updates an existing ticket with new information
 *
 * @param {FormData} data - Form data containing updated ticket details
 * @returns {Object} Object containing success message
 */
export async function updateTicket(data: FormData) {
  // Extract ticket information from the form data
  const id = data.get("id") as string
  const title = data.get("title") as string
  const description = data.get("description") as string
  const priority = data.get("priority") as "low" | "medium" | "high"
  const status = data.get("status") as "open" | "in-progress" | "closed" | "escalated"
  const category = data.get("category") as string
  const assignedTo = (data.get("assignedTo") as string) || null

  // Update the ticket in our tickets array
  localTickets = localTickets.map((ticket) =>
    ticket.id === id
      ? {
          ...ticket,
          title,
          description,
          priority,
          status,
          category,
          assignedTo,
          updatedAt: new Date().toISOString(),
        }
      : ticket,
  )

  // Revalidate multiple paths to ensure UI is updated everywhere
  revalidatePath("/tickets") // Update the tickets list
  revalidatePath("/dashboard") // Update dashboard stats and recently closed tickets
  revalidatePath(`/tickets/${id}`) // Update the individual ticket page

  return { message: "Ticket updated successfully" }
}

/**
 * Deletes a ticket from the system
 *
 * @param {string} id - The ID of the ticket to delete
 * @returns {Object} Object containing success message
 */
export async function deleteTicket(id: string) {
  // Remove the ticket with the matching ID
  localTickets = localTickets.filter((ticket) => ticket.id !== id)

  // Revalidate the tickets page to reflect the changes
  revalidatePath("/tickets")
  revalidatePath("/dashboard")

  return { message: "Ticket deleted successfully" }
}

/**
 * Escalates a ticket by changing its status to "escalated",
 * setting priority to "high", and assigning it to a team member
 *
 * @param {string} id - The ID of the ticket to escalate
 * @param {string} assigneeId - The ID of the team member to assign the ticket to
 * @returns {Object} Object containing success message
 */
export async function escalateTicket(id: string, assigneeId: string) {
  // Update the ticket with escalation information
  localTickets = localTickets.map((ticket) =>
    ticket.id === id
      ? {
          ...ticket,
          status: "escalated",
          priority: "high",
          assignedTo: assigneeId,
          updatedAt: new Date().toISOString(),
        }
      : ticket,
  )

  // Revalidate the tickets page to reflect the changes
  revalidatePath("/tickets")
  revalidatePath("/dashboard")
  revalidatePath(`/tickets/${id}`)

  return { message: "Ticket escalated successfully" }
}

/**
 * Adds a comment to a specific ticket
 *
 * @param {string} id - The ID of the ticket to add the comment to
 * @param {string} text - The comment text
 * @param {string} userId - The ID of the user adding the comment
 * @returns {Object} Object containing success status and message
 */
export async function addComment(id: string, text: string, userId: string) {
  // Find the ticket to add the comment to
  const ticketIndex = localTickets.findIndex((t) => t.id === id)

  if (ticketIndex !== -1) {
    const ticket = localTickets[ticketIndex]
    const user = getUserById(userId)

    if (!user) {
      return { success: false, message: "User not found" }
    }

    // Create the new comment
    const newComment: Comment = {
      id: Date.now().toString(), // Generate a simple ID based on timestamp
      ticketId: id,
      userId,
      userName: user.name,
      text,
      createdAt: new Date().toISOString(), // Current timestamp
    }

    // Add the comment to the ticket
    const updatedTicket = {
      ...ticket,
      comments: [...ticket.comments, newComment],
      updatedAt: new Date().toISOString(),
    }

    // Update the ticket in the array
    localTickets[ticketIndex] = updatedTicket

    // Revalidate the ticket page to reflect the changes
    revalidatePath(`/tickets/${id}`)

    return { success: true, comment: newComment }
  }

  // Return error if ticket not found
  return { success: false, message: "Ticket not found" }
}

/**
 * Adds an attachment to a specific ticket
 *
 * @param {string} ticketId - The ID of the ticket to add the attachment to
 * @param {Object} file - The file object
 * @param {string} userId - The ID of the user adding the attachment
 * @returns {Object} Object containing success status and message
 */
export async function addAttachment(ticketId: string, file: any, userId: string) {
  // In a real app, this would upload the file to storage
  // For now, we'll just simulate adding the attachment metadata

  const ticketIndex = localTickets.findIndex((t) => t.id === ticketId)

  if (ticketIndex !== -1) {
    const ticket = localTickets[ticketIndex]

    // Create the new attachment
    const newAttachment: Attachment = {
      id: Date.now().toString(),
      ticketId,
      name: file.name,
      url: `/attachments/${file.name}`, // Simulated URL
      size: file.size,
      type: file.type,
      uploadedBy: userId,
      uploadedAt: new Date().toISOString(),
    }

    // Add the attachment to the ticket
    const updatedTicket = {
      ...ticket,
      attachments: [...ticket.attachments, newAttachment],
      updatedAt: new Date().toISOString(),
    }

    // Update the ticket in the array
    localTickets[ticketIndex] = updatedTicket

    // Revalidate the ticket page to reflect the changes
    revalidatePath(`/tickets/${ticketId}`)

    return { success: true, attachment: newAttachment }
  }

  return { success: false, message: "Ticket not found" }
}

/**
 * Gets tickets assigned to a specific user
 *
 * @param {string} userId - The ID of the user
 * @returns {Array} Array of ticket objects
 */
export async function getAssignedTickets(userId: string) {
  return localTickets.filter((ticket) => ticket.assignedTo === userId)
}

/**
 * Gets tickets created by a specific user
 *
 * @param {string} userId - The ID of the user
 * @returns {Array} Array of ticket objects
 */
export async function getCreatedTickets(userId: string) {
  return localTickets.filter((ticket) => ticket.createdBy === userId)
}

/**
 * Gets all tickets related to a specific user (created or assigned)
 *
 * @param {string} userId - The ID of the user
 * @returns {Array} Array of ticket objects
 */
export async function getUserTickets(userId: string) {
  return localTickets.filter((ticket) => ticket.createdBy === userId || ticket.assignedTo === userId)
}

