"use client"

import { useState } from "react"
import { SlidersHorizontal, Search } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card } from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import { Slider } from "@/components/ui/slider"
import { Separator } from "@/components/ui/separator"

const makes = ["Toyota", "Honda", "BMW", "Nissan", "Mazda", "Mitsubishi", "Suzuki"]
const locations = ["Colombo", "Kandy", "Galle", "Negombo", "Kurunegala", "Anuradhapura"]

export default function Filters() {
  const [searchQuery, setSearchQuery] = useState("")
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
  )
}