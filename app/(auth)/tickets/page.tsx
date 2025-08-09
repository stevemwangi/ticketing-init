"use client";

import { useAuth } from "@/contexts/AuthContext";
import { useEffect, useState } from "react";
import { getTickets } from "@/app/actions"; 
import { Button } from "@/components/ui/button";
import { CreateTicketModal } from "@/components/CreateTicketModal";
import { Filter, Plus, Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { TicketList } from "@/components/TicketList";


export default function TicketsPage(){
  const [tickets, setTickets] = useState([])
  const [filteredTickets, setFilteredTickets] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [searchQuery, setSearchQuery]  = useState("")
  const [statusFilter, setStatusFilter] = useState("all")
  const [priorityFilter, setPriorityFilter] = useState("all")

  const { user } = useAuth()

  useEffect(() => {
    const fetchTickets = async () => {
      setIsLoading(true)
      const fetchedTickets = await getTickets();
      setTickets(fetchedTickets);
      setFilteredTickets(fetchedTickets)
      setIsLoading(false)
    }
    fetchTickets()    
}, []);

useEffect(() => {
  let result = [...tickets]
  /** Search Filtering the tickets 
   * across various criteria
  */
    if(searchQuery){
      result=result.filter(
        (ticket) =>
          ticket.title.toLowerCase().includes
          (searchQuery.toLowerCase()) ||
        ticket.description.toLowerCase().
        includes(searchQuery.toLowerCase())      
      )
    }
    if(statusFilter !== "all"){
      result = result.filter((ticket)=>ticket.status === statusFilter)
    }
    if(priorityFilter !== "all") {
      result = result.filter((ticket)=> tickets.priority === priorityFilter)
    }
    setFilteredTickets(result) /** 
    This maps the results as the filtered results 
    */
}, [searchQuery, statusFilter, priorityFilter, tickets])

/** Dependencies passed over the fxns */

const handleTicketCreated = async () => {
  const updatedTickets = await getTickets();
  setTickets(updatedTickets);
}
return (   
  <div className="p-6 max-w-5xl mx-auto">
  <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6">
    <div>
      <h1 className="text-3xl font-bold">Tickets</h1>
      <p className="text-gray-600">Manage and track your support tickets</p>
    </div>
    <div className="mt-4 md:mt-0">
      <CreateTicketModal onTicketCreated={handleTicketCreated} />
    </div>
  </div>

  <div className="bg-white rounded-lg shadow-md p-4 mb-6">
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      <div className="relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
        <Input
          placeholder="Search tickets..."
          className="pl-10"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </div>
      <div className="flex items-center gap-2">
        <Filter size={18} className="text-gray-400" />
        <Select value={statusFilter} onValueChange={setStatusFilter}>
          <SelectTrigger className="w-full">
            <SelectValue placeholder="Filter by status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Statuses</SelectItem>
            <SelectItem value="open">Open</SelectItem>
            <SelectItem value="in-progress">In Progress</SelectItem>
            <SelectItem value="closed">Closed</SelectItem>
            <SelectItem value="escalated">Escalated</SelectItem>
          </SelectContent>
        </Select>
      </div>
      <div>
        <Select value={priorityFilter} onValueChange={setPriorityFilter}>
          <SelectTrigger className="w-full">
            <SelectValue placeholder="Filter by priority" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Priorities</SelectItem>
            <SelectItem value="low">Low</SelectItem>
            <SelectItem value="medium">Medium</SelectItem>
            <SelectItem value="high">High</SelectItem>
          </SelectContent>
        </Select>
      </div>
    </div>
  </div>

  {isLoading ? (
    <div className="flex justify-center items-center h-64">
      <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-orange-500"></div>
    </div>
  ) : filteredTickets.length > 0 ? (
    <TicketList tickets={filteredTickets} onTicketUpdated={handleTicketCreated} />
  ) : (
    <div className="bg-white rounded-lg shadow-md p-8 text-center">
      <div className="mx-auto w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mb-4">
        <Search className="h-8 w-8 text-gray-400" />
      </div>
      <h3 className="text-lg font-medium text-gray-900 mb-1">No tickets found</h3>
      <p className="text-gray-500 mb-4">
        {searchQuery || statusFilter !== "all" || priorityFilter !== "all"
          ? "Try adjusting your filters to find what you're looking for."
          : "Create your first ticket to get started."}
      </p>
      <CreateTicketModal
        onTicketCreated={handleTicketCreated}
        trigger={
          <Button className="bg-orange-500 hover:bg-orange-600 text-white">
            <Plus className="mr-2 h-4 w-4" />
            Create New Ticket
          </Button>
        }
      />
    </div>
  )}
</div>
)
}
