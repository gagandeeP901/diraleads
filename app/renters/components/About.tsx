"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);


export default function About() {

  const sectionRef = useRef<HTMLDivElement | null>(null);


  useEffect(() => {

    const ctx = gsap.context(() => {

      gsap.from(".about-left", {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%",
        },
        x: -80,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
      });


      gsap.from(".about-right", {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%",
        },
        x: 80,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
      });


    }, sectionRef);


    return () => ctx.revert();

  }, []);



  return (

    <section
      className="about-section"
      ref={sectionRef}
    >


      <div className="about-bg-text">
        RENT
      </div>



      <div className="about-wrapper">



        <div className="about-left">


          <span>
            ABOUT RENTERS
          </span>



         <h2>
          More Than A Stay,
          <br />
          A Place To Belong.
        </h2>



          <div className="line"></div>


        </div>





        <div className="about-right">


          <p>
            You’re looking for a place to stay for just a short while.
          </p>



          <p>
            Simchah, vacation, family obligations - the reason doesn’t
            matter. What does matter to you is the location: in a heimishe
            neighborhood, close enough to a shul, and not too far from a
            kosher grocery.
          </p>



          <p>
            Fine kosher dining wouldn’t hurt, either.
          </p>





          <div className="about-stats">



            <div>
              <h3>
                01
              </h3>

              <span>
                Right Location
              </span>
            </div>





            <div>
              <h3>
                02
              </h3>

              <span>
                Comfortable Stay
              </span>
            </div>





            <div>
              <h3>
                03
              </h3>

              <span>
                Local Experience
              </span>
            </div>



          </div>



        </div>



      </div>



    </section>

  );
}