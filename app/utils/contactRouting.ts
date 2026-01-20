// Contact routing - route enquiries to correct admin inbox
// Fallback logging on failure

import { monitoring } from './monitoring';

// SECURITY: Server-side only - not exposed to client
const ADMIN_EMAIL = process.env.ADMIN_EMAIL || 'admin@kredoxreality.com';
const ADMIN_MOBILE = process.env.ADMIN_MOBILE || '+91-XXXXXXXXXX';

interface EnquiryData {
  name: string;
  mobile: string;
  propertyId?: string;
  preferredZones?: string[];
  preferredLocalities?: string[];
  budget?: number;
  bhk?: number[];
  commercialTypes?: string[];
  areaRequirement?: number;
}

/**
 * Route enquiry to admin inbox
 * In production, this would send email/SMS
 * Currently logs to monitoring service as fallback
 */
export async function routeEnquiryToAdmin(enquiryData: EnquiryData): Promise<boolean> {
  try {
    // In production: Send email/SMS to admin
    // Example: await sendEmail(ADMIN_EMAIL, 'New Property Enquiry', formatEnquiryEmail(enquiryData));
    // Example: await sendSMS(ADMIN_MOBILE, formatEnquirySMS(enquiryData));

    // Fallback: Log to monitoring service
    monitoring.trackError(
      new Error('Enquiry submitted'), // Not actually an error, just using monitoring
      {
        type: 'enquiry',
        name: enquiryData.name,
        mobile: enquiryData.mobile,
        propertyId: enquiryData.propertyId || 'general',
        hasPreferences: !!(enquiryData.preferredZones || enquiryData.budget),
      },
      enquiryData.propertyId ? `/property/${enquiryData.propertyId}` : '/'
    );

    // Log to console in development
    if (process.env.NODE_ENV === 'development') {
      console.log('[Contact Routing] New enquiry:', {
        name: enquiryData.name,
        mobile: enquiryData.mobile,
        propertyId: enquiryData.propertyId,
        timestamp: new Date().toISOString(),
      });
    }

    return true;
  } catch (error) {
    // Fallback logging on failure
    console.error('[Contact Routing] Failed to route enquiry:', error);
    monitoring.trackError(
      error instanceof Error ? error : new Error('Unknown routing error'),
      { enquiryData, timestamp: new Date().toISOString() },
      '/'
    );
    return false;
  }
}

/**
 * Format enquiry data for email
 */
function formatEnquiryEmail(data: EnquiryData): string {
  return `
New Property Enquiry

Name: ${data.name}
Mobile: ${data.mobile}
Property ID: ${data.propertyId || 'General Enquiry'}
${data.preferredZones ? `Preferred Zones: ${data.preferredZones.join(', ')}` : ''}
${data.preferredLocalities ? `Preferred Localities: ${data.preferredLocalities.join(', ')}` : ''}
${data.budget ? `Budget: ₹${data.budget.toLocaleString('en-IN')}` : ''}
${data.bhk ? `BHK: ${data.bhk.join(', ')}` : ''}
${data.commercialTypes ? `Commercial Types: ${data.commercialTypes.join(', ')}` : ''}
${data.areaRequirement ? `Area Requirement: ${data.areaRequirement} sq ft` : ''}

Timestamp: ${new Date().toISOString()}
  `.trim();
}

/**
 * Format enquiry data for SMS
 */
function formatEnquirySMS(data: EnquiryData): string {
  return `New enquiry from ${data.name} (${data.mobile}). ${data.propertyId ? `Property: ${data.propertyId}` : 'General enquiry'}`;
}
