import { useState } from "react";
import { Link } from "react-router-dom";
import "./PrivacyPage.css";

function PrivacyPage() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [email, setEmail] = useState("");

  const subscribe = (e) => {
    e.preventDefault();

    if (email) {
      alert(`Thank you for subscribing, ${email}`);
      setEmail("");
    }
  };

  return (
    <div className="privacy-page">

      {/* NAVBAR */}
      <header className="privacy-navbar">
        <button
          className="privacy-nav-button"
          onClick={() => setMenuOpen(true)}
        >
          ☰
        </button>

        <Link to="/" className="privacy-logo">
          CHOCOLATIER
        </Link>

        <button className="privacy-nav-button">
          ⌕
        </button>
      </header>

      {/* MENU */}
      {menuOpen && (
        <>
          <div
            className="privacy-menu-overlay"
            onClick={() => setMenuOpen(false)}
          />

          <aside className="privacy-menu-drawer">
            <div className="privacy-drawer-header">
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
      <main className="privacy-main">

        {/* HEADER */}
        <header className="privacy-header">
          <h1>Privacy Policy</h1>

          <p>
            Last updated: August 14, 2026
          </p>
        </header>

        <div className="privacy-content">

          {/* SECTION 1 */}
          <section className="privacy-section">
            <h2>1. Introduction</h2>

            <p>
              Welcome to Luxe Confections. We respect your privacy and are
              committed to protecting your personal data. This privacy policy
              will inform you as to how we look after your personal data when
              you visit our website (regardless of where you visit it from)
              and tell you about your privacy rights and how the law protects
              you.
            </p>

            <p>
              Please read this privacy policy carefully to understand our
              practices regarding your personal data and how we will treat it.
            </p>
          </section>

          {/* SECTION 2 */}
          <section className="privacy-section">
            <h2>2. Data We Collect</h2>

            <p>
              We may collect, use, store and transfer different kinds of
              personal data about you which we have grouped together as
              follows:
            </p>

            <ul>
              <li>
                <strong>Identity Data:</strong> includes first name, last
                name, username or similar identifier.
              </li>

              <li>
                <strong>Contact Data:</strong> includes billing address,
                delivery address, email address and telephone numbers.
              </li>

              <li>
                <strong>Financial Data:</strong> includes bank account and
                payment card details (processed securely via our third-party
                payment providers).
              </li>

              <li>
                <strong>Transaction Data:</strong> includes details about
                payments to and from you and other details of products you
                have purchased from us.
              </li>

              <li>
                <strong>Technical Data:</strong> includes internet protocol
                (IP) address, your login data, browser type and version,
                time zone setting and location.
              </li>
            </ul>
          </section>

          {/* SECTION 3 */}
          <section className="privacy-section">
            <h2>3. Cookies & Tracking</h2>

            <p>
              You can set your browser to refuse all or some browser cookies,
              or to alert you when websites set or access cookies. If you
              disable or refuse cookies, please note that some parts of this
              website may become inaccessible or not function properly.
            </p>

            <p>
              We use cookies to enhance your browsing experience, serve
              personalized ads or content, and analyze our traffic. Our
              bespoke artisan platform requires certain essential cookies to
              maintain your session and shopping cart integrity.
            </p>
          </section>

          {/* SECTION 4 */}
          <section className="privacy-section">
            <h2>4. Third-Party Sharing</h2>

            <p>
                            We may share your data with carefully selected logistics
              partners to ensure the safe and timely delivery of our delicate
              handcrafted confections.
            </p>
          </section>

          {/* CONTACT SECTION */}
          <section className="privacy-contact">
            <h3>Contacting Us Regarding Privacy</h3>

            <p>
              If you have any questions about this privacy policy or our
              privacy practices, please contact our dedicated team.
            </p>

            <div className="privacy-contact-details">
              <span>
                <span className="privacy-contact-icon">✉</span>
                privacy@luxeconfections.com
              </span>

              <span>
                <span className="privacy-contact-icon">⌂</span>
                123 Artisan Way, Culinary District, NY 10001
              </span>
            </div>
          </section>

        </div>
      </main>

      {/* FOOTER */}
      <footer className="privacy-footer">
        <div className="privacy-footer-grid">

          {/* BRAND */}
          <div className="privacy-footer-brand">
            <span className="privacy-footer-logo">
              CHOCOLATIER
            </span>

            <p>
              Crafting moments of indulgence through artisanal mastery.
            </p>
          </div>

          {/* LINKS */}
          <div className="privacy-footer-links">
            <Link
              to="/privacy"
              className="active"
            >
              Privacy Policy
            </Link>

            <Link to="/shipping">
              Shipping & Returns
            </Link>

            <Link to="/corporate">
              Bulk Orders
            </Link>

            <Link to="/sustainability">
              Sustainability
            </Link>
          </div>

          {/* NEWSLETTER */}
          <div className="privacy-footer-newsletter">
            <span>
              SUBSCRIBE TO OUR NEWSLETTER
            </span>

            <form onSubmit={subscribe}>
              <input
                type="email"
                placeholder="Email Address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />

              <button type="submit">
                JOIN
              </button>
            </form>
          </div>

        </div>

        <div className="privacy-copyright">
          © 2024 LUXE CONFECTIONS. ALL RIGHTS RESERVED.
        </div>
      </footer>

    </div>
  );
}

export default PrivacyPage;