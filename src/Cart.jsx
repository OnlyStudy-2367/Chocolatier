import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Cart.css";

const cartItems = [
  {
    id: 1,
    name: "Signature Truffle Collection",
    description: "Box of 12",
    price: 45,
    quantity: 1,
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDINBRHLBN4piT43m2J-t2uEg3mCtcPSHwvxi-1Cfk0Zc109F0hYnoXPfoVd0pHV8r2lAZhUnr4v9ahrBrwbseIdya7i37O3hkGomvZeZlvRWRHS3hYTldL64eqwHLJxro38YIYPqfC2XopQB5zZQrEpWjcVv9WtSuijJrBiY98tbM3lNn5GBj1RMERSteqUX9fwsAqqq2X192tne7FA-2gFrQnJtaSdX51KRbRJ49f4eqnIF6kDTSr6g",
  },
  {
    id: 2,
    name: "Artisan Bar Trio",
    description: "Dark, Milk, White",
    price: 28,
    quantity: 1,
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCn7xL6aMZtvgBvzRaYhA9lVV66sDEeuuPcns8sfsYeFaUbADZma2A8EIA2EjT4zELrZNdny0qmPAZyPlLwlXnHDINwe13ofMvOdK1V3OxjxmCs6N2JQIA5__r1NE-cLgIygiQJvsZ7jvjDAU5GuJcCbNYdNrAznUnuWzrv-x3VbG9kOg4tZ6CpDJsTr3AR20hbuKQ7gC-3wlLTlY0-MBuX-z4fcmIc_baPW2RYUpUCZI6CoA28lHzOnQ",
  },
];

function Cart() {
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  const subtotal = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  return (
    <div className="cart-page">
      <header className="cart-header">
        <button type="button" className="header-icon" aria-label="Open navigation menu" onClick={() => setMenuOpen(true)}>☰</button>

        <Link to="/" className="cart-brand" aria-label="Go to home page">
          <h1>CHOCOLATIER</h1>
        </Link>

        <button type="button" className="header-icon" aria-label="Search">⌕</button>
      </header>

      {menuOpen && (
        <>
          <div className="cart-menu-overlay" onClick={() => setMenuOpen(false)} />
          <aside className="cart-menu-drawer">
            <div className="cart-menu-header">
              <h3>MENU</h3>
              <button type="button" aria-label="Close menu" onClick={() => setMenuOpen(false)}>×</button>
            </div>
            <nav>
              <Link to="/" onClick={() => setMenuOpen(false)}>Home</Link>
              <Link to="/boutique" onClick={() => setMenuOpen(false)}>Shop / Products</Link>
              <Link to="/cart" onClick={() => setMenuOpen(false)}>Cart</Link>
              <Link to="/checkout" onClick={() => setMenuOpen(false)}>Checkout</Link>
              <Link to="/order-confirmation" onClick={() => setMenuOpen(false)}>Order Success</Link>
            </nav>
          </aside>
        </>
      )}

      <main className="cart-main">
        <div className="cart-title">
          <h2>Your Cart</h2>
          <p>Review your selected confections before checkout.</p>
        </div>

        <div className="cart-layout">
          <section className="cart-items-section">
            <div className="cart-card">
              {cartItems.map((item) => (
                <div className="cart-item" key={item.id}>
                  <img src={item.image} alt={item.name} />

                  <div className="cart-item-info">
                    <h3>{item.name}</h3>
                    <p>{item.description}</p>

                    <div className="quantity-box">
                      <button>−</button>
                      <span>{item.quantity}</span>
                      <button>+</button>
                    </div>
                  </div>

                  <div className="cart-item-price">
                    ${item.price.toFixed(2)}
                  </div>
                </div>
              ))}
            </div>

            <button className="continue-shopping">
              ← Continue Shopping
            </button>
          </section>

          <aside className="cart-summary">
            <h3>Cart Summary</h3>

            <div className="summary-row">
              <span>Subtotal</span>
              <span>${subtotal.toFixed(2)}</span>
            </div>

            <div className="summary-row">
              <span>Shipping</span>
              <span>Calculated at checkout</span>
            </div>

            <div className="summary-total">
              <span>Total</span>
              <span>${subtotal.toFixed(2)}</span>
            </div>

            <button
              className="checkout-button"
              onClick={() => navigate("/checkout")}
            >
              Proceed to Checkout
              <span>→</span>
            </button>
          </aside>
        </div>
      </main>

      <footer className="cart-footer">
        <h2>CHOCOLATIER</h2>

        <div className="footer-links">
          <span>Privacy Policy</span>
          <span>Shipping & Returns</span>
          <span>Bulk Orders</span>
          <span>Sustainability</span>
        </div>

        <p>© 2024 LUXE CONFECTIONS. ALL RIGHTS RESERVED.</p>
      </footer>
    </div>
  );
}

export default Cart;