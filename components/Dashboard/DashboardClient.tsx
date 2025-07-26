"use client"

import React from "react"

import { useState } from "react"
import { Bell, Car, Clock, Eye, Heart, TrendingUp, User, Wallet, AlertCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Alert, AlertDescription } from "@/components/ui/alert"
import Link from "next/link"
import Image from "next/image"

// Mock user data
const userData = {
  name: "Rajesh Silva",
  email: "rajesh.silva@gmail.com",
  joinDate: "March 2024",
  totalBids: 45,
  wonAuctions: 3,
  watchedItems: 12,
  notifications: 8,
}

// Mock active bids
const activeBids = [
  {
    id: 1,
    title: "2020 Honda Civic",
    currentBid: 5800000,
    myBid: 5600000,
    endTime: new Date(Date.now() + 5 * 60 * 60 * 1000),
    status: "outbid",
    image: "/placeholder.svg",
  },
  {
    id: 2,
    title: "2018 BMW 320i",
    currentBid: 7200000,
    myBid: 7200000,
    endTime: new Date(Date.now() + 1 * 24 * 60 * 60 * 1000),
    status: "winning",
    image: "/placeholder.svg",
  },
]

// Mock watched items
const watchedItems = [
  {
    id: 3,
    title: "2019 Toyota Prius Hybrid",
    currentBid: 4200000,
    endTime: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000),
    watchers: 24,
    image: "/placeholder.svg",
  },
  {
    id: 4,
    title: "2021 Nissan Leaf",
    currentBid: 6500000,
    endTime: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000),
    watchers: 18,
    image: "/placeholder.svg",
  },
]

// Mock won auctions
const wonAuctions = [
  {
    id: 5,
    title: "2017 Toyota Aqua",
    finalBid: 3200000,
    buyerFee: 96000,
    total: 3296000,
    wonDate: "2024-11-15",
    status: "payment_pending",
    image: "/placeholder.svg",
  },
]

// Mock notifications
const notifications = [
  {
    id: 1,
    type: "outbid",
    message: "You've been outbid on 2020 Honda Civic",
    time: "5 minutes ago",
    read: false,
  },
  {
    id: 2,
    type: "ending_soon",
    message: "2018 BMW 320i auction ends in 1 hour",
    time: "45 minutes ago",
    read: false,
  },
  {
    id: 3,
    type: "won",
    message: "Congratulations! You won 2017 Toyota Aqua",
    time: "2 days ago",
    read: true,
  },
]

function CountdownTimer({ endTime }: { endTime: Date }) {
  const [timeLeft, setTimeLeft] = useState("")

  React.useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date().getTime()
      const distance = endTime.getTime() - now

      if (distance < 0) {
        setTimeLeft("Ended")
        return
      }

      const days = Math.floor(distance / (1000 * 60 * 60 * 24))
      const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60))
      const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60))

      if (days > 0) {
        setTimeLeft(`${days}d ${hours}h`)
      } else if (hours > 0) {
        setTimeLeft(`${hours}h ${minutes}m`)
      } else {
        setTimeLeft(`${minutes}m`)
      }
    }, 1000)

    return () => clearInterval(timer)
  }, [endTime])

  return (
    <div className="flex items-center gap-1 text-sm text-gray-600">
      <Clock className="h-3 w-3" />
      {timeLeft}
    </div>
  )
}

export default function DashboardClient() {
  const formatPrice = (price: number) => {
    return `Rs. ${(price / 1000000).toFixed(1)}M`
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-8">
              <Link href="/" className="text-2xl font-bold text-blue-600">
                Autobids
              </Link>
              <nav className="hidden md:flex gap-6">
                <Link href="/auctions" className="text-gray-700 hover:text-blue-600">
                  Live Auctions
                </Link>
                <Link href="/schedule" className="text-gray-700 hover:text-blue-600">
                  Schedule
                </Link>
              </nav>
            </div>

            <div className="flex items-center gap-4">
              <Button variant="ghost" size="sm" className="relative">
                <Bell className="h-4 w-4" />
                {userData.notifications > 0 && (
                  <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                    {userData.notifications}
                  </span>
                )}
              </Button>
              <Button variant="outline" size="sm">
                <User className="h-4 w-4 mr-2" />
                {userData.name}
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Welcome back, {userData.name}!</h1>
          <p className="text-gray-600">
            Member since {userData.joinDate} • {userData.totalBids} total bids • {userData.wonAuctions} auctions won
          </p>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Active Bids</p>
                  <p className="text-2xl font-bold text-blue-600">{activeBids.length}</p>
                </div>
                <TrendingUp className="h-8 w-8 text-blue-600" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Watching</p>
                  <p className="text-2xl font-bold text-purple-600">{userData.watchedItems}</p>
                </div>
                <Eye className="h-8 w-8 text-purple-600" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Won Auctions</p>
                  <p className="text-2xl font-bold text-green-600">{userData.wonAuctions}</p>
                </div>
                <Car className="h-8 w-8 text-green-600" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Notifications</p>
                  <p className="text-2xl font-bold text-orange-600">{userData.notifications}</p>
                </div>
                <Bell className="h-8 w-8 text-orange-600" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content Tabs */}
        <Tabs defaultValue="active-bids" className="w-full">
          <TabsList className="grid w-full grid-cols-5">
            <TabsTrigger value="active-bids">Active Bids</TabsTrigger>
            <TabsTrigger value="watching">Watching</TabsTrigger>
            <TabsTrigger value="won">Won Auctions</TabsTrigger>
            <TabsTrigger value="notifications">Notifications</TabsTrigger>
            <TabsTrigger value="settings">Settings</TabsTrigger>
          </TabsList>

          <TabsContent value="active-bids" className="space-y-4">
            <div className="flex justify-between items-center">
              <h2 className="text-xl font-semibold">Your Active Bids</h2>
              <Link href="/auctions">
                <Button variant="outline">Browse More Auctions</Button>
              </Link>
            </div>

            {activeBids.length > 0 ? (
              <div className="space-y-4">
                {activeBids.map((bid) => (
                  <Card key={bid.id}>
                    <CardContent className="p-6">
                      <div className="flex gap-4">
                        <Image
                          src={bid.image || "/placeholder.svg"}
                          alt={bid.title}
                          width={150}
                          height={100}
                          className="w-24 h-16 object-cover rounded"
                        />
                        <div className="flex-1">
                          <div className="flex justify-between items-start mb-2">
                            <h3 className="font-semibold text-lg">{bid.title}</h3>
                            <Badge variant={bid.status === "winning" ? "default" : "destructive"}>
                              {bid.status === "winning" ? "🏆 Winning" : "⚠️ Outbid"}
                            </Badge>
                          </div>

                          <div className="grid grid-cols-3 gap-4 text-sm">
                            <div>
                              <span className="text-gray-600">Your Bid:</span>
                              <div className="font-semibold">{formatPrice(bid.myBid)}</div>
                            </div>
                            <div>
                              <span className="text-gray-600">Current Bid:</span>
                              <div className="font-semibold text-green-600">{formatPrice(bid.currentBid)}</div>
                            </div>
                            <div>
                              <span className="text-gray-600">Time Left:</span>
                              <CountdownTimer endTime={bid.endTime} />
                            </div>
                          </div>

                          <div className="flex gap-2 mt-4">
                            <Link href={`/listing/${bid.id}`}>
                              <Button size="sm">View Listing</Button>
                            </Link>
                            {bid.status === "outbid" && (
                              <Button size="sm" variant="outline">
                                Increase Bid
                              </Button>
                            )}
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            ) : (
              <Card>
                <CardContent className="p-12 text-center">
                  <Car className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">No Active Bids</h3>
                  <p className="text-gray-600 mb-4">You haven&apos;t placed any bids yet.</p>
                  <Link href="/auctions">
                    <Button>Browse Auctions</Button>
                  </Link>
                </CardContent>
              </Card>
            )}
          </TabsContent>

          <TabsContent value="watching" className="space-y-4">
            <div className="flex justify-between items-center">
              <h2 className="text-xl font-semibold">Watched Items</h2>
              <span className="text-sm text-gray-600">{watchedItems.length} items</span>
            </div>

            <div className="space-y-4">
              {watchedItems.map((item) => (
                <Card key={item.id}>
                  <CardContent className="p-6">
                    <div className="flex gap-4">
                      <Image
                        src={item.image || "/placeholder.svg"}
                        alt={item.title}
                        width={150}
                        height={100}
                        className="w-24 h-16 object-cover rounded"
                      />
                      <div className="flex-1">
                        <div className="flex justify-between items-start mb-2">
                          <h3 className="font-semibold text-lg">{item.title}</h3>
                          <Button variant="ghost" size="sm">
                            <Heart className="h-4 w-4 fill-current text-red-500" />
                          </Button>
                        </div>

                        <div className="grid grid-cols-3 gap-4 text-sm">
                          <div>
                            <span className="text-gray-600">Current Bid:</span>
                            <div className="font-semibold text-green-600">{formatPrice(item.currentBid)}</div>
                          </div>
                          <div>
                            <span className="text-gray-600">Watchers:</span>
                            <div className="font-semibold">{item.watchers}</div>
                          </div>
                          <div>
                            <span className="text-gray-600">Time Left:</span>
                            <CountdownTimer endTime={item.endTime} />
                          </div>
                        </div>

                        <div className="flex gap-2 mt-4">
                          <Link href={`/listing/${item.id}`}>
                            <Button size="sm">Place Bid</Button>
                          </Link>
                          <Button size="sm" variant="outline">
                            Remove from Watch
                          </Button>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="won" className="space-y-4">
            <div className="flex justify-between items-center">
              <h2 className="text-xl font-semibold">Won Auctions</h2>
              <span className="text-sm text-gray-600">{wonAuctions.length} vehicles</span>
            </div>

            {wonAuctions.map((auction) => (
              <Card key={auction.id}>
                <CardContent className="p-6">
                  <div className="flex gap-4">
                    <Image
                      src={auction.image || "/placeholder.svg"}
                      alt={auction.title}
                      width={150}
                      height={100}
                      className="w-24 h-16 object-cover rounded"
                    />
                    <div className="flex-1">
                      <div className="flex justify-between items-start mb-2">
                        <h3 className="font-semibold text-lg">{auction.title}</h3>
                        <Badge variant={auction.status === "payment_pending" ? "destructive" : "default"}>
                          {auction.status === "payment_pending" ? "Payment Pending" : "Completed"}
                        </Badge>
                      </div>

                      <div className="grid grid-cols-4 gap-4 text-sm mb-4">
                        <div>
                          <span className="text-gray-600">Winning Bid:</span>
                          <div className="font-semibold">{formatPrice(auction.finalBid)}</div>
                        </div>
                        <div>
                          <span className="text-gray-600">Buyer Fee:</span>
                          <div className="font-semibold">{formatPrice(auction.buyerFee)}</div>
                        </div>
                        <div>
                          <span className="text-gray-600">Total:</span>
                          <div className="font-semibold text-green-600">{formatPrice(auction.total)}</div>
                        </div>
                        <div>
                          <span className="text-gray-600">Won Date:</span>
                          <div className="font-semibold">{auction.wonDate}</div>
                        </div>
                      </div>

                      {auction.status === "payment_pending" && (
                        <Alert className="mb-4">
                          <AlertCircle className="h-4 w-4" />
                          <AlertDescription>
                            Payment required within 48 hours. Your credit card will be charged automatically.
                          </AlertDescription>
                        </Alert>
                      )}

                      <div className="flex gap-2">
                        <Button size="sm">
                          <Wallet className="h-4 w-4 mr-2" />
                          View Invoice
                        </Button>
                        <Button size="sm" variant="outline">
                          Download Confirmation Letter
                        </Button>
                        <Button size="sm" variant="outline">
                          Contact Seller
                        </Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </TabsContent>

          <TabsContent value="notifications" className="space-y-4">
            <div className="flex justify-between items-center">
              <h2 className="text-xl font-semibold">Notifications</h2>
              <Button variant="outline" size="sm">
                Mark All as Read
              </Button>
            </div>

            <div className="space-y-2">
              {notifications.map((notification) => (
                <Card key={notification.id} className={notification.read ? "opacity-60" : ""}>
                  <CardContent className="p-4">
                    <div className="flex justify-between items-start">
                      <div className="flex gap-3">
                        <div
                          className={`w-2 h-2 rounded-full mt-2 ${notification.read ? "bg-gray-300" : "bg-blue-500"}`}
                        />
                        <div>
                          <p className="font-medium">{notification.message}</p>
                          <p className="text-sm text-gray-500">{notification.time}</p>
                        </div>
                      </div>
                      {!notification.read && (
                        <Button variant="ghost" size="sm">
                          Mark as Read
                        </Button>
                      )}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="settings" className="space-y-6">
            <h2 className="text-xl font-semibold">Account Settings</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Profile Information</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <label className="text-sm font-medium">Name</label>
                    <p className="text-gray-900">{userData.name}</p>
                  </div>
                  <div>
                    <label className="text-sm font-medium">Email</label>
                    <p className="text-gray-900">{userData.email}</p>
                  </div>
                  <Button variant="outline">Edit Profile</Button>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Notification Preferences</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span>Outbid notifications</span>
                      <Button variant="outline" size="sm">
                        Email + SMS
                      </Button>
                    </div>
                    <div className="flex items-center justify-between">
                      <span>Auction ending soon</span>
                      <Button variant="outline" size="sm">
                        Email + SMS
                      </Button>
                    </div>
                    <div className="flex items-center justify-between">
                      <span>Won/Lost notifications</span>
                      <Button variant="outline" size="sm">
                        Email + SMS
                      </Button>
                    </div>
                  </div>
                  <Button variant="outline">Update Preferences</Button>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Payment Methods</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="border rounded p-3">
                    <div className="flex justify-between items-center">
                      <span>**** **** **** 1234</span>
                      <Badge>Primary</Badge>
                    </div>
                    <p className="text-sm text-gray-500">Expires 12/26</p>
                  </div>
                  <Button variant="outline">Add Payment Method</Button>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Auto-Bid Settings</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span>Default increment</span>
                      <span className="font-medium">Rs. 100,000</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span>Max auto-bid limit</span>
                      <span className="font-medium">Rs. 10,000,000</span>
                    </div>
                  </div>
                  <Button variant="outline">Update Settings</Button>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}