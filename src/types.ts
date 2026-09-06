export type Role = 'farmer' | 'buyer' | null;

export type CropName = 'Tomato' | 'Potato' | 'Onion' | 'Wheat' | 'Rice';

export type Grade = 'A' | 'B' | 'C';

export type DemandLevel = 'HIGH' | 'MEDIUM' | 'LOW';

export type ListingStatus = 'Active' | 'Sold' | 'Pending';

export type OrderStatus =
  | 'Confirmed'
  | 'Advance Secured'
  | 'Pickup Scheduled'
  | 'Delivered'
  | 'Completed';

export interface Listing {
  id: string;
  crop: CropName;
  image: string;
  quantityKg: number;
  recommendedPrice: number;
  askingPrice: number;
  location: string;
  harvestDate: string;
  grade: Grade;
  qualityScore: number;
  freshness: 'High' | 'Medium' | 'Low';
  defects: 'Low' | 'Medium' | 'High';
  demand: DemandLevel;
  status: ListingStatus;
  farmerName: string;
  farmerRating: number;
  farmerId: string;
  description?: string;
}

export interface Order {
  id: string;
  listingId: string;
  crop: CropName;
  image: string;
  quantityKg: number;
  pricePerKg: number;
  totalAmount: number;
  advancePercent: number;
  advanceAmount: number;
  remainingAmount: number;
  status: OrderStatus;
  buyerName: string;
  buyerLocation: string;
  farmerName: string;
  farmerLocation: string;
  createdAt: string;
  advancePaid: boolean;
  advanceRequested: boolean;
}

export interface MarketPrice {
  crop: CropName;
  pricePerKg: number;
  change: number;
  unit: string;
}

export interface DemandPoint {
  location: string;
  crop: CropName;
  demand: DemandLevel;
}
