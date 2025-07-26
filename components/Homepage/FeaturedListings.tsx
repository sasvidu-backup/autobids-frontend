"use client"

import ListingCard from "@/components/Homepage/ListingCard";
import { useVehicleData } from "@/components/backend/vehicles";

export default function FeaturedListings() {
  const { vehicles: featuredListings, loading, error } = useVehicleData();

  if (loading) return <div>Loading featured listings...</div>;
  if (error) return <div>Error loading featured listings: {error}</div>;

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {featuredListings.map((listing) => (
        <ListingCard key={listing.id} listing={listing} />
      ))}
    </div>
  );
}