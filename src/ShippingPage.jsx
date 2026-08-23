import { useState } from "react";
import { Link } from "react-router-dom";
import "./ShippingPage.css";

function ShippingPage() {
  const [openAccordion, setOpenAccordion] = useState(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [email, setEmail] = useState("");

  const toggleAccordion = (index) => {
    setOpenAccordion(openAccordion === index ? null : index);
  };

  const subscribe = (e) => {
    e.preventDefault();

    if (email) {
      alert(`Thank you for subscribing, ${email}`);
      setEmail("");
    }
  };

  const accordionItems = [
    {
      icon: "🚚",
      title: "Domestic & International Shipping",
      content: (
        <>
          <p>
            We offer meticulous shipping services to ensure your chocolates
            arrive perfectly.
          </p>

          <ul>
            <li>
              <strong>Continental US:</strong> Standard (3-5 business days),
              Express (2-day), and Overnight options available.
            </li>

            <li>
              <strong>Hawaii & Alaska:</strong> Express (2-day) is required to
              ensure freshness.
            </li>

            <li>
              <strong>International:</strong> Currently shipping to select
              countries in Europe and North America via Priority Courier
              (5-7 business days).
            </li>
          </ul>
        </>
      ),
    },

    {
      icon: "❄",
      title: "Warm Weather & Perishable Handling",
      content: (
        <>
          <p>
            Chocolate is sensitive to heat. We take extensive precautions
            during warmer months or when shipping to warm climates.
          </p>

          <p>
            When destination temperatures exceed 70°F (21°C), we automatically
            upgrade your packaging to include insulated liners and eco-friendly
            gel ice packs at a nominal flat fee. During these periods, we
            strongly recommend selecting 2-Day or Overnight shipping to prevent
            melting.
          </p>
        </>
      ),
    },

    {
      icon: "↩",
      title: "Returns & The CHOCOLATIER Guarantee",
      content: (
        <>
          <p>
            Due to the perishable nature of our artisanal goods, we do not
            accept traditional returns.
          </p>

          <p>
            However, your satisfaction is paramount. If your order arrives
            damaged, melted, or incorrect, please contact our Concierge within
            24 hours of delivery with photographic evidence. We will gladly
            arrange for a complimentary replacement or issue a credit to your
            account.
          </p>

          <a href="mailto:concierge@chocolatier.com" className="contact-concierge">
            Contact Concierge
          </a>
        </>
      ),
    },
  ];

  return (
    <div className="shipping-page">

      {/* NAVBAR */}
      <header className="shipping-navbar">
        <button
          className="shipping-nav-button"
          onClick={() => setMenuOpen(true)}
          aria-label="Menu"
        >
          ☰
        </button>

        <Link to="/" className="shipping-logo">
          CHOCOLATIER
        </Link>

        <button
          className="shipping-nav-button"
          aria-label="Search"
        >
          ⌕
        </button>
      </header>

      {/* MENU DRAWER */}
      {menuOpen && (
        <>
          <div
            className="shipping-menu-overlay"
            onClick={() => setMenuOpen(false)}
          />

          <aside className="shipping-menu-drawer">

            <div className="shipping-drawer-header">
              <h3>MENU</h3>

              <button onClick={() => setMenuOpen(false)}>
                ×
              </button>
            </div>

            <nav>
              <Link to="/" onClick={() => setMenuOpen(false)}>
                Home
              </Link>

              <Link
                to="/build-your-box"
                onClick={() => setMenuOpen(false)}
              >
                Build Your Box
              </Link>

              <Link
                to="/corporate"
                onClick={() => setMenuOpen(false)}
              >
                Bulk & Corporate Orders
              </Link>

              <Link
                to="/sustainability"
                onClick={() => setMenuOpen(false)}
              >
                Sustainability
              </Link>

              <Link
                to="/privacy"
                onClick={() => setMenuOpen(false)}
              >
                Privacy Policy
              </Link>

              <Link
                to="/shipping"
                onClick={() => setMenuOpen(false)}
              >
                Shipping & Returns
              </Link>
            </nav>

          </aside>
        </>
      )}

      {/* MAIN CONTENT */}
      <main className="shipping-main">

        {/* HEADER */}
        <div className="shipping-header fade-in-up">
          <h1>Shipping & Returns</h1>

          <p>
            Ensuring your artisanal confections arrive in pristine condition is
            our highest priority. Review our policies for temperature-controlled
            transit and our commitment to quality.
          </p>
        </div>

        {/* FEATURED IMAGE */}
        <div
          className="shipping-featured-image fade-in-up"
          style={{
            animationDelay: "0.1s",
          }}
        />

        {/* ACCORDIONS */}
        <div
          className="shipping-accordions fade-in-up"
          style={{
            animationDelay: "0.2s",
          }}
        >

          {accordionItems.map((item, index) => {
            const isOpen = openAccordion === index;

            return (
              <div
                className={`shipping-accordion ${
                  isOpen ? "accordion-open" : ""
                }`}
                key={index}
              >

                <button
                  className="accordion-button"
                  onClick={() => toggleAccordion(index)}
                  aria-expanded={isOpen}
                >

                  <div className="accordion-title-wrapper">

                    <span className="accordion-item-icon">
                      {item.icon}
                    </span>

                    <h2>{item.title}</h2>

                  </div>

                  <span className="accordion-arrow">
                    {isOpen ? "⌃" : "⌄"}
                  </span>

                </button>

                <div
                  className="accordion-content"
                  style={{
                    maxHeight: isOpen ? "1000px" : "0px",
                  }}
                >
                  <div className="accordion-inner">
                    {item.content}
                  </div>
                </div>

              </div>
            );
          })}

        </div>

      </main>

      {/* FOOTER */}
      <footer className="shipping-footer">

        <div className="shipping-footer-brand">

          <h3>LUXE CONFECTIONS</h3>

          <p>
            Elevating the art of gifting through meticulous craftsmanship and
            sustainable sourcing.
          </p>

        </div>

        <div className="shipping-footer-links">

          <Link to="/privacy">
            Privacy Policy
          </Link>

          <Link to="/shipping" className="active">
            Shipping & Returns
          </Link>

          <Link to="/corporate">
            Bulk Orders
          </Link>

          <Link to="/sustainability">
            Sustainability
          </Link>

        </div>

        <div className="shipping-footer-subscribe">

          <label>
            Subscribe for Exclusives
          </label>

          <form onSubmit={subscribe}>

            <input
              type="email"
              placeholder="Your Email Address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />

            <button type="submit">
              Join
            </button>

          </form>

          <p>
            © 2024 LUXE CONFECTIONS. ALL RIGHTS RESERVED.
          </p>

        </div>

      </footer>

    </div>
  );
}

export default ShippingPage;