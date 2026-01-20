// app/data/properties.ts
// SINGLE SOURCE OF TRUTH FOR WEBSITE DATA

// ⚠️ IMPORTANT RULES (DO NOT VIOLATE):
// - Only 1 property can have isSignature === true
// - Maximum 3 properties can have isFeatured === true
// - Violating these rules will cause rendering issues

export type PropertyStatus =
  | "Draft"
  | "Available"
  | "Sold"
  | "Rented"
  | "Archived";

export type PropertyCategory = "Residential" | "Commercial";

export type OwnershipType = "Freehold" | "Leasehold";

export interface Property {
  id: string;

  // BASIC
  title: string;
  category: PropertyCategory;
  propertyType: string;

  // DEAL
  dealType: "Sale" | "Rent";
  ownershipType?: OwnershipType; // Sale only

  // PRICE
  price?: number; // INR exact number

  // RESIDENTIAL
  bhk?: number;

  // LOCATION
  city: "Delhi";
  zone: "South" | "North" | "East" | "West" | "Central";
  areas: string[];
  address: string;

  // STATUS
  status: PropertyStatus;
  statusChangedAt?: string; // ISO date for Sold / Rented

  // FEATURED & SIGNATURE FLAGS
  isSignature?: boolean; // Only 1 property should have this === true
  isFeatured?: boolean; // Maximum 3 properties should have this === true
}

// ---------------- DEMO DATA (PREMIUM SAMPLE PROPERTIES) ----------------

// Demo mode: Premium sample properties (3-5 properties)
// Data looks real, not dummy - ready for client demo
export const properties: Property[] = [
  {
    id: "1",
    title: "Luxury 3 BHK Builder Floor in Greater Kailash I",
    category: "Residential",
    propertyType: "Builder Floor",
    dealType: "Sale",
    ownershipType: "Freehold",
    price: 12500000,
    bhk: 3,
    city: "Delhi",
    zone: "South",
    areas: ["GK-1", "GK-2"],
    address: "Greater Kailash 1, New Delhi",
    status: "Available",
    isSignature: true, // Only 1 signature property
    isFeatured: true, // Featured property (max 3)
  },
  {
    id: "2",
    title: "Premium 2 BHK Apartment in Karol Bagh",
    category: "Residential",
    propertyType: "Apartment",
    dealType: "Rent",
    price: 45000,
    bhk: 2,
    city: "Delhi",
    zone: "Central",
    areas: ["Karol Bagh"],
    address: "Karol Bagh, New Delhi",
    status: "Available",
    isFeatured: true, // Featured property (max 3)
  },
  {
    id: "3",
    title: "Executive Office Space in Rajouri Garden",
    category: "Commercial",
    propertyType: "Office",
    dealType: "Rent",
    price: 95000,
    city: "Delhi",
    zone: "West",
    areas: ["Rajouri Garden"],
    address: "Rajouri Garden, New Delhi",
    status: "Available",
    isFeatured: true, // Featured property (max 3)
  },
  {
    id: "4",
    title: "Ultra-Luxury 4 BHK Villa in Vasant Kunj",
    category: "Residential",
    propertyType: "Villa",
    dealType: "Sale",
    ownershipType: "Freehold",
    price: 25000000,
    bhk: 4,
    city: "Delhi",
    zone: "South",
    areas: ["Vasant Kunj"],
    address: "Vasant Kunj, New Delhi",
    status: "Draft",
  },
  {
    id: "5",
    title: "Premium 3 BHK Penthouse in Defence Colony",
    category: "Residential",
    propertyType: "Penthouse",
    dealType: "Sale",
    ownershipType: "Freehold",
    price: 18500000,
    bhk: 3,
    city: "Delhi",
    zone: "South",
    areas: ["Defence Colony"],
    address: "Defence Colony, New Delhi",
    status: "Available",
  },
];
