"use client";

import { useState } from "react";
import styles from "./properties.module.css";
import Filters from "../components/Filters";

type Property = {
  id: number;
  title: string;
  location: string;
  price: string;
  beds: number;
  baths: number;
  parking: number;
  area: string;
  image: string;
};

const allProperties: Property[] = [
  {
    id: 1,
    title: "Modern Apartment",
    location: "New York",
    price: "$1200",
    beds: 3,
    baths: 2,
    parking: 1,
    area: "1200 sqft",
    image: "/images/1.jpg",
  },
  {
    id: 2,
    title: "Luxury Villa",
    location: "Los Angeles",
    price: "$3000",
    beds: 5,
    baths: 4,
    parking: 2,
    area: "3500 sqft",
    image: "/images/2.jpg",
  },
  {
    id: 3,
    title: "Beach House",
    location: "Miami",
    price: "$2200",
    beds: 4,
    baths: 3,
    parking: 2,
    area: "2000 sqft",
    image: "/images/3.jpg",
  },
  {
    id: 4,
    title: "City Flat",
    location: "Chicago",
    price: "$900",
    beds: 2,
    baths: 1,
    parking: 1,
    area: "800 sqft",
    image: "/images/4.jpg",
  },
  {
    id: 5,
    title: "Penthouse",
    location: "Dubai",
    price: "$5000",
    beds: 6,
    baths: 5,
    parking: 3,
    area: "5000 sqft",
    image: "/images/5.jpg",
  },
  {
    id: 6,
    title: "Studio Room",
    location: "London",
    price: "$700",
    beds: 1,
    baths: 1,
    parking: 0,
    area: "500 sqft",
    image: "/images/6.jpg",
  },
];

export default function PropertiesPage() {
  const [properties, setProperties] = useState(allProperties);

  return (
    <div className={styles.container}>
      
      {/* 🔥 FILTER SECTION */}
      <Filters />

      {/* HEADING */}
      <h1 className={styles.heading}>Latest Properties</h1>

      {/* GRID */}
      <div className={styles.grid}>
        {properties.map((item) => (
          <div key={item.id} className={styles.card}>
            
            {/* IMAGE */}
            <div className={styles.imageWrapper}>
              <img src={item.image} alt={item.title} />
              <span className={styles.priceTag}>{item.price}</span>
            </div>

            {/* CONTENT */}
            <div className={styles.cardBody}>
              <h3>{item.title}</h3>
              <p className={styles.location}>{item.location}</p>

              {/* FEATURES */}
              <div className={styles.features}>
                <span>🛏 {item.beds}</span>
                <span>🛁 {item.baths}</span>
                <span>🚗 {item.parking}</span>
                <span>📏 {item.area}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* PAGINATION */}
      <div className={styles.pagination}>
        <button>{"<"}</button>
        <button className={styles.active}>1</button>
        <button>2</button>
        <button>3</button>
        <button>{">"}</button>
      </div>
    </div>
  );
}