export interface DisplayListing {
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

export interface Vehicle {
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
