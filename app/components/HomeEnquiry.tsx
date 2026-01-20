"use client";

import { useState } from "react";
import { addLead, getAllLeads } from "../data/leads";
import { routeEnquiryToAdmin } from "../utils/contactRouting";
import { errorReplay } from "../utils/errorReplay";

export default function HomeEnquiry() {
  // Get source page (soft feedback capture - stored silently)
  const [sourcePage] = useState<string>(() => {
    if (typeof window !== 'undefined') {
      return window.location.pathname;
    }
    return '/';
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

          // Create lead object (minimal for homepage, with source page)
          const newLead = addLead({
            name: formData.name.trim(),
            mobile: formData.mobile.trim(),
            leadStatus: "New",
            sourcePage: sourcePage, // Soft feedback capture - stored silently
          });

          // Route enquiry to admin inbox (with fallback logging)
          await routeEnquiryToAdmin({
            name: formData.name.trim(),
            mobile: formData.mobile.trim(),
          });

      // Show minimal success message (no animation, no emojis)
      setSubmitMessage(
        `Thank you ${formData.name.trim()}. We'll call you back soon.`
      );
      
      // Reset form after delay
      setTimeout(() => {
        setFormData({ name: "", mobile: "" });
        setSubmitMessage("");
      }, 5000);
    } catch (error) {
      // Store failed action for error replay support
      const errorId = errorReplay.storeFailedAction(
        'home_enquiry_submit',
        {
          name: formData.name.trim(),
          mobile: formData.mobile.trim(),
          sourcePage: sourcePage,
        },
        error instanceof Error ? error : new Error(String(error)),
        sourcePage
      );

      setSubmitMessage("Something went wrong. Please try again.");
      console.error('Home enquiry submission failed:', errorId);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  return (
    <section className="px-6 md:px-12 py-16 md:py-[120px]" style={{ backgroundColor: '#111827' }}>
      <div className="max-w-[1300px] mx-auto">
        <div className="max-w-2xl">
          <h2 className="text-4xl md:text-5xl mb-6 text-white tracking-tight" style={{ fontWeight: 600 }}>
            Request Call Back
          </h2>
          <p className="text-lg mb-12" style={{ color: '#C7CCD6' }}>
            Speak with our property advisors about your requirements
          </p>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label htmlFor="home-name" className="sr-only">Your Name</label>
              <input
                type="text"
                id="home-name"
                name="name"
                placeholder="Your Name"
                value={formData.name}
                onChange={handleInputChange}
                required
                aria-label="Enter your name"
                className="w-full rounded-lg text-white focus:border-white/20"
                style={{ 
                  backgroundColor: '#151F32', 
                  border: '1px solid rgba(255,255,255,0.08)', 
                  color: '#FFFFFF',
                  fontSize: '16px',
                  height: '52px',
                  padding: '0 16px',
                  transition: 'all 0.5s ease'
                }}
              />
            </div>

            <div>
              <label htmlFor="home-mobile" className="sr-only">Mobile Number</label>
              <input
                type="tel"
                id="home-mobile"
                name="mobile"
                placeholder="Mobile Number"
                value={formData.mobile}
                onChange={handleInputChange}
                required
                maxLength={10}
                aria-label="Enter your 10-digit mobile number"
                className="w-full rounded-lg text-white focus:border-white/20"
                style={{ 
                  backgroundColor: '#151F32', 
                  border: '1px solid rgba(255,255,255,0.08)', 
                  color: '#FFFFFF',
                  fontSize: '16px',
                  height: '52px',
                  padding: '0 16px',
                  transition: 'all 0.5s ease'
                }}
              />
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              aria-label={isSubmitting ? "Submitting enquiry" : "Submit enquiry form"}
              className="w-full btn-primary hover-gold disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isSubmitting ? "Submitting..." : "Request Call Back"}
            </button>
            
            {submitMessage && (
              <div
                className="p-4 rounded-lg text-sm"
                style={{
                  backgroundColor: submitMessage.includes("Thank you") ? 'rgba(34, 197, 94, 0.1)' : 'rgba(239, 68, 68, 0.1)',
                  color: submitMessage.includes("Thank you") ? '#4ade80' : '#f87171',
                  border: '1px solid rgba(255,255,255,0.08)'
                }}
              >
                {submitMessage}
              </div>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
