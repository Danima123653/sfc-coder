import React from "react";

const About = () => {
  return (
    <div className="container my-5">
      {/* Header */}
      <h2 className="text-center mb-4">About Our College</h2>

      {/* College Info */}
      <div className="row align-items-center mb-5">
        <div className="col-md-6 img-wrapper">
          <img
            src="https://images.unsplash.com/photo-1562774053-701939374585?q=80&w=1486&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
            alt="College"
            className="img-fluid section-img"
            width="100%"
            height="100%"
          />
        </div>
        <div className="col-md-6">
          <p>
            <strong>Habeeb College of Science & Technology</strong>, located in
            Hyderabad and affiliated with <strong>ABC University</strong>, is
            known for its academic excellence and dynamic student life.
          </p>
          <p>
            With NAAC A-grade accreditation and modern infrastructure, our
            college offers a vibrant platform for both academic and personal
            growth.
          </p>
        </div>
      </div>

      {/* Highlights */}
      <div className="highlight-box mb-5">
        <h4>🏅 Campus Highlights & Recognitions</h4>
        <ul>
          <li>Smart classrooms & digital library</li>
          <li>NAAC 'A' Grade Accreditation</li>
          <li>Top-ranked institute in the region</li>
          <li>Strong industry & placement networks</li>
        </ul>
      </div>

      {/* Annual Events */}
      <h4 className="mb-3">🎉 Key Annual Events</h4>
      <p>
        Explore our major events held throughout the year, covering tech,
        cultural, and sports activities.
      </p>

      <div className="row g-4 mb-5">
        {/* Technical Events */}
        <div className="col-md-4">
          <div className="img-wrapper mb-2">
            <img
              src="https://images.unsplash.com/photo-1564038057903-1d48b852b412?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
              className="img-fluid section-img"
              alt="TechFest"
            />
          </div>
          <h5 className="gold-text">🔧 Technical Events</h5>
          <ul>
            <li>
              <strong>TechFest</strong> – Innovation showcase (July)
            </li>
            <li>
              <strong>Hackathon</strong> – 24-hour coding challenge (Sept)
            </li>
            <li>
              <strong>Robotics Championship</strong> – AI & automation (Nov)
            </li>
          </ul>
        </div>

        {/* Cultural Events */}
        <div className="col-md-4">
          <div className="img-wrapper mb-2">
            <img
              src="https://plus.unsplash.com/premium_photo-1700869223849-691fc71e64e1?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
              className="img-fluid section-img"
              alt="Cultural"
            />
          </div>
          <h5 className="gold-text">🎭 Cultural Events</h5>
          <ul>
            <li>
              <strong>Annual Day</strong> – Talent showcase (Feb)
            </li>
            <li>
              <strong>Music Night</strong> – Bands & solo acts (April)
            </li>
            <li>
              <strong>Art Week</strong> – Fine arts & photography (Oct)
            </li>
          </ul>
        </div>

        {/* Sports Events */}
        <div className="col-md-4">
          <div className="img-wrapper mb-2">
            <img
              src="https://images.unsplash.com/photo-1461896836934-ffe607ba8211?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
              className="img-fluid section-img"
              alt="Sports"
            />
          </div>
          <h5 className="gold-text">🏆 Sports & Activities</h5>
          <ul>
            <li>
              <strong>Sports Meet</strong> – Inter-college games (Dec)
            </li>
            <li>
              <strong>Blood Drive</strong> – Community service (Jan)
            </li>
            <li>
              <strong>Alumni Meet</strong> – Reunion celebration (Aug)
            </li>
          </ul>
        </div>
      </div>

      {/* Organizing Bodies */}
      <h4 className="mb-3">👥 Organizing Committees</h4>
      <div className="row align-items-center mb-4">
        <div className="col-md-6">
          <p>
            Our student-led committees manage every aspect of event planning and
            execution with passion and precision.
          </p>
          <ul>
            <li>
              <strong>Event Club</strong> – Overall planning & logistics
            </li>
            <li>
              <strong>Tech Society</strong> – Hackathons & seminars
            </li>
            <li>
              <strong>Cultural Council</strong> – Arts & fests
            </li>
            <li>
              <strong>Sports Council</strong> – Tournaments & leagues
            </li>
          </ul>
        </div>
        <div className="col-md-6 img-wrapper">
          <img
            src="https://images.unsplash.com/photo-1631701731910-2c6c6c1545f2?q=80&w=1531&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
            className="img-fluid section-img"
            alt="Organizers"
          />
        </div>
      </div>

      {/* Closing Note */}
      <div className="highlight-box">
        <p className="fw-semibold mb-0">
          Whether you are a prospective student, a visitor, or a sponsor — we
          invite you to witness the energy, talent, and dedication that make our
          college events extraordinary.
        </p>
      </div>
    </div>
  );
};

export default About;
