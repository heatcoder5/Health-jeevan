import { useState } from "react";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const links = ["Home", "About", "Bed Management", "FAQ", "Contact"];

  return (
    <header className="navbar">
      <a href="#home" className="brand">
        <div className="brand-logo">✚</div>
        <div>
          <h2>Jeevan Dev</h2>
          <span>HEALTHCARE PLATFORM</span>
        </div>
      </a>

      <button className="menu-btn" onClick={() => setMenuOpen(!menuOpen)}>
        {menuOpen ? "✕" : "☰"}
      </button>

      <nav className={menuOpen ? "nav-links active" : "nav-links"}>
        {links.map((link) => (
          <a
            href={
              link === "Home"
                ? "#home"
                : `#${link.toLowerCase().replaceAll(" ", "-")}`
            }
            key={link}
            onClick={() => setMenuOpen(false)}
          >
            {link}
          </a>
        ))}
        <a href="#contact" className="login-btn">
          Login
        </a>
      </nav>
    </header>
  );
}

export default Navbar;
