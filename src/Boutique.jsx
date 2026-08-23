import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./Boutique.css";

const products = [
  {
    id: 1,
    category: "Signature Edition",
    name: "Grand Cru Truffle Box",
    price: "$85.00",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCWI90bllWkJPM_EL8Nb0CLXBjz51zS7hVtBSSFgZuXCacCz-a4Rw5WEPNUlXKHFHCrqrIvl4gWvdyYB0NlMaXk3nyfqR5ibdo3F9v0ur6yar8fGa2raz6OSnbrcZe44-0iwvR_TjJ34XAvQbg926WO-JjGbG7t3_0jOsst0BlQAgTQp_wU4blf3xDz6Mu0JHRor3Z8HsSe9_RhGYqaLbqaeTA6X3UMIOiIU5oUyPIZr3Hyl4AliXyCBhg",
  },
  {
    id: 2,
    category: "Origin Series",
    name: "Ecuadorian Gold Collection",
    price: "$120.00",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBQLdTqzk8iC7FxK4kn0zJMvqq1OKD3tP4H4gxpornEBm3zHDNMsv7yoff35rxK0NRLw2k5Z7v1yvufCmPtt4d3nv3-_BUf_p83DwhJzBLH-5t4HJ6Opw1vMmwPKtw8u4W6we13ZHdrFMhYscSqciw-VeAp_ozPEHn2P2joRszIrb0B98tZyMp_e0UQPBPADrTnRXnMaqnmg6C3I2no7M0yMttaqoKuMhad7fb7-xBfpnD6iJJWOlG9_g",
  },
  {
    id: 3,
    category: "Artisan Masterpiece",
    name: "The Rose Noir Sculpture",
    price: "$210.00",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBmMBKtnuxYd2QLp56JWaCSsJXyjwzx24JEr3l9PMS7hko_YbDeHpKIa-6FmApErsv51vETnguxrmmY_XG1zBg8iXQQICaZ9vJq0WbjqFEUeIE7YzRWSr_2BiC86MStIaLhMKmiD12QgaVjoPR7cun6TWehPcHBfYeReNwMJt8VRQgFCe9nDoQ6Yh9nmjTr6-gedTppY4rcTf8eFWpB1bbN6xN88ICvbuemrpPlDt4QC6-asKKJJTy_oA",
  },
  {
    id: 4,
    category: "Seasonal Limited",
    name: "Painter's Palette Box",
    price: "$65.00",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDa2J90TWTWz3UzhCk4pyf8oq7YMnrM-m23LncmRa_z_OyiucaIH5FXhxx5McsxWAmq1Rl9WeMMz_OJG8g7-DooFhPHLS7sLfqVvx6WXTFzPySStH--rsGpFcHv_Jn84zSCQB49kQelIjKpCXhzOY8YNV_cIYHdyh35E51HSNE6NroQmChDQ6j3fc1pxTcn-BMrBLqT9qjwQZi7ZxIYbjiChUwXtq1vmJdB44TlsSaPTIud1i5kRqDY5A",
  },
  {
    id: 5,
    category: "The Classics",
    name: "Harvest Medley Jar",
    price: "$45.00",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBlMheHOYAyMpccE9jPF90GX9Av5nV_0ZIVIcYFmoOmUbYGj1gFDu2YTgAzhUXbUvOPk9VQ8-dB84dDRPwDEu2xp4WmfQynBv9yYQPmgPSMeKarS3ct0zpdAeFhwRHpC1IMiIBALqjZ2Fjcq7sqwH1tG1f10UY7N7wUoWztrI8EJVynud4WBkWvO9fl6FZ0drzIlVnSxF4fW1X09dPKLR_FXoxrm8hewTnkDG4u1F_l_SDHT9ZjIcDuvw",
  },
  {
    id: 6,
    category: "Fresh Daily",
    name: "Midnight Berries",
    price: "$55.00",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDu4e5glbwEyYki1ci9l0mly-Vhk8WYqsrcbM4h5GIJ16rvfBn9VOHAH0IshCER5p375-er_DSucIaKzzaEVShHybMZDdxfTh8EmseBH4XxKRgRYLJM7xluNUGNU0oIu3xQau8mAoyybRGGdrQB77M5vQpouJRf9jBedkHZDhLqT-E6nGyosPsKBG_CNgczjaWno3ltWypBtsT-M4nUEO8B1Zmi-fMtDNFHMtYBVCuKt-U4QEmI8YWhbg",
  },
];

function Boutique() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="boutique-page">
      {/* Header */}
      <nav className="boutique-nav">
        <div className="boutique-nav-inner">
          <button type="button" className="icon-button" aria-label="Open navigation menu" onClick={() => setMenuOpen(true)}>
            <span className="material-symbols-outlined">menu</span>
          </button>

          <Link to="/" className="brand-name" aria-label="Go to home page">
            CHOCOLATIER
          </Link>

          <div className="nav-actions">
            <button className="icon-button" aria-label="Search">
              <span className="material-symbols-outlined">search</span>
            </button>

            <Link to="/cart" className="icon-button cart-button" aria-label="Cart">
              <span className="material-symbols-outlined">shopping_bag</span>
              <span className="cart-count">2</span>
            </Link>
          </div>
        </div>
      </nav>

      {menuOpen && (
        <>
          <div className="boutique-menu-overlay" onClick={() => setMenuOpen(false)} />
          <aside className="boutique-menu-drawer">
            <div className="boutique-menu-header">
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

      <main className="boutique-main">
        <div className="boutique-container">

          {/* Breadcrumb */}
          <nav className="breadcrumbs">
            <Link to="/">Home</Link>
            <span className="material-symbols-outlined">chevron_right</span>

            <Link to="/collections">The Collections</Link>
            <span className="material-symbols-outlined">chevron_right</span>

            <span className="current">Boutique</span>
          </nav>

          <div className="boutique-layout">

            {/* Sidebar */}
            <aside className="filter-sidebar">

              <div className="filter-section">
                <h3>Category</h3>

                <label>
                  <input type="checkbox" defaultChecked />
                  <span>Dark Collections</span>
                </label>

                <label>
                  <input type="checkbox" />
                  <span>Milk Truffles</span>
                </label>

                <label>
                  <input type="checkbox" />
                  <span>Artisanal Pralines</span>
                </label>

                <label>
                  <input type="checkbox" />
                  <span>Single Origin Bars</span>
                </label>
              </div>

              <div className="filter-section">
                <h3>Occasion</h3>

                <label>
                  <input type="radio" name="occasion" />
                  <span>Corporate Gifting</span>
                </label>

                <label>
                  <input type="radio" name="occasion" />
                  <span>Anniversary</span>
                </label>

                <label>
                  <input type="radio" name="occasion" />
                  <span>Celebration</span>
                </label>
              </div>

              <div className="filter-section">
                <h3>Price Range</h3>

                <input
                  className="price-slider"
                  type="range"
                  min="20"
                  max="500"
                  defaultValue="500"
                />

                <div className="price-labels">
                  <span>$20</span>
                  <span>$500+</span>
                </div>
              </div>

            </aside>

            {/* Products */}
            <section className="boutique-content">

              <div className="collection-header">
                <div>
                  <h1>Boutique Collection</h1>

                  <p>
                    Explore our curated selection of hand-crafted confections,
                    made with ethically sourced cocoa and rare botanicals.
                  </p>
                </div>

                <div className="sort-area">
                  <span>Sort By:</span>

                  <button className="sort-button">
                    Featured First
                    <span className="material-symbols-outlined">
                      expand_more
                    </span>
                  </button>
                </div>
              </div>

              {/* Product Grid */}
              <div className="product-grid">

                {products.map((product) => (
                  <article className="product-card" key={product.id}>

                    <Link
                      to={`/product/${product.id}`}
                      className="product-image-wrapper"
                    >
                      <div
                        className="product-image"
                        style={{
                          backgroundImage: `url("${product.image}")`,
                        }}
                      />

                      <div className="image-overlay" />
                    </Link>

                    <div className="product-info">

                      <span className="product-category">
                        {product.category}
                      </span>

                      <Link
                        to={`/product/${product.id}`}
                        className="product-name"
                      >
                        {product.name}
                      </Link>

                      <p className="product-price">
                        {product.price}
                      </p>

                      <Link
                        to={`/product/${product.id}`}
                        className="enquire-button"
                      >
                        Enquire Now
                      </Link>

                    </div>

                  </article>
                ))}

              </div>

              {/* Pagination */}
              <div className="pagination">

                <button className="pagination-arrow">
                  <span className="material-symbols-outlined">
                    chevron_left
                  </span>
                </button>

                <div className="pagination-numbers">
                  <button className="active">1</button>
                  <button>2</button>
                  <button>3</button>
                </div>

                <button className="pagination-arrow">
                  <span className="material-symbols-outlined">
                    chevron_right
                  </span>
                </button>

              </div>

            </section>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="boutique-footer">

        <div className="footer-grid">

          <div className="footer-brand">
            <h2>CHOCOLATIER</h2>
            <p>
              Crafting exceptional moments through the art of fine chocolate
              since 1924.
            </p>
          </div>

          <div className="footer-column">
            <h4>Collections</h4>
            <Link to="/boutique">The Boutique</Link>
            <Link to="/build-your-box">Build Your Box</Link>
            <Link to="/corporate-gifts">Corporate Gifts</Link>
            <Link to="/limited-series">Limited Series</Link>
          </div>

          <div className="footer-column">
            <h4>Philosophy</h4>
            <Link to="/our-story">Our Story</Link>
            <Link to="/sustainability">Sustainability</Link>
            <Link to="/cocoa-sourcing">Cocoa Sourcing</Link>
            <Link to="/artisans">Artisans</Link>
          </div>

          <div className="footer-newsletter">
            <h4>Newsletter</h4>

            <p>
              Join our inner circle for exclusive previews and seasonal
              releases.
            </p>

            <input
              type="email"
              placeholder="Your email address"
            />

            <button>Subscribe</button>
          </div>

        </div>

        <div className="footer-bottom">

          <p>
            © 2024 LUXE CONFECTIONS. ALL RIGHTS RESERVED.
          </p>

          <div>
            <Link to="/privacy">Privacy Policy</Link>
            <Link to="/shipping">Shipping & Returns</Link>
            <Link to="/sustainability">Sustainability</Link>
          </div>

        </div>

      </footer>
    </div>
  );
}

export default Boutique;