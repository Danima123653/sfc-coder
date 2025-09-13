import React from "react";
import { Link } from "react-router-dom";
import {
  FaFacebook,
  FaGoogle,
  FaTwitter,
  FaInstagram,
  FaLinkedinIn,
  FaGithub,
} from "react-icons/fa";

const Footer = () => {
  return (
    <div className="container-fluid my-5">
      <footer
        className="text-center text-lg-start"
        style={{
          backgroundColor: "#0f172a",
          color: "white",
        }}
      >
        {/* Social Links */}
        <section
          className="d-flex justify-content-between p-4"
          style={{
            backgroundColor: "rgba(0, 0, 0, 0.2)",
          }}
        >
          <div className="me-5"></div>
          <div>
            <Link
              to="#"
              style={{ color: "white", marginRight: "16px", textDecoration: "none" }}
              onMouseOver={(e) => (e.target.style.color = "#f97316")}
              onMouseOut={(e) => (e.target.style.color = "white")}
            >
              <FaFacebook />
            </Link>
            <Link
              to="#"
              style={{ color: "white", marginRight: "16px", textDecoration: "none" }}
              onMouseOver={(e) => (e.target.style.color = "#f97316")}
              onMouseOut={(e) => (e.target.style.color = "white")}
            >
              <FaGoogle />
            </Link>
            <Link
              to="#"
              style={{ color: "white", marginRight: "16px", textDecoration: "none" }}
              onMouseOver={(e) => (e.target.style.color = "#f97316")}
              onMouseOut={(e) => (e.target.style.color = "white")}
            >
              <FaTwitter />
            </Link>
            <Link
              to="#"
              style={{ color: "white", marginRight: "16px", textDecoration: "none" }}
              onMouseOver={(e) => (e.target.style.color = "#f97316")}
              onMouseOut={(e) => (e.target.style.color = "white")}
            >
              <FaInstagram />
            </Link>
            <Link
              to="#"
              style={{ color: "white", marginRight: "16px", textDecoration: "none" }}
              onMouseOver={(e) => (e.target.style.color = "#f97316")}
              onMouseOut={(e) => (e.target.style.color = "white")}
            >
              <FaLinkedinIn />
            </Link>
            <Link
              to="#"
              style={{ color: "white", marginRight: "16px", textDecoration: "none" }}
              onMouseOver={(e) => (e.target.style.color = "#f97316")}
              onMouseOut={(e) => (e.target.style.color = "white")}
            >
              <FaGithub />
            </Link>
          </div>
        </section>

        {/* Footer Links */}
        <section>
          <div className="container text-center text-md-start mt-5">
            <div className="row mt-5">
              {/* About */}
              <div className="col-md-3 col-lg-4 col-xl-3 mx-auto mb-4">
                <h6
                  className="text-uppercase fw-bold"
                  style={{ color: "white" }}
                >
                  Campus Content
                </h6>
                <hr
                  className="mb-4 mt-0 d-inline-block mx-auto"
                  style={{
                    width: "60px",
                    backgroundColor: "#f97316",
                    height: "2px",
                  }}
                />
                <p>
                  is the premier event management partner for colleges and
                  universities. We specialize in creating seamless and memorable
                  events, from large-scale conferences to intimate student
                  gatherings. Let us handle the details so you can enjoy the
                  celebration.
                </p>
              </div>

              {/* Products */}
              <div className="col-md-2 col-lg-2 col-xl-2 mx-auto mb-4">
                <h6
                  className="text-uppercase fw-bold"
                  style={{ color: "white" }}
                >
                  Products
                </h6>
                <hr
                  className="mb-4 mt-0 d-inline-block mx-auto"
                  style={{
                    width: "60px",
                    backgroundColor: "#f97316",
                    height: "2px",
                  }}
                />
                <p>
                  <Link
                    to="#"
                    style={{ color: "white", textDecoration: "none" }}
                    onMouseOver={(e) => (e.target.style.color = "#f97316")}
                    onMouseOut={(e) => (e.target.style.color = "white")}
                  >
                    WordPress
                  </Link>
                </p>
                <p>
                  <Link
                    to="#"
                    style={{ color: "white", textDecoration: "none" }}
                    onMouseOver={(e) => (e.target.style.color = "#f97316")}
                    onMouseOut={(e) => (e.target.style.color = "white")}
                  >
                    BrandFlow
                  </Link>
                </p>
                <p>
                  <Link
                    to="#"
                    style={{ color: "white", textDecoration: "none" }}
                    onMouseOver={(e) => (e.target.style.color = "#f97316")}
                    onMouseOut={(e) => (e.target.style.color = "white")}
                  >
                    Bootstrap Angular
                  </Link>
                </p>
              </div>

              {/* Useful Links */}
              <div className="col-md-3 col-lg-2 col-xl-2 mx-auto mb-4">
                <h6
                  className="text-uppercase fw-bold"
                  style={{ color: "white" }}
                >
                  Useful links
                </h6>
                <hr
                  className="mb-4 mt-0 d-inline-block mx-auto"
                  style={{
                    width: "60px",
                    backgroundColor: "#f97316",
                    height: "2px",
                  }}
                />
                <p>
                  <Link
                    to="/"
                    style={{ color: "white", textDecoration: "none" }}
                    onMouseOver={(e) => (e.target.style.color = "#f97316")}
                    onMouseOut={(e) => (e.target.style.color = "white")}
                  >
                    Home
                  </Link>
                </p>
                <p>
                  <Link
                    to="/about"
                    style={{ color: "white", textDecoration: "none" }}
                    onMouseOver={(e) => (e.target.style.color = "#f97316")}
                    onMouseOut={(e) => (e.target.style.color = "white")}
                  >
                    About us
                  </Link>
                </p>
                <p>
                  <Link
                    to="/gallery"
                    style={{ color: "white", textDecoration: "none" }}
                    onMouseOver={(e) => (e.target.style.color = "#f97316")}
                    onMouseOut={(e) => (e.target.style.color = "white")}
                  >
                    Gallery
                  </Link>
                </p>
                <p>
                  <Link
                    to="/contact"
                    style={{ color: "white", textDecoration: "none" }}
                    onMouseOver={(e) => (e.target.style.color = "#f97316")}
                    onMouseOut={(e) => (e.target.style.color = "white")}
                  >
                    Contact us
                  </Link>
                </p>
              </div>

              {/* Contact */}
              <div className="col-md-4 col-lg-3 col-xl-3 mx-auto mb-md-0 mb-4">
                <h6
                  className="text-uppercase fw-bold"
                  style={{ color: "white" }}
                >
                  Contact
                </h6>
                <hr
                  className="mb-4 mt-0 d-inline-block mx-auto"
                  style={{
                    width: "60px",
                    backgroundColor: "#f97316",
                    height: "2px",
                  }}
                />
                <p>🏠 Karachi, 10012, PK</p>
                <p>✉️ info@smartcollegeevents.com</p>
                <p>📞 +021 23 654 89</p>
                <p>📠 +01 234 567 89</p>
              </div>
            </div>
          </div>
        </section>

        {/* Copyright */}
        <div
          className="text-center p-3"
          style={{ backgroundColor: "rgba(0, 0, 0, 0.2)", color: "white" }}
        >
          © 2025 Copyright:{" "}
          <Link
            to="/"
            style={{ color: "white", textDecoration: "none" }}
            onMouseOver={(e) => (e.target.style.color = "#f97316")}
            onMouseOut={(e) => (e.target.style.color = "white")}
          >
            smartcollegeevents.com
          </Link>
        </div>
      </footer>
    </div>
  );
};

export default Footer;
