import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Checkout.css";

const steps = [
  { id: "size", label: "Select Size", number: "01", path: "/vessel" },
  { id: "contents", label: "Fill Box", number: "02", path: "/contents" },
  { id: "personalize", label: "Personalize", number: "03", path: "/personalize" },
  { id: "checkout", label: "Checkout", number: "04", path: "/checkout" },
];

const orderItems = [
  {
    name: "Signature Truffle Collection",
    description: "Box of 12",
    price: 45,
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDINBRHLBN4piT43m2J-t2uEg3mCtcPSHwvxi-1Cfk0Zc109F0hYnoXPfoVd0pHV8r2lAZhUnr4v9ahrBrwbseIdya7i37O3hkGomvZeZlvRWRHS3hYTldL64eqwHLJxro38YIYPqfC2XopQB5zZQrEpWjcVv9WtSuijJrBiY98tbM3lNn5GBj1RMERSteqUX9fwsAqqq2X192tne7FA-2gFrQnJtaSdX51KRbRJ49f4eqnIF6kDTSr6g",
  },
  {
    name: "Artisan Bar Trio",
    description: "Dark, Milk, White",
    price: 28,
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCn7xL6aMZtvgBvzRaYhA9lVV66sDEeuuPcns8sfsYeFaUbADZma2A8EIA2EjT4zELrZNdny0qmPAZyPlLwlXnHDINwe13ofMvOdK1V3OxjxmCs6N2JQIA5__r1NE-cLgIygiQJvsZ7jvjDAU5GuJcCbNYdNrAznUnuWzrv-x3VbG9kOg4tZ6CpDJsTr3AR20hbuKQ7gC-3wlLTlY0-MBuX-z4fcmIc_baPW2RYUpUCZI6CoA28lHzOnQ",
  },
];

function Checkout() {
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="checkout-page">
      <header className="checkout-header">
        <button type="button" className="checkout-icon" aria-label="Open navigation menu" onClick={() => setMenuOpen(true)}>☰</button>

        <Link to="/" className="checkout-brand" aria-label="Go to home page">
          <h1>CHOCOLATIER</h1>
        </Link>

        <button type="button" className="checkout-icon" aria-label="Search">⌕</button>
      </header>

      {menuOpen && (
        <>
          <div className="checkout-menu-overlay" onClick={() => setMenuOpen(false)} />
          <aside className="checkout-menu-drawer">
            <div className="checkout-menu-header">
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

      <div className="checkout-stepper" aria-label="Builder progress">
        {steps.map((step, index) => {
          const isCurrent = step.id === "checkout";
          const isComplete = index < 3;

          return (
            <React.Fragment key={step.id}>
              <button
                type="button"
                className={`checkout-step ${isCurrent ? "current" : ""} ${isComplete ? "complete" : ""}`}
                onClick={() => navigate(step.path)}
                aria-label={`Go to ${step.label}`}
              >
                <span className="checkout-step-bullet">{step.number}</span>
                <span className="checkout-step-label">{step.label}</span>
              </button>
              {index < steps.length - 1 && <span className="checkout-line" aria-hidden="true"></span>}
            </React.Fragment>
          );
        })}
      </div>

      <main className="checkout-main">
        <div className="checkout-heading">
          <h2>Secure Checkout</h2>
          <p>
            Please review your order and complete the details below.
          </p>
        </div>

        <div className="checkout-layout">

          {/* LEFT SIDE */}
          <section className="checkout-form-card">

            {/* CONTACT */}
            <section className="checkout-section">
              <div className="section-title">
                <span>1</span>
                <h3>Contact Details</h3>
              </div>

              <div className="form-grid">
                <div className="form-field">
                  <label>First Name</label>
                  <input type="text" />
                </div>

                <div className="form-field">
                  <label>Last Name</label>
                  <input type="text" />
                </div>

                <div className="form-field full">
                  <label>Email Address</label>
                  <input type="email" />
                </div>

                <div className="form-field full">
                  <label>Phone Number (Optional)</label>
                  <input type="tel" />
                </div>
              </div>
            </section>

            {/* DELIVERY */}
            <section className="checkout-section">
              <div className="section-title">
                <span>2</span>
                <h3>Delivery Information</h3>
              </div>

              <div className="form-grid">
                <div className="form-field full">
                  <label>Street Address</label>
                  <input type="text" />
                </div>

                <div className="form-field">
                  <label>City</label>
                  <input type="text" />
                </div>

                <div className="form-field">
                  <label>State / Province</label>
                  <input type="text" />
                </div>

                <div className="form-field">
                  <label>Zip / Postal Code</label>
                  <input type="text" />
                </div>

                <div className="form-field">
                  <label>Country</label>
                  <select>
                    <option>United States</option>
                    <option>Canada</option>
                    <option>United Kingdom</option>
                    <option>India</option>
                  </select>
                </div>
              </div>
            </section>

            {/* GIFT NOTE */}
            <section className="checkout-section">
              <div className="section-title">
                <span>3</span>
                <h3>Gift Note (Optional)</h3>
              </div>

              <div className="form-field">
                <label>Your Message</label>
                <textarea
                  placeholder="Add a personal touch to your gift..."
                ></textarea>
              </div>
            </section>

            <button
              className="payment-button"
              onClick={() => navigate("/order-confirmation")}
            >
              Continue to Payment
              <span>→</span>
            </button>

          </section>

          {/* RIGHT SIDE */}
          <aside className="checkout-sidebar">

            <div className="order-summary">
              <h3>Order Summary</h3>

              {orderItems.map((item) => (
                <div className="order-item" key={item.name}>
                  <img src={item.image} alt={item.name} />

                  <div className="order-info">
                    <h4>{item.name}</h4>
                    <p>{item.description}</p>
                  </div>

                  <span>${item.price.toFixed(2)}</span>
                </div>
              ))}

              <div className="price-details">
                <div>
                  <span>Subtotal</span>
                  <span>$73.00</span>
                </div>

                <div>
                  <span>Shipping</span>
                  <span>Calculated at next step</span>
                </div>

                <div className="total">
                  <span>Total</span>
                  <span>$73.00</span>
                </div>
              </div>
            </div>

            <div className="security-card">
              <p>🔒 Secure Encrypted Checkout</p>
              <p>🚚 Climate-Controlled Shipping</p>
            </div>

          </aside>
        </div>
      </main>

      <footer className="checkout-footer">
        <h2>CHOCOLATIER</h2>

        <div className="footer-links">
          <Link to="/privacy">Privacy Policy</Link>
          <Link to="/shipping">Shipping & Returns</Link>
          <Link to="/bulk-orders">Bulk Orders</Link>
          <Link to="/sustainability">Sustainability</Link>
        </div>

        <p>© 2024 LUXE CONFECTIONS. ALL RIGHTS RESERVED.</p>
      </footer>
    </div>
  );
}

export default Checkout;