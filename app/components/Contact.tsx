"use client";


export default function ContactSection() {
  return (
    <section className="contact-section">

      <div className="contact-container">

        {/* LEFT CONTENT */}
        <div className="contact-content">

          <span className="contact-tag">
            Contact Us
          </span>

          <h2>
            Let’s build something
            <span> amazing together.</span>
          </h2>

          <p>
            Whether you have a question, want to start a project, or just want
            to connect — we’re here to help.
          </p>


          <div className="contact-info">

            <div className="info-box">
              <div className="icon">
                📍
              </div>

              <div>
                <h4>Address</h4>
                <span>New Delhi, India</span>
              </div>
            </div>


            <div className="info-box">
              <div className="icon">
                📞
              </div>

              <div>
                <h4>Phone</h4>
                <span>+91 98765 43210</span>
              </div>
            </div>


            <div className="info-box">
              <div className="icon">
                ✉️
              </div>

              <div>
                <h4>Email</h4>
                <span>hello@example.com</span>
              </div>
            </div>

          </div>

        </div>



        {/* FORM */}
        <div className="form-wrapper">

          <div className="form-shadow"></div>


          <div className="contact-form">

            <h3>
              Send us a message
            </h3>


            <form>

              <div className="two-input">

                <input 
                  type="text"
                  placeholder="First Name"
                />

                <input 
                  type="text"
                  placeholder="Last Name"
                />

              </div>


              <input
                type="email"
                placeholder="Email Address"
              />


              <textarea
                rows={5}
                placeholder="Your Message"
              ></textarea>


              <button>
                Send Message →
              </button>


            </form>

          </div>

        </div>


      </div>

    </section>
  );
}
