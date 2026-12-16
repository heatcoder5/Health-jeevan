import { useState } from "react";

function Hero() {
  const [search, setSearch] = useState("");

  return (
    <section className="hero" id="home">
      <div className="availability">
        <span className="dot"></span>
        500+ doctors available now →
      </div>

      <h1>
        Better care starts with the
        <span> right cardiologist.</span>
      </h1>

      <p>
        Discover verified doctors, specialists and clinics near you. Search,
        compare and book the right care in just minutes.
      </p>

      <div className="search-card">
        <div className="search-input">
          <span>♧</span>
          <input
            type="text"
            placeholder="Search for doctors near you"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
        </div>

        <div className="search-actions">
          <button className="emergency-btn">✱ Emergency</button>
          <button
            className="find-btn"
            onClick={() =>
              alert(search ? `Searching for ${search}` : "Enter a doctor or speciality")
            }
          >
            Find Doctor →
          </button>
        </div>

        <div className="location-info">
          <span>⌖ Kolkata, India</span>
          <span>● Available today</span>
        </div>
      </div>
    </section>
  );
}

export default Hero;
