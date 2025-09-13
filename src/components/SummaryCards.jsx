import React, { useEffect, useState } from "react";
import axios from "axios";

export default function SummaryCards() {
  const [cards, setCards] = useState([]);

  async function CardFetch() {
    try {
      let res = await axios.get("/cards.json");
      setCards(res.data.educationData);
    } catch (error) {
      console.log(error);
    }
  }

  useEffect(() => {
    CardFetch();
  }, []);

  return (
    <>
      {/* ==== Internal CSS ==== */}
      <style>{`
        .section-heading {
          font-size: 2rem;
          font-weight: 700;
          text-align: center;
          margin: 40px 0 30px;
          color: #f97316;
          text-transform: uppercase;
          letter-spacing: 2px;
          position: relative;
        }

        .section-heading::after {
          content: "";
          display: block;
          width: 80px;
          height: 4px;
          background: #f97316;
          margin: 12px auto 0;
          border-radius: 2px;
        }

        .cards-container {
          max-width: 1200px;
          margin: 0 auto;
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
          gap: 25px;
          padding: 20px;
        }

        .card {
          background: #1e293b;
          border-radius: 20px;
          overflow: hidden;
          box-shadow: 0px 4px 12px rgba(0,0,0,0.3);
          transition: transform 0.3s ease, box-shadow 0.3s ease;
          opacity: 0; 
        }

        .card:hover {
          transform: translateY(-10px);
          box-shadow: 0px 6px 20px rgba(249, 115, 22, 0.6); 
        }

        .card-img {
          width: 100%;
          height: 180px;
          object-fit: cover;
          border-bottom: 3px solid #f97316;
        }

        .card-body {
          padding: 15px;
        }

        .card-title {
          font-size: 1.2rem;
          font-weight: 700;
          color: #f97316; 
          margin-bottom: 8px;
          text-transform: uppercase;
        }

        .card-type {
          font-size: 0.9rem;
          font-weight: 500;
          margin-bottom: 10px;
          color: orange; 
        }

        .card-desc {
          font-size: 0.95rem;
          color: black; 
          margin-bottom: 10px;
          line-height: 1.6;
        }

        .card-location {
          font-size: 0.9rem;
          font-weight: 600;
          color: #f97316;
        }

        .animate-card {
          animation-duration: 1s;
          animation-fill-mode: forwards;
        }

        .slide-left {
          animation-name: slideInLeft;
        }

        .slide-right {
          animation-name: slideInRight;
        }

        @keyframes slideInLeft {
          from {
            opacity: 0;
            transform: translateX(-80px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        @keyframes slideInRight {
          from {
            opacity: 0;
            transform: translateX(80px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        @media (max-width: 768px) {
          .section-heading {
            font-size: 1.6rem;
          }
        }

        @media (max-width: 480px) {
          .section-heading {
            font-size: 1.3rem;
          }
        }
      `}</style>

      <h1 className="section-heading">Education Events & Research Highlights</h1>
      <div className="cards-container">
        {cards.map((card, index) => (
          <div
            key={card.id}
            className={`card animate-card ${
              index % 2 === 0 ? "slide-left" : "slide-right"
            }`}
          >
            <img src={card.image} alt={card.title} className="card-img" />
            <div className="card-body">
              <h2 className="card-title">{card.title}</h2>
              <p className={`card-type ${card.type.toLowerCase()}`}>
                {card.type} • {card.date}
              </p>
              <p className="card-desc" style={{ color: "white" }}>{card.description }</p>
              <p className="card-location">{card.location}</p>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
