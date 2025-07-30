"use client";

import { useState, useEffect } from "react";
import {
  ArrowLeft,
  Heart,
  Share2,
  Clock,
  Eye,
  MapPin,
  Fuel,
  AlertTriangle,
  CheckCircle,
  Camera,
  Play,
  MessageCircle,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Checkbox } from "@/components/ui/checkbox";
import Link from "next/link";
import Image from "next/image";
import { useParams } from "next/navigation";
import axios from "axios";
import { Vehicle } from "@/types";

// Define a more detailed listing type for this page
interface ListingDetails extends Vehicle {
  title: string;
  currentBid: number;
  endTime: Date;
  watchers: number;
  bids: number;
  features: string[];
  seller: {
    name: string;
    rating: number;
    totalSales: number;
  };
  bidHistory: {
    amount: number;
    bidder: string;
    time: string;
  }[];
}

function CountdownTimer({ endTime }: { endTime: Date }) {
  const [timeLeft, setTimeLeft] = useState("");
  const [isUrgent, setIsUrgent] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date().getTime();
      const distance = endTime.getTime() - now;

      if (distance < 0) {
        setTimeLeft("Auction Ended");
        return;
      }

      const days = Math.floor(distance / (1000 * 60 * 60 * 24));
      const hours = Math.floor(
        (distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)
      );
      const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((distance % (1000 * 60)) / 1000);

      // Mark as urgent if less than 1 hour left
      setIsUrgent(distance < 60 * 60 * 1000);

      if (days > 0) {
        setTimeLeft(`${days}d ${hours}h ${minutes}m`);
      } else if (hours > 0) {
        setTimeLeft(`${hours}h ${minutes}m ${seconds}s`);
      } else {
        setTimeLeft(`${minutes}m ${seconds}s`);
      }
    }, 1000);

    return () => clearInterval(timer);
  }, [endTime]);

  return (
    <div
      className={`flex items-center gap-2 text-lg font-bold ${
        isUrgent ? "text-red-600 animate-pulse" : "text-orange-600"
      }`}
    >
      <Clock className="h-5 w-5" />
      {timeLeft}
      {isUrgent && (
        <span className="text-sm font-normal">(🕒 Auction Ends Soon!)</span>
      )}
    </div>
  );
}

function BiddingPanel({ listing }: { listing: ListingDetails }) {
  const [bidAmount, setBidAmount] = useState("");
  const [maxBid, setMaxBid] = useState("");
  const [autoBidEnabled, setAutoBidEnabled] = useState(false);
  const [isWatching, setIsWatching] = useState(false);

  const formatPrice = (price: number) => {
    return `Rs. ${(price / 1000000).toFixed(1)}M`;
  };

  const minBid = listing.currentBid + 100000; // Rs. 100,000 increment

  return (
    <Card className="sticky top-4">
      <CardHeader>
        <div className="flex justify-between items-start">
          <div>
            <div className="text-3xl font-bold text-green-600">
              {formatPrice(listing.currentBid)}
            </div>
            <div className="text-sm text-gray-600">
              Current bid • {listing.bids} bids
            </div>
          </div>
          <div className="text-right">
            <CountdownTimer endTime={listing.endTime} />
            <div className="flex items-center gap-1 text-sm text-gray-500 mt-1">
              <Eye className="h-4 w-4" />
              {listing.watchers} watching
            </div>
          </div>
        </div>
      </CardHeader>

      <CardContent className="space-y-4">
        {listing.auctionType === "Reserve" && listing.reservePrice && (
          <Alert>
            <AlertTriangle className="h-4 w-4" />
            <AlertDescription>
              Reserve price: {formatPrice(listing.reservePrice)} (not yet met)
            </AlertDescription>
          </Alert>
        )}

        <div className="space-y-3">
          <div>
            <label className="text-sm font-medium">Place Bid</label>
            <Input
              type="number"
              placeholder={`Min: ${formatPrice(minBid)}`}
              value={bidAmount}
              onChange={(e) => setBidAmount(e.target.value)}
            />
            <div className="text-xs text-gray-500 mt-1">
              Minimum bid: {formatPrice(minBid)}
            </div>
          </div>

          <Button className="w-full" size="lg">
            Place Bid
          </Button>

          <div className="border-t pt-3">
            <div className="flex items-center space-x-2 mb-3">
              <Checkbox
                id="auto-bid"
                checked={autoBidEnabled}
                onCheckedChange={(checked) =>
                  setAutoBidEnabled(checked === true)
                }
              />
              <label htmlFor="auto-bid" className="text-sm font-medium">
                Enable Auto-Bidding
              </label>
            </div>

            {autoBidEnabled && (
              <div>
                <Input
                  type="number"
                  placeholder="Maximum bid amount"
                  value={maxBid}
                  onChange={(e) => setMaxBid(e.target.value)}
                />
                <div className="text-xs text-gray-500 mt-1">
                  We&apos;ll bid automatically up to this amount in Rs. 100,000
                  increments
                </div>
              </div>
            )}
          </div>

          <div className="flex gap-2">
            <Button
              variant="outline"
              className="flex-1 bg-transparent"
              onClick={() => setIsWatching(!isWatching)}
            >
              <Heart
                className={`h-4 w-4 mr-2 ${
                  isWatching ? "fill-current text-red-500" : ""
                }`}
              />
              {isWatching ? "Watching" : "Watch"}
            </Button>
            <Button variant="outline" size="icon">
              <Share2 className="h-4 w-4" />
            </Button>
          </div>
        </div>

        <Alert className="bg-blue-50 border-blue-200">
          <CheckCircle className="h-4 w-4 text-blue-600" />
          <AlertDescription className="text-blue-800">
            <strong>Buyer Protection:</strong> Credit card pre-authorization
            required. Buyer&apos;s fee (2.5-3.5%) applies only if you win.
          </AlertDescription>
        </Alert>
      </CardContent>
    </Card>
  );
}

export default function ListingClient() {
  const [listing, setListing] = useState<ListingDetails | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedImage, setSelectedImage] = useState(0);
  const params = useParams();
  const id = params.id;

  const API_URL = process.env.NEXT_PUBLIC_API_URL;

  useEffect(() => {
    if (!id) return;

    axios
      .get(`${API_URL}/vehicles/${id}`)
      .then((res) => {
        const vehicle: Vehicle = res.data;
        const transformedListing: ListingDetails = {
          ...vehicle,
          title: `${vehicle.year} ${vehicle.make.name} ${vehicle.model.name}`,
          photos: vehicle.photos.map((photo) => {
            try {
              const urlParams = new URLSearchParams(new URL(photo.url).search);
              const mediaUrl = urlParams.get("mediaurl");
              return { ...photo, url: mediaUrl || photo.url };
            } catch (e) {
              console.error("Error parsing image URL:", e);
              return photo;
            }
          }),
          currentBid: 0, // Placeholder
          endTime: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000), // Placeholder
          watchers: 0, // Placeholder
          bids: 0, // Placeholder
          features: [
            // Placeholder
            "Hybrid Engine",
            "Automatic Transmission",
            "Air Conditioning",
            "Power Steering",
          ],
          seller: {
            // Placeholder
            name: "John Doe",
            rating: 4.8,
            totalSales: 10,
          },
          bidHistory: [], // Placeholder
        };
        setListing(transformedListing);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, [id, API_URL]);

  const formatPrice = (price: number) => {
    return `Rs. ${(price / 1000000).toFixed(1)}M`;
  };

  if (loading) return <div>Loading listing details...</div>;
  if (error) return <div>Error: {error}</div>;
  if (!listing) return <div>Listing not found.</div>;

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
                  Back to Listings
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
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Title and Badges */}
            <div>
              <div className="flex gap-2 mb-3">
                {listing.certificationStatus === "CERTIFIED" && (
                  <Badge className="bg-green-600 hover:bg-green-700">
                    🚗 Platform Certified
                  </Badge>
                )}
                <Badge
                  variant={
                    listing.auctionType === "NO_RESERVE"
                      ? "destructive"
                      : "secondary"
                  }
                >
                  {listing.auctionType.replace(/_/g, " ")}
                </Badge>
                <Badge variant="outline">🔥 Hot Listing</Badge>
              </div>

              <h1 className="text-3xl font-bold text-gray-900 mb-2">
                {listing.title}
              </h1>

              <div className="flex items-center gap-6 text-gray-600">
                <span>{listing.mileage.toLocaleString()} km</span>
                <span>{listing.transmission}</span>
                <span className="flex items-center gap-1">
                  <Fuel className="h-4 w-4" />
                  {listing.fuelType}
                </span>
                <span className="flex items-center gap-1">
                  <MapPin className="h-4 w-4" />
                  {listing.location.district}
                </span>
              </div>
            </div>

            {/* Image Gallery */}
            <Card>
              <CardContent className="p-0">
                <div className="relative">
                  <Image
                    src={
                      listing.photos[selectedImage]?.url || "/placeholder.svg"
                    }
                    alt={listing.title}
                    width={600}
                    height={400}
                    className="w-full h-96 object-cover rounded-t-lg"
                  />
                  <div className="absolute top-4 right-4 bg-black/70 text-white px-3 py-1 rounded-full text-sm">
                    {listing?.photos?.length > 0
                      ? `${selectedImage + 1} / ${listing.photos.length}`
                      : `0 / 0`}
                  </div>
                  <div className="absolute bottom-4 right-4 flex gap-2">
                    <Button size="sm" variant="secondary">
                      <Camera className="h-4 w-4 mr-2" />
                      View All Photos
                    </Button>
                    <Button size="sm" variant="secondary">
                      <Play className="h-4 w-4 mr-2" />
                      Video Tour
                    </Button>
                  </div>
                </div>

                <div className="p-4">
                  <div className="flex gap-2 overflow-x-auto">
                    {listing.photos.map((photo, index) => (
                      <button
                        key={photo.id}
                        onClick={() => setSelectedImage(index)}
                        className={`flex-shrink-0 w-20 h-16 rounded border-2 overflow-hidden ${
                          selectedImage === index
                            ? "border-blue-500"
                            : "border-gray-200"
                        }`}
                      >
                        <Image
                          src={photo.url || "/placeholder.svg"}
                          alt={`${listing.title} ${index + 1}`}
                          width={600}
                          height={400}
                          className="w-full h-full object-cover"
                        />
                      </button>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Details Tabs */}
            <Tabs defaultValue="description" className="w-full">
              <TabsList className="grid w-full grid-cols-4">
                <TabsTrigger value="description">Description</TabsTrigger>
                <TabsTrigger value="features">Features</TabsTrigger>
                <TabsTrigger value="bids">Bid History</TabsTrigger>
                <TabsTrigger value="comments">Comments</TabsTrigger>
              </TabsList>

              <TabsContent value="description" className="space-y-4">
                <Card>
                  <CardContent className="p-6">
                    <p className="text-gray-700 leading-relaxed">
                      {listing.description}
                    </p>

                    <div className="mt-6 grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <span className="font-medium">Make:</span>{" "}
                        {listing.make.name}
                      </div>
                      <div>
                        <span className="font-medium">Model:</span>{" "}
                        {listing.model.name}
                      </div>
                      <div>
                        <span className="font-medium">Year:</span>{" "}
                        {listing.year}
                      </div>
                      <div>
                        <span className="font-medium">Mileage:</span>{" "}
                        {listing.mileage.toLocaleString()} km
                      </div>
                      <div>
                        <span className="font-medium">Transmission:</span>{" "}
                        {listing.transmission}
                      </div>
                      <div>
                        <span className="font-medium">Fuel Type:</span>{" "}
                        {listing.fuelType}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="features">
                <Card>
                  <CardContent className="p-6">
                    <div className="grid grid-cols-2 gap-3">
                      {listing.features.map((feature, index) => (
                        <div key={index} className="flex items-center gap-2">
                          <CheckCircle className="h-4 w-4 text-green-600" />
                          <span>{feature}</span>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="bids">
                <Card>
                  <CardContent className="p-6">
                    <div className="space-y-3">
                      {listing.bidHistory.length > 0 ? (
                        listing.bidHistory.map((bid, index) => (
                          <div
                            key={index}
                            className="flex justify-between items-center py-2 border-b last:border-b-0"
                          >
                            <div>
                              <div className="font-medium">
                                {formatPrice(bid.amount)}
                              </div>
                              <div className="text-sm text-gray-500">
                                {bid.bidder}
                              </div>
                            </div>
                            <div className="text-sm text-gray-500">
                              {bid.time}
                            </div>
                          </div>
                        ))
                      ) : (
                        <p>No bids yet.</p>
                      )}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="comments">
                <Card>
                  <CardContent className="p-6">
                    <div className="space-y-4">
                      <div className="flex items-center gap-2 text-gray-500">
                        <MessageCircle className="h-4 w-4" />
                        <span>💡 Seller Comments Enabled</span>
                      </div>
                      <div className="text-center py-8 text-gray-500">
                        No comments yet. Be the first to ask a question!
                      </div>
                      <div className="border-t pt-4">
                        <Input placeholder="Ask a question about this vehicle..." />
                        <Button className="mt-2" size="sm">
                          Post Comment
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>

          {/* Bidding Panel */}
          <div>
            <BiddingPanel listing={listing} />

            {/* Seller Info */}
            <Card className="mt-6">
              <CardHeader>
                <CardTitle>Seller Information</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span>Seller:</span>
                    <span className="font-medium">{listing.seller.name}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Rating:</span>
                    <span className="font-medium">
                      ⭐ {listing.seller.rating}/5
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span>Total Sales:</span>
                    <span className="font-medium">
                      {listing.seller.totalSales} vehicles
                    </span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
