import { useState } from "react";
import { Link } from "react-router-dom";
import "./GrandCruPage.css";

function GrandCruPage() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [quantity, setQuantity] = useState(1);
  const [email, setEmail] = useState("");

  const decreaseQuantity = () => {
    setQuantity((current) => Math.max(1, current - 1));
  };

  const increaseQuantity = () => {
    setQuantity((current) => current + 1);
  };

  const handleSubscribe = (e) => {
    e.preventDefault();

    if (email) {
      alert(`Thank you for subscribing, ${email}`);
      setEmail("");
    }
  };

  return (
    <div className="grand-cru-page">

      {/* NAVBAR */}
      <header className="grand-cru-navbar">
        <button
          className="grand-cru-nav-button"
          onClick={() => setMenuOpen(true)}
          aria-label="Open menu"
        >
          ☰
        </button>

        <Link to="/" className="grand-cru-logo">
          CHOCOLATIER
        </Link>

        <div className="grand-cru-nav-actions">
          <button className="grand-cru-nav-button" aria-label="Search">
            ⌕
          </button>

          <button className="grand-cru-nav-button cart-button" aria-label="Cart">
            🛍
            <span className="cart-dot"></span>
          </button>
        </div>
      </header>

      {/* MENU DRAWER */}
      {menuOpen && (
        <>
          <div
            className="grand-cru-menu-overlay"
            onClick={() => setMenuOpen(false)}
          />

          <aside className="grand-cru-menu-drawer">
            <div className="grand-cru-drawer-header">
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
      <main className="grand-cru-main">

        <div className="grand-cru-container">

          {/* PRODUCT GALLERY */}
          <div className="grand-cru-gallery">

            {/* MAIN IMAGE */}
            <div className="grand-cru-main-image">
              <img
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDEK2_N0VTQRiPbcRYxyjuSf9lw7ylV1vwH3-EonVZ_ozzf9eGYYQKZ1w93Gw-AQrbyOaWLutZWjEVfiNq3AwP3Qs-ixvK0Wd73iQPGAxq2GUr8WyhvGYkdKMlZkRVLtmqzWcyzVT4CU-tuFRQzuXoCWSWQJ67sEd5MnuZtkEl5qkqMdPvF75rd4qk7Bkj--TLYEfD3WvJ3foSXP88BfK0pPiur3OcS0bhf3SVTHgcJ0tDVJZ07HJ0GhQ"
                alt="Grand Cru Truffle Box"
              />
            </div>

            {/* THUMBNAILS */}
            <div className="grand-cru-thumbnails">

              <div className="grand-cru-thumbnail">
                <img
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuAUurtBWE-tp58tB9VUDeECwAOYpdaASx5Efus5ZwdabZ19ygu9Pi8Zr1EwbULKw5OgUCjZx-Pb4Jjh0MwogXElKgzVaTkm9-gIDFHPYA_F_EVDWIXk1KY80hz-yfItrfYcb6c0NB5JlN6TVHpiXSu-9TReJtwg4F09TV2hBiZdMnLQ7b1aysQVHhpGIz2Rz-epMvhSe-sh3ftedB02ydIcxOKyYS878R_C7FGp8jxgkQkXCmM2DP2FTw"
                  alt="Truffle Detail"
                />
              </div>

              <div className="grand-cru-thumbnail">
                <img
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuDC6VQolTFluThMyT_qsDx3yRMDWTAmEQKH4Qb6SJ9yMrWVCBoBGTE78S9brTJYieGdZZvzIaiTSYvogCUTmZBTGwHYBUri46Lgzpwonyr-c07xOpPUTw5JGPcjeoYvYUdEhrDn06szfdwU7xL_xjLgTah_EjVjvFgRYh3stL1LK8xT-rAsRMKouY35pQjuSIhGRy5ocsbIeOZLHMxptflBpTN6ohHaQ5bVoSEegotnH7Qkg6Um2rjf5w"
                  alt="Open Grand Cru Box"
                />
              </div>

            </div>
          </div>

          {/* PRODUCT DETAILS */}
          <div className="grand-cru-details">

            <div className="grand-cru-sticky">

              {/* BREADCRUMB */}
              <nav className="grand-cru-breadcrumb">
                <Link to="/build-your-box">Boutique</Link>
                <span>›</span>
                <span>Truffles</span>
                <span>›</span>
                <strong>Grand Cru Box</strong>
              </nav>

              {/* TITLE + PRICE */}
              <div className="grand-cru-title-section">
                <h1>Grand Cru Truffle Box</h1>
                <p>$85.00</p>
              </div>

              {/* DESCRIPTION */}
              <div className="grand-cru-description">
                An extraordinary curation of our finest dark chocolate
                truffles, crafted from rare single-origin cocoa beans.
                Hand-rolled and lightly dusted in rich cocoa powder,
                presented in our signature gold-foil embossed keepsake box.
              </div>

              {/* QUANTITY */}
              <div className="grand-cru-quantity-row">
                <div className="grand-cru-quantity">
                  <button
                    onClick={decreaseQuantity}
                    aria-label="Decrease quantity"
                  >
                    −
                  </button>

                  <input
                    type="number"
                    min="1"
                    value={quantity}
                    onChange={(e) =>
                      setQuantity(Math.max(1, Number(e.target.value) || 1))
                    }
                    aria-label="Quantity"
                  />

                  <button
                    onClick={increaseQuantity}
                    aria-label="Increase quantity"
                  >
                    +
                  </button>
                </div>
              </div>

              {/* ACTION BUTTONS */}
              <div className="grand-cru-actions">

                <button
                  className="grand-cru-primary-button"
                  onClick={() =>
                    alert(
                      `${quantity} Grand Cru Truffle Box${
                        quantity > 1 ? "es" : ""
                      } added to hamper`
                    )
                  }
                >
                  🛒 Add to Hamper
                </button>

                <button
                  className="grand-cru-secondary-button"
                  onClick={() => alert("Enquiry submitted successfully.")}
                >
                  ✉ Add to Enquiry
                </button>

              </div>

              {/* DETAILS ACCORDION */}
              <div className="grand-cru-accordions">

                <details open>
                  <summary>
                    <span>Tasting Notes</span>
                    <span>⌄</span>
                  </summary>

                  <div className="grand-cru-accordion-content">
                    <p>
                      A complex journey of flavors beginning with intense
                      dark cocoa, revealing hidden notes of dark cherry,
                      subtle smoke, and finishing with a smooth, lingering
                      warmth.
                    </p>

                    <div className="grand-cru-tags">
                      <span>Intense</span>
                      <span>Fruity</span>
                      <span>Smooth</span>
                    </div>
                  </div>
                </details>

                <details>
                  <summary>
                    <span>Ingredients & Allergens</span>
                    <span>⌄</span>
                  </summary>

                  <div className="grand-cru-accordion-content">
                    <p>
                      Single-origin dark chocolate (cocoa mass, sugar,
                      cocoa butter, vanilla extract), fresh heavy cream,
                      unsalted butter, cocoa powder.
                    </p>

                    <p className="allergen-text">
                      Allergens: Contains dairy. May contain traces of nuts
                      and soy.
                    </p>
                  </div>
                </details>

                <details>
                  <summary>
                    <span>Artisan Story</span>
                    <span>⌄</span>
                  </summary>

                  <div className="grand-cru-accordion-content artisan-story">
                    <span className="artisan-icon">✦</span>

                    <p>
                      Each truffle in this box represents over 72 hours of
                      meticulous craftsmanship. Our Master Chocolatier
                      sources the rarest beans directly from small-batch
                      cooperatives, ensuring both exceptional quality and
                      sustainable practices.
                    </p>
                  </div>
                </details>

              </div>

            </div>
          </div>

        </div>
      </main>

      {/* FOOTER */}
      <footer className="grand-cru-footer">

        <div className="grand-cru-footer-grid">

          <div className="grand-cru-footer-brand">
            <h2>CHOCOLATIER</h2>

            <p>
              Crafting moments of pure indulgence through the art of fine
              chocolate making.
            </p>
          </div>

          <div className="grand-cru-footer-links">

            <div>
              <h3>Links</h3>

              <Link to="/privacy">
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

            <div>
              <h3>Connect</h3>

              <a href="#instagram">Instagram</a>
              <a href="#journal">Journal</a>
            </div>

          </div>

          <div className="grand-cru-newsletter">

            <h3>Newsletter</h3>

            <p>
              Join our inner circle for exclusive releases and tasting
              events.
            </p>

            <form onSubmit={handleSubscribe}>
              <input
                type="email"
                placeholder="Your email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />

              <button type="submit">
                Subscribe →
              </button>
            </form>

          </div>

        </div>

        <div className="grand-cru-footer-bottom">
          <p>
            © 2024 LUXE CONFECTIONS. ALL RIGHTS RESERVED.
          </p>

          <div>
            🔒 &nbsp; 💳
          </div>
        </div>

      </footer>

    </div>
  );
}

export default GrandCruPage;