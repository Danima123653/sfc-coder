import React, { useEffect, useState } from "react";

const Gallery = () => {
  const [events, setEvents] = useState([]);
  const [yearFilter, setYearFilter] = useState("all");
  const [categoryFilter, setCategoryFilter] = useState("all");

  useEffect(() => {
    fetch("/gallery.json")
      .then((res) => res.json())
      .then((data) => setEvents(data.events))
      .catch((err) => console.error("Error fetching events:", err));
  }, []);

  const filteredEvents = events.filter((event) => {
    return (
      (yearFilter === "all" || event.year === yearFilter) &&
      (categoryFilter === "all" || event.category === categoryFilter)
    );
  });

  const primaryFilter =
    yearFilter !== "all"
      ? "year"
      : categoryFilter !== "all"
      ? "category"
      : "year";

  const groupedEvents = filteredEvents.reduce((acc, event) => {
    const key = event[primaryFilter];
    if (!acc[key]) acc[key] = [];
    acc[key].push(event);
    return acc;
  }, {});

  return (
    <div className="container my-5">
      <div className="filters d-flex gap-4 mb-4">
        <div>
          <label htmlFor="yearFilter">Filter by Year:</label>
          <select
            id="yearFilter"
            value={yearFilter}
            onChange={(e) => setYearFilter(e.target.value)}
            className="form-select"
          >
            <option value="all">All Years</option>
            <option value="2023-24">2023-24</option>
            <option value="2022-23">2022-23</option>
            <option value="2021-22">2021-22</option>
          </select>
        </div>

        <div>
          <label htmlFor="categoryFilter">Filter by Category:</label>
          <select
            id="categoryFilter"
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            className="form-select"
          >
            <option value="all">All Categories</option>
            <option value="Technical">Technical</option>
            <option value="Cultural">Cultural</option>
            <option value="Sports">Sports</option>
            <option value="Academic">Academic</option>
          </select>
        </div>
      </div>

      {filteredEvents.length === 0 ? (
        <p className="text-center">No events match your selected filters.</p>
      ) : (
        Object.entries(groupedEvents).map(([group, groupEvents]) => (
          <div key={group} className="mb-5">
            <h2 className="mb-3" style={{ color: "#f97316" }}>{group}</h2>
            <div className="row g-4">
              {groupEvents.map((event) => {
                const eventDate = new Date(event.date).toLocaleDateString(
                  "en-US",
                  {
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                  }
                );

                return (
                  <div className="col-md-4" key={event.id}>
                    <div className="card h-100 shadow-sm">
                      <img
                        src={event.imageUrl}
                        alt={event.name}
                        className="card-img-top"
                      />
                      <div className="card-body">
                        <h5 style={{ color: "#f97316" }}>{event.name}</h5>
                        <p style={{ color: "#f97316" }}>{event.description}</p>
                        <p className="text-muted" style={{ color: "#f97316" }}>
                          {eventDate} | {event.category}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        ))
      )}
    </div>
  );
};

export default Gallery;
