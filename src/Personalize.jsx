import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Personalize.css";

const ribbons = [
  { name: "Classic Gold", color: "#D4AF37" },
  { name: "Deep Burgundy", color: "#800020" },
  { name: "Midnight Blue", color: "#191970" },
  { name: "Sage Green", color: "#9DC183" },
];

const steps = [
  { id: "size", label: "Select Size", number: "01", path: "/vessel" },
  { id: "contents", label: "Fill Box", number: "02", path: "/contents" },
  { id: "personalize", label: "Personalize", number: "03", path: "/personalize" },
  { id: "checkout", label: "Checkout", number: "04", path: "/checkout" },
];

function Personalize() {
  const navigate = useNavigate();
  const [selectedRibbon, setSelectedRibbon] = useState("Classic Gold");
  const [message, setMessage] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);

  const handleCheckout = () => {
    navigate("/checkout");
  };

  return (
    <div className="personalize-page">

      <header className="topbar">
        <button type="button" className="icon-btn menu-button" aria-label="Open menu" onClick={() => setMenuOpen(true)}>☰</button>
        <Link to="/" className="brand-link" aria-label="Go to home page">
          <h1>CHOCOLATIER</h1>
        </Link>
        <button type="button" className="icon-btn" aria-label="Search">⌕</button>
      </header>

      {menuOpen && (
        <>
          <div className="personalize-overlay" onClick={() => setMenuOpen(false)} />
          <aside className="personalize-drawer">
            <div className="personalize-drawer-header">
              <h3>MENU</h3>
              <button type="button" aria-label="Close menu" onClick={() => setMenuOpen(false)}>×</button>
            </div>
            <nav>
              <Link to="/" onClick={() => setMenuOpen(false)}>Home</Link>
              <Link to="/vessel" onClick={() => setMenuOpen(false)}>Select Size</Link>
              <Link to="/contents" onClick={() => setMenuOpen(false)}>Fill Box</Link>
              <Link to="/personalize" onClick={() => setMenuOpen(false)}>Personalize</Link>
              <Link to="/checkout" onClick={() => setMenuOpen(false)}>Checkout</Link>
            </nav>
          </aside>
        </>
      )}

      <main className="personalize-container">

        <section className="builder">

          <div className="stepper">
            {steps.map((step, index) => {
              const isCurrent = step.id === "personalize";
              const isComplete = index < 2;

              return (
                <React.Fragment key={step.id}>
                  <button
                    type="button"
                    className={`step ${isCurrent ? "current" : ""} ${isComplete ? "complete" : ""}`}
                    onClick={() => navigate(step.path)}
                    aria-label={`Go to ${step.label}`}
                  >
                    <span className="step-bullet">{step.number}</span>
                    <span className="step-label">{step.label}</span>
                  </button>
                  {index < steps.length - 1 && <span className="line" aria-hidden="true"></span>}
                </React.Fragment>
              );
            })}
          </div>

          <div className="page-heading">
            <h2>Personalize Your Gift</h2>
            <p>
              Add the finishing touches to make your chocolate hamper truly
              unforgettable.
            </p>
          </div>

          <section className="custom-section">
            <h3>1. Signature Ribbon</h3>
            <p>
              Choose a hand-tied silk ribbon to enclose your box.
            </p>

            <div className="ribbon-grid">
              {ribbons.map((ribbon) => (
                <button
                  key={ribbon.name}
                  type="button"
                  className={`ribbon-card ${
                    selectedRibbon === ribbon.name ? "selected" : ""
                  }`}
                  aria-pressed={selectedRibbon === ribbon.name}
                  onClick={() => setSelectedRibbon(ribbon.name)}
                >
                  <span
                    className="ribbon-circle"
                    style={{ backgroundColor: ribbon.color }}
                    aria-hidden="true"
                  ></span>

                  <span>{ribbon.name}</span>
                </button>
              ))}
            </div>
          </section>

          <section className="custom-section">
            <h3>2. Handwritten Note</h3>
            <p>
              Penned on heavy cream cardstock by our calligraphers.
            </p>

            <div className="message-card">
              <div className="message-header">
                <label>Your Message</label>
                <span>{message.length} / 250</span>
              </div>

              <textarea
                maxLength="250"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder={`Dear [Name],

Wishing you all the best...

Warmly,
[Your Name]`}
              />
            </div>
          </section>

        </section>

        <aside className="summary">

          <div className="summary-card">

            <h3>Hamper Summary</h3>

            <div className="summary-items">

              <div className="summary-item">
                <div className="summary-image">
                  <img
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuAUq8Q_JVlp1nJ6L7PROaHpe2QqvKNteyS0Kn131Q2dEc2atpX5LOD_-fw0VJS7hnCscw0d7ZbBn8yXlPkfDYX6rbi1WtG3MyyDkQ1Y6O1zPZeA2ndFy0w4DBKkOZvc-dywuoNbSZ9rOzSvZRdPMSsa562EznpTdJVtmUKLBX57GLe_5HlVjGqGSE64JPtfWaNx7T0gpAOl3Ivyl4GB1bMHS3rfOBo-gyGpqeyGcVpkXX1A7tU1DAAxwA"
                    alt="Dark chocolate truffles"
                  />
                </div>

                <div className="summary-info">
                  <h4>Dark Chocolate Truffles</h4>
                  <p>Box of 6</p>
                </div>

                <span>$35</span>
              </div>

              <div className="summary-item">
                <div className="summary-image">
                  <img
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuDwS4hKqC1JzRi5WpmerJRMHQ3g4tyLHR56loBjv-FetfS8QdHECKg4_dV36ncHo5TM5DsGyKAdbcTZWIXnALZ9nFd_atfBZjD76vIW_vkah3gAonbuXxWyJowx6FmmDURxtVVkzboRgw0c1S8a_0XlGqPazMv6vgYx1A9rYAFbxc5gUdqFoyMIheVtMzitcDtRLqpHklLrB1N3lDJXhL17Pr-xOm9WqDaCOGZyD0pI47jhzDb2s8nuGw"
                    alt="Sea salt caramels"
                  />
                </div>

                <div className="summary-info">
                  <h4>Sea Salt Caramels</h4>
                  <p>Box of 12</p>
                </div>

                <span>$42</span>
              </div>

            </div>

            <div className="total-area">
              <div>
                <span>Subtotal</span>
                <span>$77.00</span>
              </div>

              <div className="total">
                <span>Total</span>
                <strong>$77.00</strong>
              </div>

              <button
                className="checkout-btn"
                onClick={handleCheckout}
              >
                Proceed to Checkout
              </button>
            </div>

          </div>

        </aside>

      </main>

      <footer className="footer">
        <div className="footer-content">

          <div>
            <h2>LUXE CONFECTIONS</h2>
            <p>© 2024 LUXE CONFECTIONS. ALL RIGHTS RESERVED.</p>
          </div>

          <div className="footer-links">
            <Link to="/privacy">Privacy Policy</Link>
            <Link to="/shipping">Shipping & Returns</Link>
            <Link to="/bulk-orders">Bulk Orders</Link>
            <Link to="/sustainability">Sustainability</Link>
          </div>

        </div>
      </footer>

    </div>
  );
}

export default Personalize;