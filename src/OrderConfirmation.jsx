import React from "react";
import { Link } from "react-router-dom";
import "./OrderConfirmation.css";

const OrderConfirmation = () => {
  return (
    <div className="confirmation-page">

      {/* Header */}
      <header className="confirmation-header">
        <Link to="/" className="brand-name" aria-label="Go to home page">CHOCOLATIER</Link>
      </header>

      <main className="confirmation-main">

        {/* Breadcrumb */}
        <nav className="breadcrumb" aria-label="Breadcrumb">
          <Link to="/">Home</Link>
          <span className="material-symbols-outlined">chevron_right</span>
          <Link to="/checkout">Checkout</Link>
          <span className="material-symbols-outlined">chevron_right</span>
          <span className="active">Success</span>
        </nav>

        {/* Success Message */}
        <section className="success-section">

          <div className="success-icons">
            <span className="material-symbols-outlined sparkle small">
              auto_awesome
            </span>

            <span className="material-symbols-outlined sparkle large">
              stars
            </span>

            <span className="material-symbols-outlined sparkle small">
              auto_awesome
            </span>
          </div>

          <h1>Order Placed. Thank You!</h1>

          <p>
            Your exquisite selection is being prepared with the utmost care.
          </p>
        </section>

        {/* Order Information */}
        <section className="order-info-grid">

          <div className="info-card">
            <span className="info-label">Order Number</span>
            <span className="info-value">#CHOC-82910</span>
          </div>

          <div className="info-card">
            <span className="info-label">Estimated Delivery</span>
            <span className="info-value">October 24 - 26</span>
          </div>

        </section>

        {/* Order Summary */}
        <section className="summary-card">

          <div className="summary-header">
            <h2>Order Summary</h2>

            <span className="paid-badge">
              Paid
            </span>
          </div>

          <div className="product-summary">

            <div className="product-image">
              <img
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBFilV9AB2GAQ8kXrjfs9Ysfgyy0ctTdJH-sMJAEkC8EN-sczlaYy4SvVqkV68nYeUQ66cUBj7uFcJPOuGTvmI4sI33Df6plYqNzvdGgO8hY0MfLvZ_k-xuYhPhrdYE_ytW5oQ582FzOOGNdh4y0OP9bwEmSvLLslRB-VeR9QrPKxwnE4mEAWP-fAEoBr53V5oakJhZ3Ih_qfCO2hOY0e_IZBeta1WMrN81K6j92MTkmaMDMmTAlUBRGw"
                alt="Signature Truffle Collection"
              />
            </div>

            <div className="product-details">
              <h3>Signature Truffle Collection</h3>

              <p>
                12-piece handcrafted assortment
              </p>

              <span className="packaging">
                <span className="material-symbols-outlined">
                  inventory_2
                </span>

                Gift Packaging Included
              </span>
            </div>

            <div className="product-price">
              <strong>$65.00</strong>
              <span>Qty: 1</span>
            </div>

          </div>

          <div className="total-paid">
            <span>Total Paid</span>
            <strong>$72.50</strong>
          </div>

        </section>

        {/* Shipping Destination */}
        <section className="shipping-card">

          <div className="shipping-icon">
            <span className="material-symbols-outlined">
              local_shipping
            </span>
          </div>

          <div className="shipping-details">

            <h2>Shipping Destination</h2>

            <address>
              <strong>Eleanor Vance</strong>
              <br />
              1042 Hill House Lane
              <br />
              Suite 3B
              <br />
              Boston, MA 02108
            </address>

          </div>

        </section>

        {/* Action Buttons */}
        <div className="confirmation-actions">

          <button
            type="button"
            className="primary-action"
            onClick={() => {
              window.location.href = "/";
            }}
          >
            <span className="material-symbols-outlined">
              arrow_back
            </span>

            Continue Shopping
          </button>

          <button type="button" className="secondary-action">
            View Order Details

            <span className="material-symbols-outlined">
              receipt_long
            </span>
          </button>

        </div>

      </main>

      {/* Footer */}
      <footer className="confirmation-footer">

        <div className="footer-grid">

          <div className="footer-brand">

            <span className="footer-logo">
              CHOCOLATIER
            </span>

            <p>
              Crafting moments of indulgence through uncompromising quality
              and artistry.
            </p>

          </div>

          <div className="footer-links">

            <Link to="/privacy">Privacy Policy</Link>
            <Link to="/shipping">Shipping &amp; Returns</Link>

          </div>

          <div className="footer-links">

            <Link to="/bulk-orders">Bulk Orders</Link>
            <Link to="/sustainability">Sustainability</Link>

          </div>

          <div className="footer-bottom">
            © 2024 LUXE CONFECTIONS. ALL RIGHTS RESERVED.
          </div>

        </div>

      </footer>

    </div>
  );
};

export default OrderConfirmation;