import { useEffect, useState } from "react";
import "../assets/css/events.css";

const Events = () => {
  const [events, setEvents] = useState([]);

  const getCountdown = (dateStr) => {
    const eventDate = new Date(dateStr);
    const now = new Date();
    const diff = eventDate - now;

    if (diff <= 0) return "Event Started";

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((diff / (1000 * 60)) % 60);

    return `${days}d ${hours}h ${minutes}m left`;
  };

  useEffect(() => {
    fetch("/tech.json")
      .then((response) => response.json())
      .then((data) => {
        setEvents(data);
      })
      .catch((error) => console.error("Error loading JSON:", error));
  }, []);

  return (
    <>
      <div className="container-fluid">
        <div className="col-12 text-center mt-4 p-2 bg-dark-navy">
          <h2 className="events-heading">UPCOMING EVENT</h2>
        </div>
      </div>

      <div className="container my-5">
        <div className="row">
          {events.map((event, index) => (
            <div
              className={`col-md-6 col-lg-4 mb-4 animate-card ${
                index % 2 === 0 ? "slide-left" : "slide-right"
              }`}
              key={index}
            >
              <div className="event-card h-100">
                <img
                  src={event.image}
                  className="card-img-top event-img"
                  alt={event.title}
                />
                <div className="card-body d-flex flex-column justify-content-between">
                  <div>
                    <h5 className="event-title">{event.title}</h5>
                    <h6 className="event-date">{event.date}</h6>
                    <p className="countdown">{getCountdown(event.date)}</p>
                    <p className="event-desc">{event.description}</p>
                  </div>
                  <a
                    href={`eventdetail.html?id=${index + 1}`}
                    className="btn btn-pill"
                    style={{ backgroundColor: "#f97316", color: "white" }}
                  >
                    Learn More
                  </a>
                </div>
              </div>
            </div>
          ))}

          {events.length === 0 && (
            <p className="text-center text-muted">No events found...</p>
          )}
        </div>
      </div>
    </>
  );
};

export default Events;
