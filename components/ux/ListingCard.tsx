"use client"

import { useState, useEffect } from "react"
import { Clock, Eye, Heart, MapPin, Fuel } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge";
import Link from "next/link"
import Image from "next/image"
import { DisplayListing } from "@/types";

function CountdownTimer({ endTime }: { endTime: string }) {
  const [timeLeft, setTimeLeft] = useState("")

  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date().getTime()
      const distance = new Date(endTime).getTime() - now

      if (distance < 0) {
        setTimeLeft("Auction Ended")
        return
      }

      const days = Math.floor(distance / (1000 * 60 * 60 * 24))
      const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60))
      const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60))
      const seconds = Math.floor((distance % (1000 * 60)) / 1000)

      if (days > 0) {
        setTimeLeft(`${days}d ${hours}h ${minutes}m`)
      } else if (hours > 0) {
        setTimeLeft(`${hours}h ${minutes}m ${seconds}s`)
      } else {
        setTimeLeft(`${minutes}m ${seconds}s`)
      }
    }, 1000)

    return () => clearInterval(timer)
  }, [endTime])

  return (
    <div className="flex items-center gap-1 text-sm font-medium text-red-600">
      <Clock className="h-4 w-4" />
      {timeLeft}
    </div>
  )
}

export default function ListingCard({ listing }: { listing: DisplayListing }) {
  const formatPrice = (price: number) => {
    return `Rs. ${(price / 1000000).toFixed(1)}M`
  }

  return (
    <Card className="overflow-hidden hover:shadow-lg transition-shadow">
      <div className="relative">
        <Image src={listing.images && listing.images.length > 0 ? listing.images[0].url : "/placeholder.svg"} alt={listing.title} width={400} height={300} className="w-full h-48 object-cover" />
        <div className="absolute top-2 left-2 flex gap-2">
          {listing.certified && <Badge className="bg-green-600 hover:bg-green-700">🚗 Platform Certified</Badge>}
          <Badge variant={listing.auctionType === "No-Reserve" ? "destructive" : "secondary"}>
            {listing.auctionType}
          </Badge>
        </div>
        <div className="absolute top-2 right-2">
          <Button size="sm" variant="ghost" className="h-8 w-8 p-0 bg-white/80 hover:bg-white">
            <Heart className="h-4 w-4" />
          </Button>
        </div>
        <div className="absolute bottom-2 right-2 bg-black/70 text-white px-2 py-1 rounded text-xs">
          {listing.images?.length || 0} photos
        </div>
      </div>

      <CardContent className="p-4">
        <div className="space-y-3">
          <div>
            <h3 className="font-semibold text-lg">{listing.title}</h3>
            <div className="flex items-center gap-4 text-sm text-gray-600 mt-1">
              <span>{listing.mileage}</span>
              <span>{listing.transmission}</span>
              <span className="flex items-center gap-1">
                <Fuel className="h-3 w-3" />
                {listing.fuel}
              </span>
              <span className="flex items-center gap-1">
                <MapPin className="h-3 w-3" />
                {listing.location.district}
              </span>
            </div>
          </div>

          <div className="flex justify-between items-center">
            <div>
              <div className="text-2xl font-bold text-green-600">{formatPrice(listing.currentBid)}</div>
              <div className="text-xs text-gray-500">Current bid • {listing.bids} bids</div>
            </div>
            <div className="text-right">
              <CountdownTimer endTime={listing.endTime} />
              <div className="flex items-center gap-1 text-xs text-gray-500 mt-1">
                <Eye className="h-3 w-3" />
                {listing.watchers} watching
              </div>
            </div>
          </div>

          <Link href={`/listing/${listing.id}`}>
            <Button className="w-full">View & Bid</Button>
          </Link>
        </div>
      </CardContent>
    </Card>
  )
}