"use client"

import { useState } from "react"
import { Search, SlidersHorizontal, Grid, List, ArrowLeft } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { Slider } from "@/components/ui/slider"
import { Separator } from "@/components/ui/separator"
import Link from "next/link"
import Image from "next/image"

// Mock search results
const searchResults = [
  {
    id: 1,
    title: "2019 Toyota Prius Hybrid",
    make: "Toyota",
    model: "Prius",
    year: 2019,
    mileage: "45,000 km",
    transmission: "Auto",
    fuel: "Hybrid",
    location: "Colombo",
    currentBid: 4200000,
    auctionType: "Reserve",
    endTime: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000),
    images: ["/placeholder.svg"],
    certified: true,
    watchers: 24,
    bids: 12,
  },
  {
    id: 2,
    title: "2020 Honda Civic",
    make: "Honda",
    model: "Civic",
    year: 2020,
    mileage: "32,000 km",
    transmission: "Manual",
    fuel: "Petrol",
    location: "Kandy",
    currentBid: 5800000,
    auctionType: "No-Reserve",
    endTime: new Date(Date.now() + 5 * 60 * 60 * 1000),
    images: ["/placeholder.svg"],
    certified: false,
    watchers: 18,
    bids: 8,
  },
  {
    id: 3,
    title: "2018 BMW 320i",
    make: "BMW",
    model: "320i",
    year: 2018,
    mileage: "68,000 km",
    transmission: "Auto",
    fuel: "Petrol",
    location: "Galle",
    currentBid: 7200000,
    auctionType: "Reserve",
    endTime: new Date(Date.now() + 1 * 24 * 60 * 60 * 1000),
    images: ["/placeholder.svg"],
    certified: true,
    watchers: 31,
    bids: 15,
  },
]

const makes = ["Toyota", "Honda", "BMW", "Nissan", "Mazda", "Mitsubishi", "Suzuki"]
// const models = ["Prius", "Civic", "320i", "Leaf", "Axela", "Lancer", "Swift"]
const locations = ["Colombo", "Kandy", "Galle", "Negombo", "Kurunegala", "Anuradhapura"]

export default function SearchPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid")
  const [sortBy, setSortBy] = useState("ending-soon")
  const [priceRange, setPriceRange] = useState([0, 20000000])
  const [yearRange, setYearRange] = useState([2010, 2025])
  const [selectedMakes, setSelectedMakes] = useState<string[]>([])
  const [selectedFuelTypes, setSelectedFuelTypes] = useState<string[]>([])
  const [selectedTransmission, setSelectedTransmission] = useState<string[]>([])
  const [selectedLocations, setSelectedLocations] = useState<string[]>([])
  const [certifiedOnly, setCertifiedOnly] = useState(false)
  const [noReserveOnly, setNoReserveOnly] = useState(false)

  const formatPrice = (price: number) => {
    return `Rs. ${(price / 1000000).toFixed(1)}M`
  }

  const handleMakeChange = (make: string, checked: boolean) => {
    if (checked) {
      setSelectedMakes([...selectedMakes, make])
    } else {
      setSelectedMakes(selectedMakes.filter((m) => m !== make))
    }
  }

  const handleFuelTypeChange = (fuel: string, checked: boolean) => {
    if (checked) {
      setSelectedFuelTypes([...selectedFuelTypes, fuel])
    } else {
      setSelectedFuelTypes(selectedFuelTypes.filter((f) => f !== fuel))
    }
  }

  const handleTransmissionChange = (transmission: string, checked: boolean) => {
    if (checked) {
      setSelectedTransmission([...selectedTransmission, transmission])
    } else {
      setSelectedTransmission(selectedTransmission.filter((t) => t !== transmission))
    }
  }

  const handleLocationChange = (location: string, checked: boolean) => {
    if (checked) {
      setSelectedLocations([...selectedLocations, location])
    } else {
      setSelectedLocations(selectedLocations.filter((l) => l !== location))
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-4">
              <Link href="/">
                <Button variant="ghost" size="sm">
                  <ArrowLeft className="h-4 w-4 mr-2" />
                  Back
                </Button>
              </Link>
              <div className="text-2xl font-bold text-blue-600">Autobids</div>
            </div>

            <div className="flex items-center gap-4">
              <Button variant="outline" size="sm">
                Sign In with Google
              </Button>
              <Link href="/dashboard">
                <Button size="sm">Dashboard</Button>
              </Link>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex gap-8">
          {/* Filters Sidebar */}
          <div className="w-80 flex-shrink-0">
            <Card className="sticky top-4">
              <div className="p-6">
                <div className="flex items-center gap-2 mb-6">
                  <SlidersHorizontal className="h-5 w-5" />
                  <h2 className="text-lg font-semibold">Advanced Filters</h2>
                </div>

                {/* Search */}
                <div className="space-y-6">
                  <div>
                    <label className="text-sm font-medium mb-2 block">Search</label>
                    <div className="relative">
                      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                      <Input
                        placeholder="Make, model, or keyword..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="pl-10"
                      />
                    </div>
                  </div>

                  <Separator />

                  {/* Price Range */}
                  <div>
                    <label className="text-sm font-medium mb-3 block">Price Range</label>
                    <Slider
                      value={priceRange}
                      onValueChange={setPriceRange}
                      max={20000000}
                      min={0}
                      step={100000}
                      className="mb-2"
                    />
                    <div className="flex justify-between text-sm text-gray-600">
                      <span>{formatPrice(priceRange[0])}</span>
                      <span>{formatPrice(priceRange[1])}</span>
                    </div>
                  </div>

                  <Separator />

                  {/* Year Range */}
                  <div>
                    <label className="text-sm font-medium mb-3 block">Year Range</label>
                    <Slider
                      value={yearRange}
                      onValueChange={setYearRange}
                      max={2025}
                      min={2000}
                      step={1}
                      className="mb-2"
                    />
                    <div className="flex justify-between text-sm text-gray-600">
                      <span>{yearRange[0]}</span>
                      <span>{yearRange[1]}</span>
                    </div>
                  </div>

                  <Separator />

                  {/* Make */}
                  <div>
                    <label className="text-sm font-medium mb-3 block">Make</label>
                    <div className="space-y-2 max-h-40 overflow-y-auto">
                      {makes.map((make) => (
                        <div key={make} className="flex items-center space-x-2">
                          <Checkbox
                            id={`make-${make}`}
                            checked={selectedMakes.includes(make)}
                            onCheckedChange={(checked) => handleMakeChange(make, checked as boolean)}
                          />
                          <label htmlFor={`make-${make}`} className="text-sm">
                            {make}
                          </label>
                        </div>
                      ))}
                    </div>
                  </div>

                  <Separator />

                  {/* Fuel Type */}
                  <div>
                    <label className="text-sm font-medium mb-3 block">Fuel Type</label>
                    <div className="space-y-2">
                      {["Petrol", "Hybrid", "Electric", "Diesel"].map((fuel) => (
                        <div key={fuel} className="flex items-center space-x-2">
                          <Checkbox
                            id={`fuel-${fuel}`}
                            checked={selectedFuelTypes.includes(fuel)}
                            onCheckedChange={(checked) => handleFuelTypeChange(fuel, checked as boolean)}
                          />
                          <label htmlFor={`fuel-${fuel}`} className="text-sm">
                            {fuel}
                          </label>
                        </div>
                      ))}
                    </div>
                  </div>

                  <Separator />

                  {/* Transmission */}
                  <div>
                    <label className="text-sm font-medium mb-3 block">Transmission</label>
                    <div className="space-y-2">
                      {["Auto", "Manual"].map((transmission) => (
                        <div key={transmission} className="flex items-center space-x-2">
                          <Checkbox
                            id={`transmission-${transmission}`}
                            checked={selectedTransmission.includes(transmission)}
                            onCheckedChange={(checked) => handleTransmissionChange(transmission, checked as boolean)}
                          />
                          <label htmlFor={`transmission-${transmission}`} className="text-sm">
                            {transmission}
                          </label>
                        </div>
                      ))}
                    </div>
                  </div>

                  <Separator />

                  {/* Location */}
                  <div>
                    <label className="text-sm font-medium mb-3 block">Location</label>
                    <div className="space-y-2 max-h-32 overflow-y-auto">
                      {locations.map((location) => (
                        <div key={location} className="flex items-center space-x-2">
                          <Checkbox
                            id={`location-${location}`}
                            checked={selectedLocations.includes(location)}
                            onCheckedChange={(checked) => handleLocationChange(location, checked as boolean)}
                          />
                          <label htmlFor={`location-${location}`} className="text-sm">
                            {location}
                          </label>
                        </div>
                      ))}
                    </div>
                  </div>

                  <Separator />

                  {/* Special Filters */}
                  <div>
                    <label className="text-sm font-medium mb-3 block">Special Filters</label>
                    <div className="space-y-2">
                      <div className="flex items-center space-x-2">
                        <Checkbox
                          id="certified-only"
                          checked={certifiedOnly}
                          onCheckedChange={(checked) => setCertifiedOnly(checked === true)}
                        />
                        <label htmlFor="certified-only" className="text-sm">
                          Platform Certified Only
                        </label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Checkbox
                          id="no-reserve-only"
                          checked={noReserveOnly}
                          onCheckedChange={(checked) => setNoReserveOnly(checked === true)}
                        />
                        <label htmlFor="no-reserve-only" className="text-sm">
                          No-Reserve Auctions Only
                        </label>
                      </div>
                    </div>
                  </div>

                  <Button className="w-full">Apply Filters</Button>

                  <Button variant="outline" className="w-full bg-transparent">
                    Clear All Filters
                  </Button>
                </div>
              </div>
            </Card>
          </div>

          {/* Results */}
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
                        src={listing.images[0] || "/placeholder.svg"}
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
                            <span>{listing.location}</span>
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
        </div>
      </div>
    </div>
  )
}
