import React from "react";
import "../assets/css/eventCard.css";

const EventCard = ({
  image,
  category,
  title,
  date,
  time,
  venue,
  description,
  onDetails,
  onRSVP,
}) => {
  return (
    <div className={`event-card event-card-${category?.toLowerCase()}`}>
      <div className="event-card-img-container">
        <img src={image} alt={title} className="event-card-img" />
        <span className="event-card-category">{category}</span>
      </div>
      <div className="event-card-content">
        <h3 className="event-card-title">{title}</h3>
        <div className="event-card-date-row">
          <span className="event-card-date-icon">📅</span>
          <span className="event-card-date">{date}</span>
        </div>
        <div className="event-card-info-row">
          <span className="event-card-info-icon">🕒</span>
          <span>{time}</span>
        </div>
        <div className="event-card-info-row">
          <span className="event-card-info-icon">📍</span>
          <span>{venue}</span>
        </div>
        <p className="event-card-desc" style={{ color: "#f97316" }}>{description}</p>
        <div className="event-card-actions">
          <button className="event-card-details-btn" onClick={onDetails}>
            <span className="event-card-details-icon">ℹ️</span> Details
          </button>
          <button className="event-card-rsvp-btn" onClick={onRSVP}>
            <span className="event-card-rsvp-icon">📅</span> RSVP
          </button>
        </div>
      </div>
    </div>
  );
};

export default EventCard;
