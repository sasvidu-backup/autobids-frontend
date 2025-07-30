"use client"

import { useState } from "react"
import { Grid, List } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import Link from "next/link"
import Image from "next/image"
import { useVehicleData } from "@/components/backend/vehicles";

export default function Results() {
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid")
  const [sortBy, setSortBy] = useState("ending-soon")
  const { vehicles: searchResults, loading, error } = useVehicleData();

  const formatPrice = (price: number) => {
    return `Rs. ${(price / 1000000).toFixed(1)}M`
  }

  if (loading) return <div>Loading search results...</div>;
  if (error) return <div>Error loading search results: {error}</div>;

  return (
    <div className="flex-1">
      {/* Results Header */}
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Search Results</h1>
          <p className="text-gray-600">{searchResults.length} vehicles found</p>
        </div>

        <div className="flex items-center gap-4">
          <Select value={sortBy} onValueChange={setSortBy}>
            <SelectTrigger className="w-48">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="ending-soon">🕒 Ending Soon</SelectItem>
              <SelectItem value="newest">Newest Listings</SelectItem>
              <SelectItem value="price-low">Price: Low to High</SelectItem>
              <SelectItem value="price-high">Price: High to Low</SelectItem>
              <SelectItem value="mileage-low">Mileage: Low to High</SelectItem>
              <SelectItem value="year-new">Year: Newest First</SelectItem>
            </SelectContent>
          </Select>

          <div className="flex border rounded">
            <Button
              variant={viewMode === "grid" ? "default" : "ghost"}
              size="sm"
              onClick={() => setViewMode("grid")}
            >
              <Grid className="h-4 w-4" />
            </Button>
            <Button
              variant={viewMode === "list" ? "default" : "ghost"}
              size="sm"
              onClick={() => setViewMode("list")}
            >
              <List className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>

      {/* Results Grid/List */}
      <div className={viewMode === "grid" ? "grid grid-cols-1 md:grid-cols-2 gap-6" : "space-y-4"}>
        {searchResults.map((listing) => (
          <Card key={listing.id} className="overflow-hidden hover:shadow-lg transition-shadow">
            <div className={viewMode === "list" ? "flex" : ""}>
              <div className={`relative ${viewMode === "list" ? "w-48 flex-shrink-0" : ""}`}>
                <Image
                  src={listing.images && listing.images.length > 0 ? listing.images[0].url : "/placeholder.svg"}
                  alt={listing.title}
                  width={300}
                  height={200}
                  className={`object-cover ${viewMode === "list" ? "w-full h-32" : "w-full h-48"}`}
                />
                <div className="absolute top-2 left-2 flex gap-2">
                  {listing.certified && (
                    <Badge className="bg-green-600 hover:bg-green-700 text-xs">🚗 Certified</Badge>
                  )}
                  <Badge
                    variant={listing.auctionType === "No-Reserve" ? "destructive" : "secondary"}
                    className="text-xs"
                  >
                    {listing.auctionType}
                  </Badge>
                </div>
              </div>

              <CardContent className={`p-4 ${viewMode === "list" ? "flex-1" : ""}`}>
                <div className="space-y-3">
                  <div>
                    <h3 className="font-semibold text-lg">{listing.title}</h3>
                    <div className="flex items-center gap-4 text-sm text-gray-600 mt-1">
                      <span>{listing.mileage}</span>
                      <span>{listing.transmission}</span>
                      <span>{listing.fuel}</span>
                      <span>{listing.location.district}</span>
                    </div>
                  </div>

                  <div
                    className={`flex ${viewMode === "list" ? "justify-between" : "justify-between"} items-center`}
                  >
                    <div>
                      <div className="text-2xl font-bold text-green-600">{formatPrice(listing.currentBid)}</div>
                      <div className="text-xs text-gray-500">
                        {listing.bids} bids • {listing.watchers} watching
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-sm font-medium text-red-600">Ends in 2d 5h</div>
                    </div>
                  </div>

                  <Link href={`/listing/${listing.id}`}>
                    <Button className="w-full">View & Bid</Button>
                  </Link>
                </div>
              </CardContent>
            </div>
          </Card>
        ))}
      </div>

      {/* Pagination */}
      <div className="flex justify-center mt-12">
        <div className="flex gap-2">
          <Button variant="outline" disabled>
            Previous
          </Button>
          <Button variant="default">1</Button>
          <Button variant="outline">2</Button>
          <Button variant="outline">3</Button>
          <Button variant="outline">Next</Button>
        </div>
      </div>
    </div>
  )
}