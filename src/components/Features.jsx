const features = [
  "Real-Time",
  "Find & Book",
  "Appointments",
  "Doctor Connect",
  "Digital Prescription",
  "Laboratory",
  "Pharmacy",
  "Medical History",
  "Digital Records",
];

const featureIcons = ["◷", "♧", "▦", "♡", "▤", "⚗", "⊕", "◴", "⌁"];

function Features() {
  return (
    <section className="section features">
      <div className="center-heading">
        <span className="pill">● All Your Healthcare Needs</span>
        <h2>
          Our Features. <span>Everything for better care.</span>
        </h2>
        <p>
          From finding the right doctor and clinic to managing prescriptions,
          lab reports and medical records.
        </p>
      </div>

      <div className="feature-circle">
        <div className="circle-inner">ϟ</div>

        {features.map((feature, index) => (
          <div className={`feature-item feature-${index}`} key={feature}>
            <span>{featureIcons[index]}</span>
            <small>{feature}</small>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Features;
