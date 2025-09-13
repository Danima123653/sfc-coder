import { Link } from "react-router-dom";
import '../assets/css/sitemap.css';
import {
  FaHome,
  FaInfoCircle,
  FaImages,
  FaCalendarAlt,
  FaCommentDots,
  FaEnvelope,
} from "react-icons/fa";

const SiteMap = () => {
  const links = [
    { name: "Home", path: "/home", icon: <FaHome /> },
    { name: "About", path: "/about", icon: <FaInfoCircle /> },
    { name: "Gallery", path: "/gallery", icon: <FaImages /> },
    { name: "Events", path: "/eventdetail", icon: <FaCalendarAlt /> },
    { name: "Feedback", path: "/feedback", icon: <FaCommentDots /> },
    { name: "Contact", path: "/contact", icon: <FaEnvelope /> },
  ];

  return (
    <section className="sitemap-container">
      <div className="sitemap-wrapper">
        <h1 className="sitemap-title">SIMPLE SITE MAP</h1>
        <div className="sitemap-links">
          {links.map((link, idx) => (
            <Link key={idx} to={link.path} className="sitemap-link">
              <span className="sitemap-icon">{link.icon}</span>
              <span className="sitemap-text">{link.name}</span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SiteMap;
