import bannerImage from "../assets/images/5.jpg";
import "../assets/css/banner.css"; // custom css file import

const Banner = () => {
  return (
    <div className="banner-container">
      <div className="banner-image-wrapper">
        <img
          src={bannerImage}
          alt="College Banner"
          className="banner-image"
        />
      </div>

      {/* Text overlay */}
      <div className="banner-overlay">
        <h1 className="banner-title">SMART COLLEGE MANAGEMENT</h1>
        <p className="banner-text">
          Your journey to excellence begins with the right choice. By enrolling
          in our college, you open the door to a world full of opportunities
          where talent is nurtured, growth is encouraged, and future leaders are
          made. Take the first step towards shaping your tomorrow by securing
          your seat today. Join a vibrant community committed to academic
          excellence and personal development, and let us help you unlock your
          true potential.
        </p>
      </div>
    </div>
  );
};

export default Banner;
