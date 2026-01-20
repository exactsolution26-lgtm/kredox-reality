"use client";

import { useState, useEffect } from "react";
import { addLead, getAllLeads } from "../data/leads";
import { routeEnquiryToAdmin } from "../utils/contactRouting";
import { errorReplay } from "../utils/errorReplay";

type EnquiryFormProps = {
  propertyId?: string; // Optional: for property-specific enquiries
  propertyCategory?: "Residential" | "Commercial"; // For conditional fields
};

const ZONES = ["South", "North", "East", "West", "Central"];
const BHK_OPTIONS = [1, 2, 3, 4, 5];
const COMMERCIAL_TYPES = ["Office", "Shop", "Showroom", "Warehouse", "Godown", "Industrial"];

// Localities by zone
const LOCALITIES_BY_ZONE: Record<string, string[]> = {
  South: ["GK-1", "GK-2", "Vasant Kunj", "Saket", "Hauz Khas", "Defence Colony", "Lajpat Nagar", "Greater Kailash", "Nehru Place"],
  North: ["Rohini", "Pitampura", "Model Town", "Kamla Nagar", "Civil Lines", "Kashmere Gate", "Shalimar Bagh"],
  East: ["Mayur Vihar", "Preet Vihar", "Laxmi Nagar", "Yamuna Vihar", "Geeta Colony", "Shahdara", "Seelampur"],
  West: ["Rajouri Garden", "Janakpuri", "Dwarka", "Paschim Vihar", "Punjabi Bagh", "Subhash Nagar", "Kirti Nagar"],
  Central: ["Karol Bagh", "Connaught Place", "Paharganj", "Daryaganj", "Chandni Chowk", "Old Delhi", "New Delhi"],
};

export default function EnquiryForm({ propertyId, propertyCategory }: EnquiryFormProps) {
  // Get source page (soft feedback capture - stored silently)
  const [sourcePage] = useState<string>(() => {
    if (typeof window !== 'undefined') {
      return window.location.pathname;
    }
    return propertyId ? `/property/${propertyId}` : '/';
  });

  const [formData, setFormData] = useState({
    name: "",
    mobile: "",
    budget: "",
    preferredZones: [] as string[],
    preferredLocalities: [] as string[],
    bhk: [] as number[],
    commercialTypes: [] as string[],
    areaRequirement: "",
    category: propertyCategory || "Residential", // Default to Residential
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitMessage, setSubmitMessage] = useState<string>("");
  const [lastSubmitTime, setLastSubmitTime] = useState<number>(0);
  const [submitCount, setSubmitCount] = useState<number>(0);

  // Rate limiting: max 3 submissions per minute
  const RATE_LIMIT_WINDOW = 60000; // 1 minute
  const MAX_SUBMISSIONS = 3;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Rate limiting check
    const now = Date.now();
    if (now - lastSubmitTime < RATE_LIMIT_WINDOW) {
      if (submitCount >= MAX_SUBMISSIONS) {
        // Silent failure on spam - don't show error message
        return;
      }
      setSubmitCount(prev => prev + 1);
    } else {
      // Reset counter if outside window
      setSubmitCount(1);
    }
    setLastSubmitTime(now);

    setIsSubmitting(true);
    setSubmitMessage("");

    try {
      // Validate required fields
      if (!formData.name.trim()) {
        setSubmitMessage("Please enter your name");
        setIsSubmitting(false);
        return;
      }

      if (!formData.mobile.trim()) {
        setSubmitMessage("Please enter your mobile number");
        setIsSubmitting(false);
        return;
      }

      // Basic mobile validation (10 digits)
      const mobileRegex = /^[0-9]{10}$/;
      if (!mobileRegex.test(formData.mobile.trim())) {
        setSubmitMessage("Please enter a valid 10-digit mobile number");
        setIsSubmitting(false);
        return;
      }

          // Create lead object (with source page for soft feedback capture)
          const newLead = addLead({
            name: formData.name.trim(),
            mobile: formData.mobile.trim(),
            propertyId: propertyId,
            preferredZones: formData.preferredZones.length > 0 ? formData.preferredZones : undefined,
            preferredLocalities: formData.preferredLocalities.length > 0 ? formData.preferredLocalities : undefined,
            budget: formData.budget ? Number(formData.budget) : undefined,
            bhk: formData.category === "Residential" && formData.bhk.length > 0 ? formData.bhk : undefined,
            commercialTypes: formData.category === "Commercial" && formData.commercialTypes.length > 0 ? formData.commercialTypes : undefined,
            areaRequirement: formData.areaRequirement ? Number(formData.areaRequirement) : undefined,
            leadStatus: "New",
            sourcePage: sourcePage, // Soft feedback capture - stored silently
          });

          // Route enquiry to admin inbox (with fallback logging)
          await routeEnquiryToAdmin({
            name: formData.name.trim(),
            mobile: formData.mobile.trim(),
            propertyId: propertyId,
            preferredZones: formData.preferredZones.length > 0 ? formData.preferredZones : undefined,
            preferredLocalities: formData.preferredLocalities.length > 0 ? formData.preferredLocalities : undefined,
            budget: formData.budget ? Number(formData.budget) : undefined,
            bhk: formData.category === "Residential" && formData.bhk.length > 0 ? formData.bhk : undefined,
            commercialTypes: formData.category === "Commercial" && formData.commercialTypes.length > 0 ? formData.commercialTypes : undefined,
            areaRequirement: formData.areaRequirement ? Number(formData.areaRequirement) : undefined,
          });

      // Show minimal success message (no animation, no emojis)
      setSubmitMessage(
        `Thank you ${formData.name.trim()}. We'll get back to you soon.`
      );
      
      // Scroll to success message
      setTimeout(() => {
        const messageElement = document.getElementById("submit-message");
        if (messageElement) {
          messageElement.scrollIntoView({ behavior: "smooth", block: "center" });
        }
      }, 100);
      
      // Reset form after delay
      setTimeout(() => {
        setFormData({
          name: "",
          mobile: "",
          budget: "",
          preferredZones: [],
          preferredLocalities: [],
          bhk: [],
          commercialTypes: [],
          areaRequirement: "",
          category: propertyCategory || "Residential",
        });
        setSubmitMessage("");
      }, 5000); // Increased to 5 seconds for better visibility
    } catch (error) {
      // Store failed action for error replay support
      const errorId = errorReplay.storeFailedAction(
        'enquiry_submit',
        {
          name: formData.name.trim(),
          mobile: formData.mobile.trim(),
          propertyId: propertyId,
          sourcePage: sourcePage,
        },
        error instanceof Error ? error : new Error(String(error)),
        sourcePage
      );

      setSubmitMessage("Something went wrong. Please try again.");
      console.error('Enquiry submission failed:', errorId);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleZoneToggle = (zone: string) => {
    setFormData((prev) => ({
      ...prev,
      preferredZones: prev.preferredZones.includes(zone)
        ? prev.preferredZones.filter((z) => z !== zone)
        : [...prev.preferredZones, zone],
    }));
  };

  const handleBhkToggle = (bhk: number) => {
    setFormData((prev) => ({
      ...prev,
      bhk: prev.bhk.includes(bhk)
        ? prev.bhk.filter((b) => b !== bhk)
        : [...prev.bhk, bhk],
    }));
  };

  const handleCommercialTypeToggle = (type: string) => {
    setFormData((prev) => ({
      ...prev,
      commercialTypes: prev.commercialTypes.includes(type)
        ? prev.commercialTypes.filter((t) => t !== type)
        : [...prev.commercialTypes, type],
    }));
  };

  const handleLocalityToggle = (locality: string) => {
    setFormData((prev) => ({
      ...prev,
      preferredLocalities: prev.preferredLocalities.includes(locality)
        ? prev.preferredLocalities.filter((l) => l !== locality)
        : [...prev.preferredLocalities, locality],
    }));
  };

  // Get available localities based on selected zones
  const getAvailableLocalities = (): string[] => {
    if (formData.preferredZones.length === 0) return [];
    const allLocalities: string[] = [];
    formData.preferredZones.forEach((zone) => {
      const localities = LOCALITIES_BY_ZONE[zone] || [];
      allLocalities.push(...localities);
    });
    // Remove duplicates
    return [...new Set(allLocalities)];
  };

  return (
    <section className="px-6 md:px-12 lg:px-20 py-20 bg-[#0b1224]">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl font-bold mb-8">Enquire Now</h2>

        <div className="bg-white/10 p-8 rounded-2xl max-w-3xl">
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Basic Client Details - Required */}
          <div>
            <label htmlFor="name" className="block text-sm font-medium text-slate-300 mb-2">
              Name <span className="text-red-400">*</span>
            </label>
            <input
              type="text"
              id="name"
              name="name"
              placeholder="Enter your name"
              value={formData.name}
              onChange={handleInputChange}
              required
              aria-label="Enter your name"
              className="w-full p-3 rounded-lg bg-white text-black placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          <div>
            <label htmlFor="mobile" className="block text-sm font-medium text-slate-300 mb-2">
              Mobile Number <span className="text-red-400">*</span>
            </label>
            <input
              type="tel"
              id="mobile"
              name="mobile"
              placeholder="10-digit mobile number"
              value={formData.mobile}
              onChange={handleInputChange}
              required
              maxLength={10}
              aria-label="Enter your 10-digit mobile number"
              className="w-full p-3 rounded-lg bg-white text-black placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          {/* Category Selection (if not provided via prop) */}
          {!propertyCategory && (
            <div>
              <label htmlFor="category" className="block text-sm font-medium text-slate-300 mb-2">
                Property Category
              </label>
              <select
                id="category"
                name="category"
                value={formData.category}
                onChange={handleInputChange}
                className="w-full p-3 rounded-lg bg-white text-black focus:outline-none focus:ring-2 focus:ring-indigo-500"
              >
                <option value="Residential">Residential</option>
                <option value="Commercial">Commercial</option>
              </select>
            </div>
          )}

          {/* Common Requirement Fields */}
          <div>
            <label htmlFor="budget" className="block text-sm font-medium text-slate-300 mb-2">
              Budget (₹)
            </label>
            <input
              type="number"
              id="budget"
              name="budget"
              placeholder="Enter your budget"
              value={formData.budget}
              onChange={handleInputChange}
              min="0"
              className="w-full p-3 rounded-lg bg-white text-black placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">
              Preferred Location (Zones)
            </label>
            <div className="flex flex-wrap gap-2">
              {ZONES.map((zone) => (
                <button
                  key={zone}
                  type="button"
                  onClick={() => handleZoneToggle(zone)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium ${
                    formData.preferredZones.includes(zone)
                      ? "bg-indigo-600 text-white"
                      : "bg-white/20 text-slate-300 hover:bg-white/30"
                  }`}
                  style={{ transition: 'all 0.5s ease' }}
                >
                  {zone} Delhi
                </button>
              ))}
            </div>
          </div>

          {/* Localities - Show only if zones are selected */}
          {formData.preferredZones.length > 0 && (
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">
                Preferred Localities (Select multiple)
              </label>
              <div className="flex flex-wrap gap-2">
                {getAvailableLocalities().map((locality) => (
                  <button
                    key={locality}
                    type="button"
                    onClick={() => handleLocalityToggle(locality)}
                    className={`px-4 py-2 rounded-lg text-sm font-medium ${
                      formData.preferredLocalities.includes(locality)
                        ? "bg-indigo-600 text-white"
                        : "bg-white/20 text-slate-300 hover:bg-white/30"
                    }`}
                    style={{ transition: 'all 0.5s ease' }}
                  >
                    {locality}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Residential-Only Fields */}
          {formData.category === "Residential" && (
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">
                Bedrooms (BHK)
              </label>
              <div className="flex flex-wrap gap-2">
                {BHK_OPTIONS.map((bhk) => (
                  <button
                    key={bhk}
                    type="button"
                    onClick={() => handleBhkToggle(bhk)}
                    className={`px-4 py-2 rounded-lg text-sm font-medium ${
                      formData.bhk.includes(bhk)
                        ? "bg-indigo-600 text-white"
                        : "bg-white/20 text-slate-300 hover:bg-white/30"
                    }`}
                    style={{ transition: 'all 0.5s ease' }}
                  >
                    {bhk === 5 ? "5+" : `${bhk} BHK`}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Commercial-Only Fields */}
          {formData.category === "Commercial" && (
            <>
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">
                  Commercial Property Type
                </label>
                <div className="flex flex-wrap gap-2">
                  {COMMERCIAL_TYPES.map((type) => (
                    <button
                      key={type}
                      type="button"
                      onClick={() => handleCommercialTypeToggle(type)}
                      className={`px-4 py-2 rounded-lg text-sm font-medium ${
                        formData.commercialTypes.includes(type)
                          ? "bg-indigo-600 text-white"
                          : "bg-white/20 text-slate-300 hover:bg-white/30"
                      }`}
                      style={{ transition: 'all 0.5s ease' }}
                    >
                      {type}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label htmlFor="areaRequirement" className="block text-sm font-medium text-slate-300 mb-2">
                  Area Requirement (sq ft)
                </label>
                <input
                  type="number"
                  id="areaRequirement"
                  name="areaRequirement"
                  placeholder="Enter area in sq ft"
                  value={formData.areaRequirement}
                  onChange={handleInputChange}
                  min="0"
                  className="w-full p-3 rounded-lg bg-white text-black placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>
            </>
          )}

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full bg-indigo-600 text-white px-6 py-4 rounded-lg hover:bg-indigo-700 font-semibold disabled:opacity-50 disabled:cursor-not-allowed text-lg shadow-lg"
            style={{ transition: 'all 0.5s ease' }}
          >
            {isSubmitting ? (
              <span className="flex items-center justify-center gap-2">
                Submitting...
              </span>
            ) : (
              "Submit Enquiry"
            )}
          </button>
          
          {submitMessage && (
            <div
              id="submit-message"
              className={`p-4 rounded-lg text-base font-medium border-2 ${
                submitMessage.includes("Thank you")
                  ? "bg-green-500/30 text-green-300 border-green-500/50 shadow-lg shadow-green-500/20"
                  : "bg-red-500/30 text-red-300 border-red-500/50 shadow-lg shadow-red-500/20"
              }`}
              style={{ transition: 'all 0.5s ease' }}
            >
              <p>{submitMessage}</p>
            </div>
          )}
        </form>
        </div>
      </div>
    </section>
  );
}
