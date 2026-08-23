import { useState } from "react";
import { Link } from "react-router-dom";
import "./BulkOrdersPage.css";

function BulkOrdersPage() {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Thank you! Our concierge team will contact you within 24 hours.");
  };

  return (
    <div className="bulk-page">

      {/* NAVBAR */}
      <header className="bulk-navbar">
        <button
          className="bulk-nav-button"
          onClick={() => setMenuOpen(true)}
        >
          ☰
        </button>

        <Link to="/" className="bulk-logo">
          CHOCOLATIER
        </Link>

        <button className="bulk-nav-button">
          ⌕
        </button>
      </header>

      {/* MENU */}
      {menuOpen && (
        <>
          <div
            className="bulk-menu-overlay"
            onClick={() => setMenuOpen(false)}
          />

          <aside className="bulk-menu-drawer">
            <div className="bulk-drawer-header">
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

      {/* MAIN */}
      <main className="bulk-main">

        {/* HERO */}
        <section className="bulk-hero-section">

          <div className="bulk-hero">

            <img
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAuQYlzri3-e5m6L8bUXpCD7ss4tfuOzGxhMdoHrnCrgElb9T_Fi8PaYVS3hWG-vpG01YgBiEHBQrh2GXY42VBu_PAzNTbevVFWkH5W7blGxz6w1ikgmUmCJUm4mbdvRvPWZBGCyJxW8lMb_tgTGKgjCBauB0on_Ca2pflLwA6dWAcszTHFo9A8vYtY0vIbexylKjxO0dER2gvUjdwImbJhAd9dElB0lrj8IiX62U27B6Awb8rDLXwn8Q"
              alt="Premium chocolate gift boxes"
            />

            <div className="bulk-hero-overlay" />

            <div className="bulk-hero-card">
              <h1>Corporate & Event Gifting</h1>

              <p>
                Elevate your corporate events and client appreciation
                with bespoke artisanal confections. Impeccably crafted,
                elegantly presented.
              </p>
            </div>

          </div>

        </section>

        {/* FEATURES */}
        <section className="bulk-features-section">

          <div className="bulk-features-grid">

            <div className="bulk-feature-card">
              <div className="bulk-feature-icon">♜</div>

              <h2>Concierge Service</h2>

              <p>
                A dedicated gifting specialist will guide you from
                selection to delivery, ensuring a flawless experience
                tailored to your specific needs.
              </p>
            </div>

            <div className="bulk-feature-card">
              <div className="bulk-feature-icon">✦</div>

              <h2>Custom Branding</h2>

              <p>
                Incorporate your company logo, custom ribbon colors,
                and personalized messaging to create a truly memorable
                unboxing experience.
              </p>
            </div>

            <div className="bulk-feature-card">
              <div className="bulk-feature-icon">◷</div>

              <h2>Efficient Lead Times</h2>

              <p>
                We accommodate high-volume orders with precision.
                Standard fulfillment typically requires 2-3 weeks,
                with expedited options available.
              </p>
            </div>

          </div>

        </section>

        {/* ENQUIRY FORM */}
        <section className="bulk-form-section">

          <div className="bulk-form-card">

            <div className="bulk-form-heading">
              <h2>Request a Consultation</h2>

              <p>
                Provide details about your upcoming event or corporate
                needs, and our concierge team will reach out within
                24 hours.
              </p>
            </div>

            <form onSubmit={handleSubmit}>

              <div className="bulk-form-row">

                <div className="bulk-input-group">
                  <label>First Name</label>
                  <input
                    type="text"
                    placeholder="Jane"
                    required
                  />
                </div>

                <div className="bulk-input-group">
                  <label>Last Name</label>
                  <input
                    type="text"
                    placeholder="Doe"
                    required
                  />
                </div>

              </div>

              <div className="bulk-form-row">

                <div className="bulk-input-group">
                  <label>Company (Optional)</label>
                  <input
                    type="text"
                    placeholder="Your Company Ltd."
                  />
                </div>

                <div className="bulk-input-group">
                  <label>Email Address</label>
                  <input
                    type="email"
                    placeholder="jane@example.com"
                    required
                  />
                </div>

              </div>

              <div className="bulk-input-group">
                <label>Estimated Order Volume</label>

                <select>
                  <option>50 - 100 boxes</option>
                  <option>100 - 500 boxes</option>
                  <option>500+ boxes</option>
                </select>
              </div>

              <div className="bulk-input-group">
                <label>Additional Details</label>

                <textarea
                  rows="4"
                  placeholder="Tell us about your event date, custom branding needs, or specific preferences..."
                />
              </div>

              <div className="bulk-submit">
                <button type="submit">
                  Submit Enquiry
                  <span>→</span>
                </button>
              </div>

            </form>

          </div>

        </section>

      </main>

      {/* FOOTER */}
      <footer className="bulk-footer">

        <div className="bulk-footer-grid">

          <div>
            <div className="bulk-footer-logo">
              CHOCOLATIER
            </div>

            <p className="bulk-copyright">
              © 2024 LUXE CONFECTIONS. ALL RIGHTS RESERVED.
            </p>
          </div>

          <div className="bulk-footer-links">
            <Link to="/privacy">
              Privacy Policy
            </Link>

            <Link to="/shipping">
              Shipping & Returns
            </Link>
          </div>

          <div className="bulk-footer-links">
            <Link to="/corporate" className="active">
              Bulk Orders
            </Link>

            <Link to="/sustainability">
              Sustainability
            </Link>
          </div>

        </div>

      </footer>

    </div>
  );
}

export default BulkOrdersPage;