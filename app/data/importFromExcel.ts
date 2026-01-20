// app/data/importFromExcel.ts
// Excel row to Property conversion logic

import type { Property, PropertyCategory } from "./properties";

// Excel row type (minimal shape from Excel)
export type ExcelRow = {
  owner_mobile: string;
  address: string;
  property_category?: PropertyCategory;
  // Add other Excel fields as needed
};

// Convert single Excel row to Property
export function excelRowToProperty(row: ExcelRow): Property {
  // Generate ID (string)
  const id = `excel-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;

  // Default category if missing → "Residential"
  const category: PropertyCategory = row.property_category || "Residential";

  // Build Property object with defaults
  const property: Property = {
    id: id, // Generated string
    title: "", // Empty, will be set later
    category: category, // Default "Residential" if missing
    propertyType: "", // Empty
    dealType: "Sale", // Required by Property interface, default to "Sale"
    ownershipType: undefined, // Empty
    price: undefined, // Empty
    bhk: undefined, // Empty
    city: "Delhi", // Locked default
    zone: "Central", // Default zone
    areas: [], // Empty array
    address: row.address || "", // From Excel
    status: "Draft", // Locked default
  };

  return property;
}

// Check if property is duplicate (same owner_mobile + address)
// Note: Property interface doesn't have owner_mobile field
// For now, checking by address only. In production, add owner_mobile to Property interface
function isDuplicate(
  existingProperty: Property,
  ownerMobile: string,
  address: string
): boolean {
  // Check by address (normalized)
  const existingAddress = existingProperty.address.toLowerCase().trim();
  const newAddress = address.toLowerCase().trim();
  
  // If addresses match, consider it duplicate
  // Note: Duplicate detection based on address matching
  return existingAddress === newAddress && existingAddress !== "";
}

// Bulk import function: Merge Excel rows with existing properties
export function bulkImportFromExcel(
  existingProperties: Property[],
  excelRows: ExcelRow[]
): Property[] {
  // Start with existing properties
  const mergedProperties: Property[] = [...existingProperties];

  // Process each Excel row
  for (const row of excelRows) {
    // Check for duplicate (same owner_mobile + address)
    const isDuplicateFound = mergedProperties.some((existingProp) =>
      isDuplicate(existingProp, row.owner_mobile, row.address)
    );

    // Skip if duplicate found
    if (isDuplicateFound) {
      continue;
    }

    // Convert Excel row to Property
    const newProperty = excelRowToProperty(row);

    // Add to merged array
    mergedProperties.push(newProperty);
  }

  return mergedProperties;
}
