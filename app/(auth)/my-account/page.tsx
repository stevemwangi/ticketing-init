"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { useAuth } from "@/contexts/AuthContext"
import { useToast } from "@/hooks/use-toast"
import { format, subDays } from "date-fns"
import { User, Mail, Phone, MapPin, Calendar, Shield, Bell, Key } from "lucide-react"

export default function MyAccountPage() {
  const { user } = useAuth()
  const { toast } = useToast()
  const [profileForm, setProfileForm] = useState({
    name: user?.name || "Admin",
    email: user?.email || "sttevemwangi@gmail.com",
    phone: "+254710204993",
    location: "Nairobi, NB",
    bio: "System administrator with expertise in technical support and customer service.",
  })

  const handleProfileChange = (e) => {
    const { name, value } = e.target
    setProfileForm((prev) => ({ ...prev, [name]: value }))
  }

  const handleProfileSubmit = (e) => {
    e.preventDefault()
    toast({
      title: "Profile Updated",
      description: "Your profile information has been updated successfully.",
    })
  }

  return (
    <div className="container mx-auto p-6">
      <div className="mb-6">
        <h1 className="text-3xl font-bold">My Account</h1>
        <p className="text-gray-600 dark:text-gray-400">Manage your account details and preferences</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-1">
          <Card>
            <CardContent className="pt-6">
              <div className="flex flex-col items-center text-center">
                <Avatar className="h-24 w-24 mb-4">
                  <AvatarImage
                    src={user?.avatar || "https://i.pravatar.cc/150?u=admin@example.com"}
                    alt={user?.name || "User"}
                  />
                  <AvatarFallback>{user?.name?.charAt(0) || "U"}</AvatarFallback>
                </Avatar>
                <h2 className="text-xl font-bold">{user?.name || "Admin User"}</h2>
                <p className="text-gray-500 dark:text-gray-400">{user?.email || "admin@example.com"}</p>
                <Badge className="mt-2 bg-orange-100 text-orange-800 hover:bg-orange-200 dark:bg-orange-900 dark:text-orange-300">
                  {user?.role || "Administrator"}
                </Badge>

                <div className="w-full mt-6 space-y-2">
                  <div className="flex items-center p-2 rounded-md hover:bg-gray-100 dark:hover:bg-gray-800">
                    <Mail className="h-4 w-4 mr-3 text-gray-500" />
                    <span className="text-sm">{user?.email || "admin@example.com"}</span>
                  </div>
                  <div className="flex items-center p-2 rounded-md hover:bg-gray-100 dark:hover:bg-gray-800">
                    <Phone className="h-4 w-4 mr-3 text-gray-500" />
                    <span className="text-sm">+1 (555) 123-4567</span>
                  </div>
                  <div className="flex items-center p-2 rounded-md hover:bg-gray-100 dark:hover:bg-gray-800">
                    <MapPin className="h-4 w-4 mr-3 text-gray-500" />
                    <span className="text-sm">New York, NY</span>
                  </div>
                  <div className="flex items-center p-2 rounded-md hover:bg-gray-100 dark:hover:bg-gray-800">
                    <Calendar className="h-4 w-4 mr-3 text-gray-500" />
                    <span className="text-sm">Joined {format(new Date("2023-01-15"), "MMMM yyyy")}</span>
                  </div>
                  <div className="flex items-center p-2 rounded-md hover:bg-gray-100 dark:hover:bg-gray-800">
                    <Shield className="h-4 w-4 mr-3 text-gray-500" />
                    <span className="text-sm">Role: {user?.role || "Administrator"}</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="mt-6">
            <CardHeader>
              <CardTitle>Account Status</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <div className="w-2 h-2 bg-green-500 rounded-full mr-2"></div>
                    <span className="text-sm font-medium">Active</span>
                  </div>
                  <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">
                    Verified
                  </Badge>
                </div>

                <div className="space-y-2">
                  <div className="text-sm text-gray-500">Last login</div>
                  <div className="text-sm">Today at {format(new Date(), "h:mm a")}</div>
                </div>

                <div className="space-y-2">
                  <div className="text-sm text-gray-500">Two-factor authentication</div>
                  <div className="text-sm text-orange-500">Not enabled</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="lg:col-span-2">
          <Tabs defaultValue="profile" className="space-y-4">
            <TabsList>
              <TabsTrigger value="profile">Profile</TabsTrigger>
              <TabsTrigger value="security">Security</TabsTrigger>
              <TabsTrigger value="notifications">Notifications</TabsTrigger>
              <TabsTrigger value="activity">Activity</TabsTrigger>
            </TabsList>

            <TabsContent value="profile">
              <Card>
                <CardHeader>
                  <CardTitle>Profile Information</CardTitle>
                  <CardDescription>Update your personal information</CardDescription>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleProfileSubmit} className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <label htmlFor="name" className="text-sm font-medium">
                          Full Name
                        </label>
                        <div className="relative">
                          <User className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500 h-4 w-4" />
                          <Input
                            id="name"
                            name="name"
                            value={profileForm.name}
                            onChange={handleProfileChange}
                            className="pl-10"
                          />
                        </div>
                      </div>
                      <div className="space-y-2">
                        <label htmlFor="email" className="text-sm font-medium">
                          Email Address
                        </label>
                        <div className="relative">
                          <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500 h-4 w-4" />
                          <Input
                            id="email"
                            name="email"
                            type="email"
                            value={profileForm.email}
                            onChange={handleProfileChange}
                            className="pl-10"
                          />
                        </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <label htmlFor="phone" className="text-sm font-medium">
                          Phone Number
                        </label>
                        <div className="relative">
                          <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500 h-4 w-4" />
                          <Input
                            id="phone"
                            name="phone"
                            value={profileForm.phone}
                            onChange={handleProfileChange}
                            className="pl-10"
                          />
                        </div>
                      </div>
                      <div className="space-y-2">
                        <label htmlFor="location" className="text-sm font-medium">
                          Location
                        </label>
                        <div className="relative">
                          <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500 h-4 w-4" />
                          <Input
                            id="location"
                            name="location"
                            value={profileForm.location}
                            onChange={handleProfileChange}
                            className="pl-10"
                          />
                        </div>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label htmlFor="bio" className="text-sm font-medium">
                        Bio
                      </label>
                      <Textarea id="bio" name="bio" value={profileForm.bio} onChange={handleProfileChange} rows={4} />
                    </div>

                    <div className="flex justify-end">
                      <Button type="submit" className="bg-orange-500 hover:bg-orange-600 text-white">
                        Save Changes
                      </Button>
                    </div>
                  </form>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="security">
              <Card>
                <CardHeader>
                  <CardTitle>Security Settings</CardTitle>
                  <CardDescription>Manage your account security</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div>
                    <h3 className="text-lg font-medium mb-2">Change Password</h3>
                    <form className="space-y-4">
                      <div className="space-y-2">
                        <label htmlFor="current-password" className="text-sm font-medium">
                          Current Password
                        </label>
                        <div className="relative">
                          <Key className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500 h-4 w-4" />
                          <Input id="current-password" type="password" className="pl-10" />
                        </div>
                      </div>

                      <div className="space-y-2">
                        <label htmlFor="new-password" className="text-sm font-medium">
                          New Password
                        </label>
                        <div className="relative">
                          <Key className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500 h-4 w-4" />
                          <Input id="new-password" type="password" className="pl-10" />
                        </div>
                      </div>

                      <div className="space-y-2">
                        <label htmlFor="confirm-password" className="text-sm font-medium">
                          Confirm New Password
                        </label>
                        <div className="relative">
                          <Key className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500 h-4 w-4" />
                          <Input id="confirm-password" type="password" className="pl-10" />
                        </div>
                      </div>

                      <Button type="submit" className="bg-orange-500 hover:bg-orange-600 text-white">
                        Update Password
                      </Button>
                    </form>
                  </div>

                  <div className="pt-4 border-t border-gray-200 dark:border-gray-700">
                    <h3 className="text-lg font-medium mb-2">Two-Factor Authentication</h3>
                    <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">
                      Add an extra layer of security to your account by enabling two-factor authentication.
                    </p>
                    <Button variant="outline">Enable Two-Factor Authentication</Button>
                  </div>

                  <div className="pt-4 border-t border-gray-200 dark:border-gray-700">
                    <h3 className="text-lg font-medium mb-2">Sessions</h3>
                    <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">
                      Manage your active sessions and sign out from other devices.
                    </p>
                    <div className="space-y-3">
                      <div className="flex justify-between items-center p-3 bg-gray-50 dark:bg-gray-800 rounded-md">
                        <div>
                          <div className="font-medium">Current Session</div>
                          <div className="text-sm text-gray-500">
                            {format(new Date(), "PPP")} ·{" "}
                            {navigator.userAgent.includes("Windows")
                              ? "Windows"
                              : navigator.userAgent.includes("Mac")
                                ? "Mac"
                                : "Unknown"}{" "}
                            ·{" "}
                            {navigator.userAgent.includes("Chrome")
                              ? "Chrome"
                              : navigator.userAgent.includes("Firefox")
                                ? "Firefox"
                                : navigator.userAgent.includes("Safari")
                                  ? "Safari"
                                  : "Unknown Browser"}
                          </div>
                        </div>
                        <Badge className="bg-green-100 text-green-800 border-green-200">Active</Badge>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="notifications">
              <Card>
                <CardHeader>
                  <CardTitle>Notification Preferences</CardTitle>
                  <CardDescription>Manage how you receive notifications</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-6">
                    <div>
                      <h3 className="text-lg font-medium mb-3">Email Notifications</h3>
                      <div className="space-y-3">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-2">
                            <Bell className="h-4 w-4 text-gray-500" />
                            <label htmlFor="ticket-updates" className="text-sm">
                              Ticket updates
                            </label>
                          </div>
                          <input
                            type="checkbox"
                            id="ticket-updates"
                            defaultChecked
                            className="rounded text-orange-500 focus:ring-orange-500"
                          />
                        </div>

                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-2">
                            <Bell className="h-4 w-4 text-gray-500" />
                            <label htmlFor="comments" className="text-sm">
                              Comments on your tickets
                            </label>
                          </div>
                          <input
                            type="checkbox"
                            id="comments"
                            defaultChecked
                            className="rounded text-orange-500 focus:ring-orange-500"
                          />
                        </div>

                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-2">
                            <Bell className="h-4 w-4 text-gray-500" />
                            <label htmlFor="assignments" className="text-sm">
                              Ticket assignments
                            </label>
                          </div>
                          <input
                            type="checkbox"
                            id="assignments"
                            defaultChecked
                            className="rounded text-orange-500 focus:ring-orange-500"
                          />
                        </div>

                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-2">
                            <Bell className="h-4 w-4 text-gray-500" />
                            <label htmlFor="system" className="text-sm">
                              System announcements
                            </label>
                          </div>
                          <input
                            type="checkbox"
                            id="system"
                            defaultChecked
                            className="rounded text-orange-500 focus:ring-orange-500"
                          />
                        </div>
                      </div>
                    </div>

                    <div className="pt-4 border-t border-gray-200 dark:border-gray-700">
                      <h3 className="text-lg font-medium mb-3">Push Notifications</h3>
                      <div className="space-y-3">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-2">
                            <Bell className="h-4 w-4 text-gray-500" />
                            <label htmlFor="push-all" className="text-sm">
                              Enable push notifications
                            </label>
                          </div>
                          <input
                            type="checkbox"
                            id="push-all"
                            defaultChecked
                            className="rounded text-orange-500 focus:ring-orange-500"
                          />
                        </div>
                      </div>
                    </div>

                    <div className="flex justify-end">
                      <Button className="bg-orange-500 hover:bg-orange-600 text-white">Save Preferences</Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="activity">
              <Card>
                <CardHeader>
                  <CardTitle>Recent Activity</CardTitle>
                  <CardDescription>Your recent actions and events</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="border-l-2 border-orange-500 pl-4 py-1">
                      <div className="text-sm font-medium">Logged in</div>
                      <div className="text-xs text-gray-500">{format(new Date(), "PPP p")}</div>
                    </div>

                    <div className="border-l-2 border-orange-500 pl-4 py-1">
                      <div className="text-sm font-medium">Updated ticket #1234</div>
                      <div className="text-xs text-gray-500">{format(subDays(new Date(), 1), "PPP p")}</div>
                    </div>

                    <div className="border-l-2 border-orange-500 pl-4 py-1">
                      <div className="text-sm font-medium">Created new ticket #1235</div>
                      <div className="text-xs text-gray-500">{format(subDays(new Date(), 2), "PPP p")}</div>
                    </div>

                    <div className="border-l-2 border-orange-500 pl-4 py-1">
                      <div className="text-sm font-medium">Commented on ticket #1230</div>
                      <div className="text-xs text-gray-500">{format(subDays(new Date(), 3), "PPP p")}</div>
                    </div>

                    <div className="border-l-2 border-orange-500 pl-4 py-1">
                      <div className="text-sm font-medium">Changed password</div>
                      <div className="text-xs text-gray-500">{format(subDays(new Date(), 7), "PPP p")}</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  )
}

