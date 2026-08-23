import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Vessel.css";

const steps = [
  { id: "size", label: "Select Size", number: "01", path: "/vessel" },
  { id: "contents", label: "Fill Box", number: "02", path: "/contents" },
  { id: "personalize", label: "Personalize", number: "03", path: "/personalize" },
  { id: "checkout", label: "Checkout", number: "04", path: "/checkout" },
];

const Vessel = () => {
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="vessel-page">
      {/* Top App Bar */}
      <header className="vessel-header">
        <div className="vessel-header-inner">
          <button className="vessel-icon-btn" type="button" aria-label="Open menu" onClick={() => setMenuOpen(true)}>
            <span className="material-symbols-outlined">menu</span>
          </button>

          <Link to="/" className="vessel-logo-link" aria-label="Go to home page">
            <div className="vessel-logo">CHOCOLATIER</div>
          </Link>

          <button className="vessel-icon-btn" type="button" aria-label="Search">
            <span className="material-symbols-outlined">search</span>
          </button>
        </div>
      </header>

      {menuOpen && (
        <>
          <div className="vessel-overlay" onClick={() => setMenuOpen(false)} />
          <aside className="vessel-drawer">
            <div className="vessel-drawer-header">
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

      <div className="vessel-stepper" aria-label="Builder progress">
        {steps.map((step, index) => {
          const isCurrent = step.id === "size";
          const isComplete = index < 1;

          return (
            <React.Fragment key={step.id}>
              <button
                type="button"
                className={`vessel-step ${isCurrent ? "current" : ""} ${isComplete ? "complete" : ""}`}
                onClick={() => navigate(step.path)}
                aria-label={`Go to ${step.label}`}
              >
                <span className="vessel-step-bullet">{step.number}</span>
                <span className="vessel-step-label">{step.label}</span>
              </button>
              {index < steps.length - 1 && <span className="vessel-line" aria-hidden="true"></span>}
            </React.Fragment>
          );
        })}
      </div>

      <main className="vessel-main">
        <div className="vessel-product-grid">

          {/* Image Gallery */}
          <div className="vessel-gallery">
            <div className="vessel-main-image">
              <img
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDNcGxs1p6CsUSHUQgeUC8pxpczidGboInuVzJYa8QJKE522PP5v3uaWmSp0BuN_ZiJNKKzuFAjDzLAAUq3RrZuJ03TQiWBuC9P45PRwtiW-TuAZ3yqzWjVwW980XyuP0QrsawN56DzcAciTNJohuwU10Rtp0QBzSnUjSebYjuiiRnP7smlitrFvnVaWGeiHyJ1tEF2XjkLMq5sFJDtIBZkJT-C4zdVdONSTX58ZSuY3qNfLed17BZplA"
                alt="Luxury chocolate archive box"
              />
            </div>

            <div className="vessel-small-image">
              <img
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCaga8YbCJT0RHewWcyZeSCKj1C20jMWLV8kHXxb1LYgpLcDGX3JwuJcfGx8PSit8fH8XnB1U29F3kTCf-I58hRTA7AxNrp2_ANjAv69LHsoSZ1VJlLX_bkcmIb4oS7EYYIJ_shyXN7Wodg0wUqYUenhdE1jbVPXD6MY88Jf1TiBFnwCudEb9lJ4aawg77dY-s67FnVm2MNiHCq7DtpCeY3M3gIfH9Uji7j7cyg7EQGqZ5maCl1K2QjlA"
                alt="Dark chocolate truffle"
              />
            </div>

            <div className="vessel-small-image">
              <img
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAYVioBtOQC1tfmuuZSWoBFN2l5voi08L6UqhOQjN0ATnrPvfPd6Tnh4fOdef63_RVnf4wcb8Ida1mNEKkooDtGfAY60053jJmXpoIBM57EpZbxTULo7280gNCB5joP2z8ncOWo-XvCKlcm4Lso6cuwcP5KLHi3d8xY5VRG35cmtP5_pnPGgOS3WwqBVVjoGloncplXU-OSSXlLmy8RWPeEN7QxyceQKcpGmqi5TvelsLU2k8q1i9wmDw"
                alt="Burgundy chocolate box packaging"
              />
            </div>
          </div>

          {/* Product Details */}
          <div className="vessel-details">

            <nav className="vessel-breadcrumb">
              <a href="/boutique">Boutique</a>
              <span>/</span>
              <span>The Grand Archive</span>
            </nav>

            <h1>The Grand Archive</h1>

            <div className="vessel-price">$145.00</div>

            <p className="vessel-description">
              A masterpiece of culinary craftsmanship, The Grand Archive
              represents our most exhaustive exploration of flavor. Forty-eight
              individually hand-painted pralines, truffles, and ganaches housed
              in a tiered presentation box. Each piece is a testament to the
              tactile luxury of fine chocolate, utilizing rare single-origin
              cacaos and unexpected botanical infusions.
            </p>

            {/* Quantity + Action */}
            <div className="vessel-action-area">
              <div className="vessel-action-row">

                <div className="vessel-quantity">
                  <label htmlFor="qty">Quantity</label>
                  <input
                    id="qty"
                    min="1"
                    type="number"
                    defaultValue="1"
                  />
                </div>

                <button
                  className="vessel-add-btn"
                  type="button"
                  onClick={() => navigate("/contents")}
                >
                  <span>Add to Bag</span>
                  <span className="material-symbols-outlined">
                    shopping_bag
                  </span>
                </button>

              </div>
            </div>

            {/* Accordion */}
            <div className="vessel-accordion">

              <details open>
                <summary>
                  <span>Tasting Notes</span>
                  <span className="material-symbols-outlined">
                    expand_more
                  </span>
                </summary>

                <div className="vessel-accordion-content">
                  Expect a journey from bright, fruity Madagascar notes to
                  deep, earthy Ecuadorian profiles. The collection includes
                  infusions of Earl Grey, smoked sea salt, Sicilian pistachio,
                  and rare Tahitian vanilla.
                </div>
              </details>

              <details>
                <summary>
                  <span>Ingredients &amp; Allergens</span>
                  <span className="material-symbols-outlined">
                    expand_more
                  </span>
                </summary>

                <div className="vessel-accordion-content">
                  <p>
                    <strong>Ingredients:</strong> Cocoa mass, sugar, cocoa
                    butter, whole milk powder, fresh cream, butter, hazelnuts,
                    almonds, pistachios, sea salt, natural vanilla extract,
                    soy lecithin.
                  </p>

                  <p className="vessel-allergen">
                    Allergens: Contains Milk, Soy, and Tree Nuts. Produced in a
                    facility that also processes wheat and peanuts.
                  </p>
                </div>
              </details>

              <details>
                <summary>
                  <span>Shipping</span>
                  <span className="material-symbols-outlined">
                    expand_more
                  </span>
                </summary>

                <div className="vessel-accordion-content">
                  Ships via overnight air in climate-controlled packaging to
                  ensure perfect arrival. Orders placed before 1 PM EST ship
                  the same day.
                </div>
              </details>

            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="vessel-footer">
        <div className="vessel-footer-grid">

          <div className="vessel-footer-brand">
            <div>CHOCOLATIER</div>
            <p>
              Elevating the art of chocolate through meticulous craftsmanship
              and uncompromised ingredients.
            </p>
          </div>

          <div>
            <h4>Discover</h4>
            <ul>
              <li><a href="/boutique">Boutique</a></li>
              <li><a href="/review-hamper">Build Your Box</a></li>
              <li><a href="/bulk-orders">Corporate Gifting</a></li>
              <li><a href="/sustainability">Our Story</a></li>
            </ul>
          </div>

          <div>
            <h4>Support</h4>
            <ul>
              <li><Link to="/privacy">Privacy Policy</Link></li>
              <li><Link to="/shipping">Shipping &amp; Returns</Link></li>
              <li><Link to="/bulk-orders">Bulk Orders</Link></li>
              <li><Link to="/sustainability">Sustainability</Link></li>
            </ul>
          </div>

        </div>

        <div className="vessel-footer-bottom">
          © 2024 LUXE CONFECTIONS. ALL RIGHTS RESERVED.
        </div>
      </footer>
    </div>
  );
};

export default Vessel;