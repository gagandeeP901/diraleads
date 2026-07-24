"use client";

import { motion } from "framer-motion";
import { MapPin, ArrowRight } from "lucide-react";

const rentals = [
  {
    number: "70",
    title: "Williamsburg",
    location: "Brooklyn, NY",
  },
  {
    number: "43",
    title: "Monsey & Rockland",
    location: "New York",
  },
  {
    number: "16",
    title: "Borough Park",
    location: "Brooklyn, NY",
  },
  {
    number: "12",
    title: "Lakewood",
    location: "New Jersey",
  },
  {
    number: "12",
    title: "Monroe",
    location: "New York",
  },
  {
    number: "4",
    title: "Monticello",
    location: "New York",
  },
  {
    number: "3",
    title: "Bloomingburg",
    location: "New York",
  },
  {
    number: "3",
    title: "Blooming Grove",
    location: "New York",
  },
];


export default function RentalSection(){

  return(
    <section className="rental-section">

      <div className="rental-container">

        <motion.div
          className="rental-header"
          initial={{opacity:0,y:40}}
          whileInView={{opacity:1,y:0}}
          transition={{duration:.6}}
          viewport={{once:true}}
        >

          <span>
            OUR RENTALS
          </span>

          <h2>
            Find Your Perfect
            <br/>
            Rental Community
          </h2>

          <p>
            Wish you could see what the property you’re considering looks like?
          </p>

        </motion.div>


        <div className="rental-wrapper">

          <div className="rental-image-box">

            <div className="rental-image">
            
              <div className="image-overlay">
                <MapPin size={24}/>
                <p>
                  Explore Our Rentals
                </p>
              </div>

            </div>

          </div>



          {/* Scroll Content */}

          <div className="rental-list">

            {
              rentals.map((item,index)=>(

                <motion.div

                className="rental-card"

                key={index}

                initial={{
                  opacity:0,
                  y:50
                }}

                whileInView={{
                  opacity:1,
                  y:0
                }}

                transition={{
                  duration:.5,
                  delay:index*.1
                }}

                viewport={{
                  once:true
                }}

                >

                  <div className="rental-number">
                    {item.number}
                  </div>


                  <div className="rental-info">

                    <h3>
                      {item.title}
                    </h3>

                    <p>
                      {item.location}
                    </p>

                  </div>


                  <button>
                    <ArrowRight size={18}/>
                  </button>


                </motion.div>

              ))
            }

          </div>


        </div>


      </div>

    </section>
  )
}