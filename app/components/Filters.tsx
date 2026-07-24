"use client";
import Select from "react-select";
import { useState } from "react";
import styles from "./filters.module.css";
import { FaSearch, FaSync } from "react-icons/fa";

// ✅ AREA (paste your full data here)
const areaOptions = [
  { value: "10", label: "Blooming Grove, NY" },
  { value: "3", label: "Bloomingburg, NY" },
  { value: "2", label: "Borough Park, Brooklyn" },
];

// ✅ TYPE
const typeOptions = [
  { value: "apartment", label: "Apartment" },
  { value: "house", label: "House" },
];

// ✅ DATE (SELECT DROPDOWN — CORRECT)
const dateOptions = [
  { value: "any", label: "Any" },
  { value: "today", label: "Today" },
  { value: "3days", label: "Last 3 Days" },
  { value: "7days", label: "Last 7 Days" },
];

// ✅ BEDROOM
const bedroomOptions = [
  { value: "1", label: "1+" },
  { value: "2", label: "2+" },
  { value: "3", label: "3+" },
];

// ✅ FLOOR
const floorOptions = [
  { value: "1", label: "1st Floor" },
  { value: "2", label: "2nd Floor" },
  { value: "3", label: "3rd Floor" },
];

export default function Filters() {
  const [filters, setFilters] = useState({
    area: [],
    type: [],
    date: null,
    bedrooms: null,
    floor: null,
    withPictures: false,
  });

  const handleReset = () => {
    setFilters({
      area: [],
      type: [],
      date: null,
      bedrooms: null,
      floor: null,
      withPictures: false,
    });
  };

  return (
    <div className={styles.filterBar}>

      {/* AREA */}
      <Select
        options={areaOptions}
        isMulti
        placeholder="Area"
        className={styles.select}
        classNamePrefix="react-select"
        onChange={(val) => setFilters({ ...filters, area: val || [] })}
      />

      {/* TYPE */}
      <Select
        options={typeOptions}
        isMulti
        placeholder="Type"
        className={styles.select}
        classNamePrefix="react-select"
        onChange={(val) => setFilters({ ...filters, type: val || [] })}
      />

      {/* DATE */}
      <Select
        options={dateOptions}
        placeholder="Date"
        className={styles.select}
        classNamePrefix="react-select"
        onChange={(val) => setFilters({ ...filters, date: val })}
      />

      {/* BEDROOM */}
      <Select
        options={bedroomOptions}
        placeholder="Bedrooms"
        className={styles.select}
        classNamePrefix="react-select"
        onChange={(val) => setFilters({ ...filters, bedrooms: val })}
      />

      {/* FLOOR */}
      <Select
        options={floorOptions}
        placeholder="Floor"
        className={styles.select}
        classNamePrefix="react-select"
        onChange={(val) => setFilters({ ...filters, floor: val })}
      />

      {/* CHECKBOX */}
      <label className={styles.checkbox}>
        <input
          type="checkbox"
          checked={filters.withPictures}
          onChange={(e) =>
            setFilters({ ...filters, withPictures: e.target.checked })
          }
        />
        With pictures only
      </label>

      {/* MORE */}
      <button className={styles.moreBtn}>
        More
      </button>

      {/* SEARCH */}
      <button className={styles.searchBtn}>
        <FaSearch />
      </button>

      {/* RESET */}
      <button className={styles.resetBtn} onClick={handleReset}>
        <FaSync />
      </button>

    </div>
  );
}