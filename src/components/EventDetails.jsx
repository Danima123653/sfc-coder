import React, { useEffect, useState } from "react";
import EventCard from "./EventCard";

const categories = [
  "All Events",
  "Academic",
  "Cultural",
  "Sports",
  "Departmental",
];

const EventDetail = () => {
  const [events, setEvents] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("All Events");
  const [sortOrder, setSortOrder] = useState("newest");

  useEffect(() => {
    fetch("/events.json")
      .then((res) => res.json())
      .then((data) => setEvents(data.events))
      .catch((err) => console.error("Error loading events:", err));
  }, []);

  // filter
  const filteredEvents =
    selectedCategory === "All Events"
      ? events
      : events.filter((e) => e.category === selectedCategory);

  // sort
  const sortedEvents = [...filteredEvents].sort((a, b) => {
    if (sortOrder === "newest") {
      return new Date(b.date) - new Date(a.date);
    } else {
      return new Date(a.date) - new Date(b.date);
    }
  });

  return (
    <>
      {/* Filter + Sort */}
      <div className="event-filter-sort-container">
        <div className="event-filter-section">
          <h2>Filter by Category</h2>
          <div className="category-buttons">
            {categories.map((cat) => (
              <button
                key={cat}
                className={
                  selectedCategory === cat
                    ? "category-btn active"
                    : "category-btn"
                }
                onClick={() => setSelectedCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="event-sort-section">
          <h2>Sort Events</h2>
          <select
            className="sort-dropdown"
            value={sortOrder}
            onChange={(e) => setSortOrder(e.target.value)}
          >
            <option value="newest">⬆ Date (Newest First)</option>
            <option value="oldest">⬇ Date (Oldest First)</option>
          </select>
        </div>
      </div>

      {/* Events Grid */}
      <div className="container my-5">
        <div className="row" id="eventCards">
          {sortedEvents.length > 0 ? (
            sortedEvents.map((event) => (
              <div className="col-md-4 mb-4" key={event.id}>
                <EventCard
                  image={event.image}
                  category={event.category}
                  title={event.title}
                  date={event.date}
                  time={event.time}
                  venue={event.venue}
                  description={event.description}
                  onDetails={() => alert(`Details of ${event.title}`)}
                  onRSVP={() => alert(`RSVP for ${event.title}`)}
                />
              </div>
            ))
          ) : (
            <p className="text-center text-muted">No events available</p>
          )}
        </div>
      </div>
    </>
  );
};

export default EventDetail;
