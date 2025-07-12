"use client"

import { useState, useEffect } from "react"
import { Search, Filter, Clock, Eye, Heart, MapPin, Fuel, Settings, Calendar } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import Link from "next/link"
import Image from "next/image"
import SignInGoogleBtn from "@/components/ux/SignInGoogleBtn"
import axios from "axios";

interface DisplayListing {
  id: string;
  title: string;
  make: string;
  model: string;
  year: number;
  mileage: string;
  transmission: string;
  fuel: string;
  location: {
    id: string;
    district: string;
  };
  currentBid: number;
  reservePrice: number | null;
  auctionType: string;
  endTime: string;
  images: { id: string; url: string; vehicleId: string }[];
  certified: boolean;
  watchers: number;
  bids: number;
}

interface Vehicle {
  id: string;
  sellerId: string;
  makeId: string;
  modelId: string;
  year: number;
  mileage: number;
  transmission: string;
  fuelType: string;
  locationId: string;
  condition: string;
  description: string;
  auctionType: string;
  reservePrice: number | null;
  isInspectionRequested: boolean;
  certificationStatus: string;
  inspectionReportUrl: string | null;
  createdAt: string;
  updatedAt: string;
  isActive: boolean;
  make: {
    id: string;
    name: string;
  };
  model: {
    id: string;
    name: string;
    makeId: string;
  };
  location: {
    id: string;
    district: string;
  };
  photos: {
    id: string;
    url: string;
    vehicleId: string;
  }[];
}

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

function ListingCard({ listing }: { listing: DisplayListing }) {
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

export default function HomePage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [sortBy, setSortBy] = useState("ending-soon")
  const [featuredListings, setFeaturedListings] = useState<DisplayListing[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const API_URL = process.env.NEXT_PUBLIC_API_URL;

  useEffect(() => {
    axios
      .get(`${API_URL}/vehicles`)
      .then((res) => {
        const mappedListings: DisplayListing[] = res.data.map((vehicle: Vehicle) => ({
          id: vehicle.id,
          title: `${vehicle.year} ${vehicle.make.name} ${vehicle.model.name}`,
          make: vehicle.make.name,
          model: vehicle.model.name,
          year: vehicle.year,
          mileage: `${vehicle.mileage.toLocaleString()} km`,
          transmission: vehicle.transmission.charAt(0).toUpperCase() + vehicle.transmission.slice(1).toLowerCase(),
          fuel: vehicle.fuelType.charAt(0).toUpperCase() + vehicle.fuelType.slice(1).toLowerCase(),
          location: vehicle.location,
          currentBid: 0, // Placeholder, as not available in provided data
          reservePrice: vehicle.reservePrice,
          auctionType: vehicle.auctionType.replace(/_/g, '-').toLowerCase().split('-').map((word: string) => word.charAt(0).toUpperCase() + word.slice(1)).join('-'),
          endTime: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(), // Placeholder, 7 days from now
          images: vehicle.photos.map(photo => {
            try {
              const urlParams = new URLSearchParams(new URL(photo.url).search);
              const mediaUrl = urlParams.get('mediaurl');
              return { ...photo, url: mediaUrl || photo.url };
            } catch (e) {
              console.error("Error parsing image URL:", e);
              return photo;
            }
          }),
          certified: vehicle.certificationStatus === "CERTIFIED",
          watchers: 0, // Placeholder
          bids: 0, // Placeholder
        }));
        setFeaturedListings(mappedListings);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  if (loading) return <div>Loading featured listings...</div>;
  if (error) return <div>Error loading featured listings: {error}</div>;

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
                  Auction Schedule
                </Link>
                <Link href="/how-it-works" className="text-gray-700 hover:text-blue-600">
                  How It Works
                </Link>
              </nav>
            </div>

            <div className="flex items-center gap-4">
              <Button variant="ghost" size="sm">
                <Calendar className="h-4 w-4 mr-2" />
                Schedule
              </Button>
              <SignInGoogleBtn />
              <Link href="/dashboard">
                <Button size="sm">Dashboard</Button>
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">Sri Lanka&apos;s Premier Car Auction Platform</h1>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Bid on quality vehicles with confidence. Real-time auctions, certified inspections, and legal protection.
          </p>

          {/* Search Bar */}
          <div className="max-w-4xl mx-auto">
            <div className="flex gap-2 bg-white rounded-lg p-2">
              <div className="flex-1 flex">
                <Input
                  placeholder="Search by make, model, or keyword..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="border-0 focus-visible:ring-0 text-gray-900"
                />
              </div>
              <Button size="lg" className="px-8">
                <Search className="h-5 w-5 mr-2" />
                Search
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Stats */}
      <section className="py-8 bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-3xl font-bold text-blue-600">150+</div>
              <div className="text-gray-600">Active Auctions</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-green-600">2,500+</div>
              <div className="text-gray-600">Cars Sold</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-purple-600">5,000+</div>
              <div className="text-gray-600">Registered Users</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-orange-600">98%</div>
              <div className="text-gray-600">Satisfaction Rate</div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Listings */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center mb-8">
            <div>
              <h2 className="text-3xl font-bold text-gray-900">🔥 Hot Listings</h2>
              <p className="text-gray-600 mt-2">Ending soon - don&apos;t miss out!</p>
            </div>

            <div className="flex gap-4">
              <Select value={sortBy} onValueChange={setSortBy}>
                <SelectTrigger className="w-48">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="ending-soon">🕒 Ending Soon</SelectItem>
                  <SelectItem value="newest">Newest Listings</SelectItem>
                  <SelectItem value="price-low">Price: Low to High</SelectItem>
                  <SelectItem value="price-high">Price: High to Low</SelectItem>
                </SelectContent>
              </Select>

              <Link href="/search">
                <Button variant="outline">
                  <Filter className="h-4 w-4 mr-2" />
                  Advanced Filters
                </Button>
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredListings.map((listing) => (
              <ListingCard key={listing.id} listing={listing} />
            ))}
          </div>

          <div className="text-center mt-12">
            <Link href="/auctions">
              <Button size="lg" variant="outline">
                View All Auctions
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Why Choose Autobids?</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Built for trust, transparency, and your peace of mind
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Clock className="h-8 w-8 text-blue-600" />
              </div>
              <h3 className="font-semibold text-lg mb-2">Real-Time Bidding</h3>
              <p className="text-gray-600">Live auctions with instant updates and anti-sniping protection</p>
            </div>

            <div className="text-center">
              <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Settings className="h-8 w-8 text-green-600" />
              </div>
              <h3 className="font-semibold text-lg mb-2">Auto-Bidding</h3>
              <p className="text-gray-600">Set your max bid and let our system bid for you automatically</p>
            </div>

            <div className="text-center">
              <div className="bg-purple-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Badge className="h-8 w-8 text-purple-600" />
              </div>
              <h3 className="font-semibold text-lg mb-2">Certified Inspections</h3>
              <p className="text-gray-600">Professional inspections from trusted partner garages</p>
            </div>

            <div className="text-center">
              <div className="bg-orange-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Heart className="h-8 w-8 text-orange-600" />
              </div>
              <h3 className="font-semibold text-lg mb-2">Legal Protection</h3>
              <p className="text-gray-600">Digital confirmation letters and buyer commitment system</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <h3 className="text-xl font-bold mb-4">Autobids</h3>
              <p className="text-gray-400">Sri Lanka&apos;s most trusted online car auction platform</p>
            </div>

            <div>
              <h4 className="font-semibold mb-4">For Buyers</h4>
              <ul className="space-y-2 text-gray-400">
                <li>
                  <Link href="/how-to-bid">How to Bid</Link>
                </li>
                <li>
                  <Link href="/buyer-fees">Buyer Fees</Link>
                </li>
                <li>
                  <Link href="/payment">Payment Options</Link>
                </li>
                <li>
                  <Link href="/inspection">Inspection Reports</Link>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-4">For Sellers</h4>
              <ul className="space-y-2 text-gray-400">
                <li>
                  <Link href="/sell">Sell Your Car</Link>
                </li>
                <li>
                  <Link href="/seller-fees">Seller Fees</Link>
                </li>
                <li>
                  <Link href="/listing-tips">Listing Tips</Link>
                </li>
                <li>
                  <Link href="/seller-protection">Seller Protection</Link>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Support</h4>
              <ul className="space-y-2 text-gray-400">
                <li>
                  <Link href="/faq">FAQ</Link>
                </li>
                <li>
                  <Link href="/contact">Contact Us</Link>
                </li>
                <li>
                  <Link href="/legal">Legal Policies</Link>
                </li>
                <li>
                  <Link href="/about">About Us</Link>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2025 Autobids. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
