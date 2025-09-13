import React from "react";

const ContactSection = () => {
  return (
    <>
      <div className="content-wrapper">
        <div className="form-container">
          <h2 style={{ color: "white" }}>Send a Message</h2>
          <form id="contactForm" action="save_contact.php" method="POST">
            <div className="form-group">
              <label htmlFor="name">Send Name:</label>
              <input
                type="text"
                id="name"
                name="name"
                placeholder="Enter Name"
                required
                pattern="[A-Za-z\s.'-]{2,50}"
                title="Please enter a valid name (2-50 characters, only letters, spaces, apostrophes, and hyphens)"
              />
              <div className="error" id="nameError">
                Please enter a valid name (2-50 characters, only letters,
                spaces, apostrophes, and hyphens)
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="email">Send Email:</label>
              <input
                type="email"
                id="email"
                placeholder="Enter Email"
                name="email"
                required
                pattern="[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}$"
                title="Please enter a valid email address"
              />
              <div className="error" id="emailError">
                Please enter a valid email address
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="category">Query Category:</label>
              <select id="category" name="category">
                <option value="">Select a category</option>
                <option value="technical">Technical Support</option>
                <option value="event">Event Information</option>
                <option value="participation">Participation</option>
                <option value="other">Other</option>
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="subject">Subject:</label>
              <input
                type="text"
                id="subject"
                name="subject"
                placeholder="Send Subject"
                required
              />
              <div className="error" id="subjectError">
                Please enter a subject for your message
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="message">Your Message:</label>
              <textarea
                id="message"
                placeholder="Send Message"
                name="message"
                rows="5"
                required
                minLength="10"
              ></textarea>
              <div className="error" id="messageError">
                Please enter a message with at least 10 characters
              </div>
            </div>

            <button type="submit" className="btn" style={{color:"white", background:"#f97316"}}>
              <i className="fas fa-paper-plane"></i> Send Message
            </button>
          </form>
        </div>

        <div className="coordinators-container">
          <h2>Our Coordinators</h2>
          <div className="coordinators-grid">
            {/* Faculty Coordinators */}
            <div className="coordinator-card">
              <div className="card-header">
                <h3 className="coordinator-name">Dr. Sarah Johnson</h3>
                <p className="coordinator-designation">Faculty Coordinator</p>
              </div>
              <div className="card-body">
                <div className="contact-info">
                  <div>
                    <i className="fas fa-building"></i> Department of Computer
                    Science
                  </div>
                  <div>
                    <i className="fas fa-phone"></i> +1 (555) 123-4567
                  </div>
                  <div>
                    <i className="fas fa-envelope"></i>{" "}
                    sarah.johnson@example.edu
                  </div>
                </div>
              </div>
            </div>

            <div className="coordinator-card">
              <div className="card-header">
                <h3 className="coordinator-name">Prof. Michael Chen</h3>
                <p className="coordinator-designation">Faculty Coordinator</p>
              </div>
              <div className="card-body">
                <div className="contact-info">
                  <div>
                    <i className="fas fa-building"></i> Department of
                    Engineering
                  </div>
                  <div>
                    <i className="fas fa-phone"></i> +1 (555) 987-6543
                  </div>
                  <div>
                    <i className="fas fa-envelope"></i> michael.chen@example.edu
                  </div>
                </div>
              </div>
            </div>

            {/* Student Coordinators */}
            <div className="coordinator-card">
              <div className="card-header">
                <h3 className="coordinator-name">Emily Rodriguez</h3>
                <p className="coordinator-designation">Student Coordinator</p>
              </div>
              <div className="card-body">
                <div className="contact-info">
                  <div>
                    <i className="fas fa-graduation-cap"></i> Computer Science,
                    Senior
                  </div>
                  <div>
                    <i className="fas fa-phone"></i> +1 (555) 456-7890
                  </div>
                  <div>
                    <i className="fas fa-envelope"></i>{" "}
                    emily.rodriguez@example.edu
                  </div>
                </div>
              </div>
            </div>

            <div className="coordinator-card">
              <div className="card-header">
                <h3 className="coordinator-name">James Wilson</h3>
                <p className="coordinator-designation">Student Coordinator</p>
              </div>
              <div className="card-body">
                <div className="contact-info">
                  <div>
                    <i className="fas fa-graduation-cap"></i> Business
                    Administration, Junior
                  </div>
                  <div>
                    <i className="fas fa-phone"></i> +1 (555) 234-5678
                  </div>
                  <div>
                    <i className="fas fa-envelope"></i> james.wilson@example.edu
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="map-container">
        <div className="map-title">
          <i className="fas fa-map-marker-alt"></i> Our Campus Location
        </div>
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3023.621465758859!2d-74.00594934898602!3d40.712782079225!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c25a1c67dfd3a3%3A0x71bcf4deb5f7db99!2sNew%20York%20University!5e0!3m2!1sen!2sus!4v1678888432539!5m2!1sen!2sus"
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          title="Campus Location"
        ></iframe>
      </div>
    </>
  );
};

export default ContactSection;
