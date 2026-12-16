const ecosystems = [
  {
    title: "Clinic",
    subtitle: "Consultation & care",
    icon: "✚",
    items: ["Appointments", "Prescription", "Lab Request", "Medicine"],
  },
  {
    title: "Diagnostic Lab",
    subtitle: "Tests & reports",
    icon: "⚗",
    items: ["Book Tests", "Lab Reports", "Find Labs", "Test History"],
  },
  {
    title: "Patient",
    subtitle: "Your health journey",
    icon: "♙",
    items: ["Find Doctor", "Appointments", "Prescriptions", "Health Records"],
  },
  {
    title: "Medical Store",
    subtitle: "Medicines & pharmacy",
    icon: "✚",
    items: ["Medicines", "Orders", "Invoices", "Delivery"],
  },
];

function Ecosystem() {
  return (
    <section className="ecosystem section" id="ecosystem">
      <div className="center-heading">
        <span className="pill">● Connected Healthcare Ecosystem</span>
        <h2>
          One ecosystem. <span>Every step connected.</span>
        </h2>
        <p>
          Clinic, patients, diagnostic labs and medical stores connected
          through one seamless healthcare experience.
        </p>
      </div>

      <div className="ecosystem-center">
        <div className="ecosystem-logo">
          ♥
          <strong>JEEVAN DEV</strong>
          <small>Connected Healthcare Ecosystem</small>
        </div>
      </div>

      <div className="ecosystem-grid">
        {ecosystems.map((item) => (
          <div className="eco-card" key={item.title}>
            <div className="eco-heading">
              <span>{item.icon}</span>
              <div>
                <h3>{item.title}</h3>
                <small>{item.subtitle}</small>
              </div>
            </div>

            <div className="eco-items">
              {item.items.map((name, index) => (
                <button key={name}>
                  <span>{["✚", "▤", "⌕", "▣"][index]}</span>
                  {name}
                  <span>›</span>
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Ecosystem;
