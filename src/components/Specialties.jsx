import { useState } from "react";

const specialties = [
  { icon: "✚", name: "All", sub: "Explore doctors" },
  { icon: "♡", name: "Cardiology", sub: "Heart care" },
  { icon: "◎", name: "Neurology", sub: "Brain & nerves" },
  { icon: "♧", name: "Pediatrics", sub: "Child care" },
  { icon: "❀", name: "Dermatology", sub: "Skin care" },
];

function Specialties() {
  const [selected, setSelected] = useState("Neurology");

  return (
    <section className="section specialties" id="about">
      <div className="section-heading">
        <div>
          <span className="eyebrow">EXPLORE SPECIALTIES</span>
          <h2>Find care by specialty</h2>
        </div>
        <a href="#ecosystem">View all →</a>
      </div>

      <div className="specialty-list">
        {specialties.map((item) => (
          <button
            key={item.name}
            className={`specialty-card ${
              selected === item.name ? "selected" : ""
            }`}
            onClick={() => setSelected(item.name)}
          >
            <span className="specialty-icon">{item.icon}</span>
            <span>
              <strong>{item.name}</strong>
              <small>{item.sub}</small>
            </span>
          </button>
        ))}
      </div>
    </section>
  );
}

export default Specialties;
