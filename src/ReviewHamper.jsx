import React from "react";
import { useNavigate, Link } from "react-router-dom";
import "./ReviewHamper.css";

const ReviewHamper = () => {
  const navigate = useNavigate();

  const products = [
    {
      name: "Single Origin Dark Truffles",
      quantity: "Box of 12",
      price: "$45.00",
      image:
        "https://lh3.googleusercontent.com/aida-public/AB6AXuAby8qPMDhM4U7Fr6MgdXQXR-tzhzXAHxWXl3u49s7PtEaXklH4M07OXTyTbJMso9bAJ5o10WOmVbgN0j3jERplGa5tdVgReowpmLugUilSkiKFfQriLy9xmKTlBCJwMDDEk7u4cq-BmLYKniw7y1cwlYWQ5XmxeY63CFhsPyjqGsZaB0EUBIV9gRuV9cwI6nQupZf0fqVPiyFVjN6QCinYRBWNRS-stznK5QGN3AhCsS-t_eNup_zKnA",
    },
    {
      name: "Hazelnut Praline Assortment",
      quantity: "Box of 24",
      price: "$65.00",
      image:
        "https://lh3.googleusercontent.com/aida-public/AB6AXuD8ZKGQ5CAgKYC3AYr6ByAqSblnjEPgXco-emOTatVyr3jElo_2JPHNmbXiDMkvNKizywJQNLsN9n-KJ-fLInK8iYF20rkbquQLiWRHcm1T3s9USenMx9UO8kWKPQaW4lCUldEUfrmdZS63ctEZ-WNeawrScaHHb8xPDk33VHgTi2HI2DlTW-JvS_LxLSckZBIjaaIHX5gwV9bwDcPQs1dHVxmGRrwiPfiiev7KlQmlkzicx26h9PCw2g",
    },
    {
      name: "Artisan Mendiants",
      quantity: "150g Tin",
      price: "$30.00",
      image:
        "https://lh3.googleusercontent.com/aida-public/AB6AXuAY2vQF6CNqhC9W7Z5qEynAggX7vl4vB73tIfK4YGknGssJ-Oq55sudckQ8uwIEVm0BHo0rQZ6gdq54Y01L4XLJaZAL2S_PcXnDmtVVB7yaA0nldyRZhnwYJ6btW6n3cggF2O3vZ9tRSi3c-v6THpM2UgEkRCJRPZciGasi1EmYu-G7MgUKtitqnwgr04nE8oJuU3gaF5drHZn3VBrbyWnVqlDfLCeLz_rOGBw2WNpDNbOFDiwHvWoUxg",
    },
  ];

  return (
    <div className="review-page">
      {/* Header */}
      <header className="review-header">
        <div className="review-header-inner">
          <button
            className="brand-logo"
            onClick={() => navigate("/boutique")}
          >
            CHOCOLATIER
          </button>
        </div>
      </header>

      <main className="review-main">
        {/* Stepper */}
        <div className="stepper">
          <div className="step-line"></div>
          <div className="step-line-active"></div>

          <Link to="/vessel" className="step">
            <div className="step-circle completed">✓</div>
            <span>Vessel</span>
          </Link>

          <Link to="/contents" className="step">
            <div className="step-circle completed">✓</div>
            <span>Contents</span>
          </Link>

          <Link to="/personalize" className="step">
            <div className="step-circle completed">✓</div>
            <span>Personalize</span>
          </Link>

          <div className="step">
            <div className="step-circle current">4</div>
            <span className="current-label">Review</span>
          </div>
        </div>

        {/* Heading */}
        <section className="review-heading">
          <h1>Your Masterpiece</h1>
          <p>
            Review the selections for your custom luxury hamper before
            completing your order.
          </p>
        </section>

        <div className="review-layout">
          {/* LEFT COLUMN */}
          <div className="review-left">
            {/* Main Image */}
            <div className="main-preview">
              <img
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCrd6qbn88r7CQxKlvaTXecACXGb0lRVk7S-R4pfHbVmr9Gg0b4OO_kQJNdhsJ2yWLzJtIhDIKUQSZE1UhtgS-2rk7LqGQ8SGDNc4U63H6MlNLOWnl_4sMzcvfJ-ibo2yeJ8OEiuYtIG9NlhrJx6YfKcJ51a-IwH6uKYT7skctDa76E7A6tlU-ktqY5pb6PwKz7iUlqAtOGbA6NxxweNwoueH9d3oFxnUrM_hMth0ZWeid2x7KgDu0CdQ"
                alt="Luxury chocolate hamper"
              />

              <div className="preview-overlay"></div>

              <div className="preview-label">
                The Signature Selection
              </div>
            </div>

            {/* Details Grid */}
            <div className="details-grid">
              {/* Vessel */}
              <div className="glass-card">
                <div>
                  <div className="card-heading">
                    <h2>The Vessel</h2>

                    <button
                      className="edit-button"
                      onClick={() => navigate("/boutique")}
                    >
                      ✎
                    </button>
                  </div>

                  <h3>Mahogany Keepsake Box</h3>

                  <p>
                    Hand-finished dark wood with brass hinges and ivory silk
                    lining.
                  </p>
                </div>

                <img
                  className="detail-image"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuAnOuN4WD7XlQCg4dd3X6wD_5nQIl6qfz15prGlSZYgY8BAUal3eMqAj0ZwiGTdt-RsnvD-iRRFzvf6GIObMge56vfJz09I_SgJZS_5CfTBw5lDk9P0SUJ1KjQMyT0FmoW5yFTL4FpOj5073knSLxJGLyvadMEON3SRNsvgD9PZoQTPKbCryoVNoc_PgBOcoygak7FUIANDtNuOsOSZ-CQ3j2U0XOHFjQ0hu487S5GqcOQHeqd-MrJ1Pw"
                  alt="Mahogany keepsake box"
                />
              </div>

              {/* Personalization */}
              <div className="glass-card">
                <div className="card-heading">
                  <h2>Personalization</h2>

                  <button className="edit-button">✎</button>
                </div>

                <div className="personalization">
                  <span>RIBBON COLOR</span>

                  <div className="ribbon-info">
                    <div className="ribbon-dot"></div>
                    <p>Bordeaux Red</p>
                  </div>
                </div>

                <div className="personalization">
                  <span>GIFT MESSAGE</span>

                  <div className="gift-message">
                    <p>
                      "Wishing you a wonderful anniversary. Enjoy the
                      sweetness."
                    </p>
                    <small>— James</small>
                  </div>
                </div>
              </div>

              {/* Collection */}
              <div className="glass-card collection-card">
                <div className="collection-heading">
                  <h2>The Collection</h2>

                  <button className="edit-button collection-edit">
                    Edit ✎
                  </button>
                </div>

                <div className="collection-list">
                  {products.map((product) => (
                    <div className="collection-item" key={product.name}>
                      <div className="collection-product">
                        <img src={product.image} alt={product.name} />

                        <div>
                          <h3>{product.name}</h3>
                          <p>{product.quantity}</p>
                        </div>
                      </div>

                      <span className="product-price">
                        {product.price}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN */}
          <aside className="order-column">
            <div className="order-summary">
              <h2>Order Summary</h2>

              <div className="summary-items">
                <div>
                  <span>Mahogany Box</span>
                  <span>$85.00</span>
                </div>

                <div>
                  <span>Chocolate Collection</span>
                  <span>$140.00</span>
                </div>

                <div>
                  <span>Personalization</span>
                  <span>Complimentary</span>
                </div>

                <div>
                  <span>Shipping</span>
                  <span className="shipping-text">
                    Calculated at next step
                  </span>
                </div>
              </div>

              <div className="total-section">
                <div>
                  <h3>Total</h3>
                  <strong>$225.00</strong>
                </div>

                <p>Taxes included</p>
              </div>

              <button
                className="cart-button"
                onClick={() => navigate("/checkout")}
              >
                🛍 Add Hamper to Cart
              </button>

              <div
                className="secure-checkout"
                onClick={() => navigate("/checkout")}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    navigate("/checkout");
                  }
                }}
              >
                🔒 <span>Secure Checkout</span>
              </div>
            </div>
          </aside>
        </div>
      </main>

      {/* Footer */}
      <footer className="review-footer">
        <div className="footer-brand">
          <h2>CHOCOLATIER</h2>
          <p>
            Elevating the art of gifting through meticulous craftsmanship and
            unparalleled flavor.
          </p>
        </div>

        <div className="footer-columns">
          <div>
            <h3>Explore</h3>
            <button onClick={() => navigate("/boutique")}>Boutique</button>
            <button>Build Your Box</button>
            <button>Corporate Gifting</button>
          </div>

          <div>
            <h3>Support</h3>
            <button onClick={() => navigate("/privacy")}>Privacy Policy</button>
            <button onClick={() => navigate("/shipping")}>Shipping & Returns</button>
            <button onClick={() => navigate("/bulk-orders")}>Bulk Orders</button>
          </div>

          <div>
            <h3>Company</h3>
            <button>Our Story</button>
            <button>Sustainability</button>
            <button>Contact</button>
          </div>

          <div>
            <h3>Join the Society</h3>

            <div className="newsletter">
              <input type="email" placeholder="Your Email" />
              <button>→</button>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          © 2024 LUXE CONFECTIONS. ALL RIGHTS RESERVED.
        </div>
      </footer>
    </div>
  );
};

export default ReviewHamper;