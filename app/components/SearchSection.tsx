"use client";

import { useState } from "react";
import Select from "react-select";

const areaOptions = [
  { value: "Blooming Grove, NY", label: "Blooming Grove, NY" },
  { value: "Brooklyn", label: "Brooklyn" },
  { value: "Los Angeles, CA", label: "Los Angeles, CA" },
  { value: "Miami Beach, FL", label: "Miami Beach, FL" },
  { value: "Jersey City, NJ", label: "Jersey City, NJ" },
];

// 🔥 CUSTOM STYLE MATCH
const customSelectStyles = {
  control: (base: any) => ({
    ...base,
    minHeight: "48px",
    borderRadius: "0.5rem", // rounded-lg
    borderColor: "#d1d5db", // gray-300
    boxShadow: "none",
    "&:hover": {
      borderColor: "#d1d5db",
    },
  }),
  valueContainer: (base: any) => ({
    ...base,
    padding: "0 12px",
  }),
  input: (base: any) => ({
    ...base,
    margin: 0,
    padding: 0,
  }),
  indicatorsContainer: (base: any) => ({
    ...base,
    height: "48px",
  }),
  multiValue: (base: any) => ({
    ...base,
    backgroundColor: "#f3f4f6", // light gray tag
    borderRadius: "6px",
    padding: "2px 6px",
  }),
};

export default function SearchSection() {
  const [areas, setAreas] = useState<string[]>([]);
  const [dates, setDates] = useState("");
  const [bedrooms, setBedrooms] = useState("");

  const handleSubmit = () => {
    console.log({ areas, dates, bedrooms });
  };

  return (
    <section className="relative z-30 -mt-18 px-4">
      <div className="max-w-6xl mx-auto bg-white rounded-2xl shadow-2xl p-6 md:p-8">

        <div className="grid md:grid-cols-4 gap-4 items-end">

          {/* ✅ AREAS FIXED */}
          <div>
            <h5 className="mb-2 font-medium text-gray-700">Areas</h5>

            <Select
              options={areaOptions}
              isMulti
              styles={customSelectStyles}
              placeholder="Select Areas"
              onChange={(selected) =>
                setAreas(selected.map((item) => item.value))
              }
            />
          </div>

          {/* DATES */}
          <div>
            <h5 className="mb-2 font-medium text-gray-700">Dates</h5>
            <input
              type="text"
              placeholder="Select Date Range"
              value={dates}
              onChange={(e) => setDates(e.target.value)}
              className="w-full border border-gray-300 p-3 rounded-lg h-[48px]"
            />
          </div>

          {/* BEDROOMS */}
          <div>
            <h5 className="mb-2 font-medium text-gray-700">Bedrooms</h5>
            <input
              type="text"
              placeholder="Bedrooms"
              value={bedrooms}
              onChange={(e) => setBedrooms(e.target.value)}
              className="w-full border border-gray-300 p-3 rounded-lg h-[48px]"
            />
          </div>

          {/* BUTTON */}
          <div>
            <button
              onClick={handleSubmit}
              className="w-full bg-yellow-500 text-white h-[48px] rounded-lg hover:bg-yellow-600 transition"
            >
              Locate My Dream Rental
            </button>
          </div>

        </div>
      </div>
    </section>
  );
}