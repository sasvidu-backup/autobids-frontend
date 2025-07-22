"use client"

import { useState, useEffect } from "react";
import axios from "axios";
import { DisplayListing, Vehicle } from "@/types";

export function useVehicleData() {
  const [vehicles, setVehicles] = useState<DisplayListing[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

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
        setVehicles(mappedListings);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, [API_URL]);

  return { vehicles, loading, error };
}