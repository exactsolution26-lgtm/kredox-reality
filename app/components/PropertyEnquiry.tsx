"use client";

import { useState } from "react";
import { addLead, getAllLeads } from "../data/leads";
import { routeEnquiryToAdmin } from "../utils/contactRouting";
import { errorReplay } from "../utils/errorReplay";

type PropertyEnquiryProps = {
  propertyId: string;
};

export default function PropertyEnquiry({ propertyId }: PropertyEnquiryProps) {
  // Get source page (soft feedback capture - stored silently)
  const [sourcePage] = useState<string>(() => {
    if (typeof window !== 'undefined') {
      return window.location.pathname;
    }
    return `/property/${propertyId}`;
  });

  const [formData, setFormData] = useState({
    name: "",
    mobile: "",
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
      setSubmitCount(1);
    }
    setLastSubmitTime(now);

    setIsSubmitting(true);
    setSubmitMessage("");

    try {
      if (!formData.name.trim() || !formData.mobile.trim()) {
        setSubmitMessage("Please fill all fields");
        setIsSubmitting(false);
        return;
      }

      const mobileRegex = /^[0-9]{10}$/;
      if (!mobileRegex.test(formData.mobile.trim())) {
        setSubmitMessage("Please enter a valid 10-digit mobile number");
        setIsSubmitting(false);
        return;
      }

      const newLead = addLead({
        name: formData.name.trim(),
        mobile: formData.mobile.trim(),
        propertyId: propertyId,
        leadStatus: "New",
        sourcePage: sourcePage, // Soft feedback capture - stored silently
      });

      // Show minimal success message (no animation, no emojis)
      setSubmitMessage(`Thank you ${formData.name.trim()}. We'll contact you soon.`);
      
      setTimeout(() => {
        setFormData({ name: "", mobile: "" });
        setSubmitMessage("");
      }, 5000);
    } catch (error) {
      // Store failed action for error replay support
      const errorId = errorReplay.storeFailedAction(
        'property_enquiry_submit',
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
      console.error('Property enquiry submission failed:', errorId);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="card p-8">
      <h3 className="text-xl mb-6 text-white" style={{ fontWeight: 500 }}>Request Details</h3>
      
      <form onSubmit={handleSubmit} className="space-y-4">
        <label htmlFor="prop-name" className="sr-only">Your Name</label>
        <input
          type="text"
          id="prop-name"
          name="name"
          placeholder="Your Name"
          value={formData.name}
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          required
          aria-label="Enter your name"
          className="w-full rounded-lg text-white focus:border-white/20"
          style={{ 
            backgroundColor: '#111827', 
            border: '1px solid rgba(255,255,255,0.08)', 
            color: '#FFFFFF',
            fontSize: '16px',
            height: '52px',
            padding: '0 16px',
            transition: 'all 0.5s ease'
          }}
        />
        
        <label htmlFor="prop-mobile" className="sr-only">Mobile Number</label>
        <input
          type="tel"
          id="prop-mobile"
          name="mobile"
          placeholder="Mobile Number"
          value={formData.mobile}
          onChange={(e) => setFormData({ ...formData, mobile: e.target.value })}
          required
          maxLength={10}
          aria-label="Enter your 10-digit mobile number"
          className="w-full rounded-lg text-white focus:border-white/20"
          style={{ 
            backgroundColor: '#111827', 
            border: '1px solid rgba(255,255,255,0.08)', 
            color: '#FFFFFF',
            fontSize: '16px',
            height: '52px',
            padding: '0 16px',
            transition: 'all 0.5s ease'
          }}
        />
        
        <button
          type="submit"
          disabled={isSubmitting}
          aria-label={isSubmitting ? "Submitting enquiry" : "Submit property enquiry"}
          className="w-full btn-primary hover-gold disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isSubmitting ? "Submitting..." : "Request Details"}
        </button>
        
        {submitMessage && (
          <div
            className={`p-3 rounded-lg text-sm ${
              submitMessage.includes("Thank you")
                ? "bg-slate-800/50 text-green-400"
                : "bg-slate-800/50 text-red-400"
            }`}
          >
            {submitMessage}
          </div>
        )}
      </form>
    </div>
  );
}
