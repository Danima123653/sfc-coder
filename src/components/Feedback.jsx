import React, { useState } from "react";
import { FaRegStar } from "react-icons/fa";

const Feedback = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    visit_date: "",
    rating: "",
    user_type: "General",
    event_attend: "Select an event",
    message: "",
  });

  const [errors, setErrors] = useState([]);
  const [hoverRating, setHoverRating] = useState(0);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleRating = (value) => {
    setFormData({ ...formData, rating: value });
  };

  const validateForm = () => {
    let errorList = [];
    if (!formData.name.trim()) {
      errorList.push("Please enter your name.");
    }
    if (!formData.message.trim() || formData.message.length < 6) {
      errorList.push("Please enter a message (at least 6 characters).");
    }
    if (!formData.rating) {
      errorList.push("Please choose an overall rating.");
    }
    return errorList;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errorList = validateForm();
    if (errorList.length > 0) {
      setErrors(errorList);
    } else {
      setErrors([]);
      console.log("Form Submitted ✅", formData);
      alert("Feedback submitted successfully!");
      setFormData({
        name: "",
        email: "",
        visit_date: "",
        rating: "",
        user_type: "General",
        event_attend: "Select an event",
        message: "",
      });
    }
  };

  return (
    <div>
      <div className="container py-5">
        <div className="row justify-content-center">
          <div className="col-lg-8">
            <div className="card shadow">
              <div className="card-header py-3 text-center">
                <h2 className="h4 mb-0">
                  <i className="fas fa-comment me-2 text-white"></i>Send us feedback
                </h2>
              </div>
              <div className="card-body p-4">
                <p className="lead">
                  Tell us what you liked or how we can improve — short or long,
                  we read every message.
                </p>

                {errors.length > 0 && (
                  <div className="alert alert-danger">
                    {errors.map((err, i) => (
                      <div key={i}>{err}</div>
                    ))}
                  </div>
                )}

                <form onSubmit={handleSubmit}>
                  <div className="row">
                    <div className="col-md-6 mb-3">
                      <label className="form-label required-field">
                        Your name
                      </label>
                      <input
                        type="text"
                        name="name"
                        className="form-control"
                        placeholder="e.g. Ali Khan"
                        value={formData.name}
                        onChange={handleChange}
                        required
                      />
                    </div>
                    <div className="col-md-6 mb-3">
                      <label className="form-label">Email (optional)</label>
                      <input
                        type="email"
                        name="email"
                        className="form-control"
                        placeholder="you@example.com"
                        value={formData.email}
                        onChange={handleChange}
                      />
                    </div>
                  </div>

                  <div className="mb-3">
                    <label className="form-label">Visited on</label>
                    <input
                      type="text"
                      name="visit_date"
                      className="form-control"
                      placeholder="e.g. 2025-08-15 or Summer 2025"
                      value={formData.visit_date}
                      onChange={handleChange}
                    />
                  </div>

                  {/* Rating */}
                  <div className="mb-3">
                    <label className="form-label required-field">
                      Overall rating
                    </label>
                    <FaRegStar />
                    <div className="rating-stars mb-2">
                      {[1, 2, 3, 4, 5].map((value) => (
                        <span
                          key={value}
                          className="star"
                          style={{
                            cursor: "pointer",
                            color:
                              value <= (hoverRating || formData.rating)
                                ? "gold"
                                : "#ddd",
                            fontSize: "1.5rem",
                          }}
                          onClick={() => handleRating(value)}
                          onMouseEnter={() => setHoverRating(value)}
                          onMouseLeave={() => setHoverRating(0)}
                        >
                          <i className="fas fa-star"></i>
                        </span>
                      ))}
                    </div>
                    <div className="small-text">Click on stars to rate</div>
                  </div>

                  <div className="row">
                    <div className="col-md-6 mb-3">
                      <label className="form-label">User Type</label>
                      <select
                        name="user_type"
                        className="form-select"
                        value={formData.user_type}
                        onChange={handleChange}
                      >
                        <option>General</option>
                        <option>Professor</option>
                        <option>Head of Department</option>
                        <option>Staff</option>
                        <option>Principal</option>
                        <option>Lecturer</option>
                      </select>
                    </div>
                    <div className="col-md-6 mb-3">
                      <label className="form-label">Events Attended</label>
                      <select
                        name="event_attend"
                        className="form-select"
                        value={formData.event_attend}
                        onChange={handleChange}
                      >
                        <option>Select an event</option>
                        <option>Culture Day</option>
                        <option>Sports Day</option>
                        <option>Annual Function</option>
                        <option>Convocation Day</option>
                      </select>
                    </div>
                  </div>

                  <div className="mb-3">
                    <label className="form-label required-field">
                      Comments
                    </label>
                    <textarea
                      name="message"
                      className="form-control"
                      rows="4"
                      placeholder="Write about your experience..."
                      value={formData.message}
                      onChange={handleChange}
                      required
                    />
                    <div className="small-text">
                      Max 2000 characters. Be kind — no personal/financial data.
                    </div>
                  </div>

                  <div className="d-flex gap-2">
                    <button type="submit" className="btn btn-primary flex-fill">
                      Send Feedback
                    </button>
                    <button
                      type="reset"
                      className="btn btn-outline-secondary"
                      onClick={() =>
                        setFormData({
                          name: "",
                          email: "",
                          visit_date: "",
                          rating: "",
                          user_type: "General",
                          event_attend: "Select an event",
                          message: "",
                        })
                      }
                    >
                      Reset
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Feedback;
