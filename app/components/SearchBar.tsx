"use client";

import { useState } from "react";

export default function SearchBar() {
  const [searchData, setSearchData] = useState({
    location: "",
    dealType: "",
    budget: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle search functionality
    // Search functionality (no console logs)
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    setSearchData({
      ...searchData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <div className="px-6 md:px-12 lg:px-20 -mt-16 relative z-20">
      <div className="max-w-7xl mx-auto">
        <form onSubmit={handleSubmit}>
          <div className="bg-white/10 backdrop-blur-md border border-white/20 p-6 rounded-2xl shadow-xl grid md:grid-cols-4 gap-4">
            <div>
              <label className="block text-sm text-slate-300 mb-2 font-medium">Location</label>
              <input
                type="text"
                name="location"
                placeholder="Enter location"
                value={searchData.location}
                onChange={handleChange}
                className="w-full p-3 rounded-lg bg-white text-black placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all"
              />
            </div>
            <div>
              <label className="block text-sm text-slate-300 mb-2 font-medium">Type</label>
              <select
                name="dealType"
                value={searchData.dealType}
                onChange={handleChange}
                className="w-full p-3 rounded-lg bg-white text-black focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all"
              >
                <option value="">Select Type</option>
                <option value="Sale">Buy</option>
                <option value="Rent">Rent</option>
              </select>
            </div>
            <div>
              <label className="block text-sm text-slate-300 mb-2 font-medium">Budget</label>
              <input
                type="text"
                name="budget"
                placeholder="Enter budget"
                value={searchData.budget}
                onChange={handleChange}
                className="w-full p-3 rounded-lg bg-white text-black placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all"
              />
            </div>
            <div className="flex items-end">
              <button
                type="submit"
                className="w-full px-6 py-3 bg-indigo-600 text-white rounded-lg font-semibold hover:bg-indigo-700 transition-colors shadow-lg"
              >
                Search
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}