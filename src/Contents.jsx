import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Contents.css";

const vesselPrice = 25;
const maxChocolates = 12;

const chocolates = [
  {
    id: "dark-cocoa-truffle",
    name: "Dark Cocoa Truffle",
    description: "70% Venezuelan Dark Chocolate",
    price: 3,
    category: "Truffles",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDdKqIgd3iU8iaFc5tJNgMDa6SPNuujq5e4cWZvdcwoyb4aWsSAIz-Qz9QNdCJKcZxXTqg9F1NNeP7zHJuXBRh4VsfPhr8hG-QSG5QFlPnF_JgMYK5Oa04hpwq74FcH0UFWULq5reSZhWGJN1rI67wH8bbqen08iHHQAFKocQjH3jw0mz2cLWesOB_98ypg9hQjcEJ2qMNz7b-GJq9Lmgk3Lq_BMd5HV8p7oTFASgrDTxqB8mZeBHazXA",
  },
  {
    id: "hazelnut-praline",
    name: "Hazelnut Praline",
    description: "Piedmont Hazelnut & Milk Chocolate",
    price: 3,
    category: "Pralines",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDgXbxDVXMUSzEYMNfCxGZW6jA0agcFqNd_4P04jNBWrD85SB4kKENEwyTsrx7wYxMSr9TnEbNHUFqyZAE3FkLBD0BSTDT6lqBBhxnzcS9cS12EfbfTYReQhXUpX2MzsZCDhTapYUdtO6S_WQ7CM5lc2X9-ftvX-9eCTF6Y8XrsreSlfC9EXI4NRJvEmHXGB_c1lHPYRuwSXWCiSDphYrkysCgbStwICkOiRMJLpHMUWU1CjPacZHLRpg",
    popular: true,
  },
  {
    id: "sea-salt-caramel",
    name: "Sea Salt Caramel",
    description: "Fleur de Sel & Dark Chocolate",
    price: 3,
    category: "Caramels",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDTLpViVNZXsDxOKZmsTryds89S2rweF1hO4RAYC-xnNW8os_Ayn01xlkTos95XMi6voivmw4N5x7qMheqO3AYtIN0RLPTvTUnKIYkOlyphfpb5CTXd-LBv1OV_vmjuKr8NmCEVHsaEl9U_2cIYWx0llzUx_DxZ6ba0P8z1jtQoiPoM7etH9DtoMNfKklxxpl3iahhZMmaPPJcc1-OKa843BxVZLmSGrCW51OtQCWA6NFlTG8O18trWeA",
  },
  {
    id: "ruby-gem",
    name: "Ruby Gem",
    description: "Fruity Ruby Chocolate & Raspberry",
    price: 3,
    category: "Dark Chocolate",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuApvaHe9uBwg8ZesOf-BzLdTFHwsz6qNGixdoLqO5aj0xg6RfTRa4RN_0omLLXBFnTw2zMQ-h6FJCBdQwGwq5hIe8p1sqbCWWbdagTiu0sMznJF2dV2nEgD7M13M2E2Nf9d3Gnqtpy07tXCbXk4yNM0lYRbAuMOr0-IK6dmzNQe-OjhIpgierfgzkrYGhtc1xm5N6Jx5gk9OL3vbUUesj_mTWW1omyBC9gN9Lrer9YmuE6ItEKrYBAb0A",
  },
  {
    id: "earl-grey-infusion",
    name: "Earl Grey Infusion",
    description: "Dark Chocolate & Bergamot",
    price: 3,
    category: "Dark Chocolate",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBx4gikQ6yFaXXkoFJfp7tIdvyyM-3hO1tXYWVzUx1QE3f9hQnOBTf1Hjo4NKbJvVqm26syIgprl57V--cCp2gck4lQkB0DoMVRtaTD1ZDmz_YY3Evz3nSxPUEkw9ee_Sa3n6KtNjCl9oPS1I5P6bA_gWESXXAeOSBj9Jzi4X64BGW8ynGw0zpIubfSiQi242aHuuIRswqqMbt_KHM7XYGfFs8dl4rB-RIn5rAwHYX6D-7WQ3eoJGKGaA",
  },
];

const categories = ["All", "Truffles", "Pralines", "Caramels", "Dark Chocolate"];

function Contents() {
  const navigate = useNavigate();
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [quantities, setQuantities] = useState({ "sea-salt-caramel": 2 });

  const visibleProducts =
    selectedCategory === "All"
      ? chocolates
      : chocolates.filter((product) => product.category === selectedCategory);

  const totalSelected = Object.values(quantities).reduce(
    (sum, quantity) => sum + quantity,
    0
  );

  const subtotal = chocolates.reduce(
    (sum, product) => sum + (quantities[product.id] || 0) * product.price,
    0
  );

  const selectedItems = chocolates
    .filter((product) => quantities[product.id])
    .map((product) => ({ ...product, quantity: quantities[product.id] }));

  const addChocolate = (productId) => {
    setQuantities((current) => {
      const nextTotal = Object.values({
        ...current,
        [productId]: (current[productId] || 0) + 1,
      }).reduce((sum, qty) => sum + qty, 0);

      if (nextTotal > maxChocolates) {
        return current;
      }

      return {
        ...current,
        [productId]: (current[productId] || 0) + 1,
      };
    });
  };

  const changeQuantity = (productId, delta) => {
    setQuantities((current) => {
      const currentQty = current[productId] || 0;
      const nextQty = currentQty + delta;

      if (nextQty <= 0) {
        const nextState = { ...current };
        delete nextState[productId];
        return nextState;
      }

      return { ...current, [productId]: nextQty };
    });
  };

  return (
    <div className="contents-page">
      <header className="contents-header">
        <button className="header-icon" type="button" aria-label="Menu">
          ☰
        </button>

        <div className="brand-name">CHOCOLATIER</div>

        <button className="header-icon" type="button" aria-label="Search">
          ⌕
        </button>
      </header>

      <main className="contents-main">
        <div className="builder-section">
          <div className="stepper" aria-label="Hamper progress">
            <Link to="/vessel" className="step">
              <div className="step-circle">✓</div>
              <span>Vessel</span>
            </Link>

            <div className="step-line" />

            <div className="step active">
              <div className="step-circle">2</div>
              <span>Contents</span>
            </div>

            <div className="step-line" />

            <Link to="/personalize" className="step">
              <div className="step-circle">3</div>
              <span>Personalize</span>
            </Link>
          </div>

          <div className="contents-heading">
            <h1>Select Your Chocolates</h1>
            <p>Choose up to 12 pieces for your classic ivory box.</p>
          </div>

          <div className="category-list">
            {categories.map((category) => (
              <button
                key={category}
                type="button"
                className={`category-btn ${selectedCategory === category ? "selected" : ""}`}
                onClick={() => setSelectedCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>

          <div className="product-grid">
            {visibleProducts.map((product) => {
              const quantity = quantities[product.id] || 0;

              return (
                <div className="product-card" key={product.id}>
                  {product.popular && <div className="popular-badge">Popular</div>}

                  <div className="product-image">
                    <img src={product.image} alt={product.name} />
                  </div>

                  <h3>{product.name}</h3>
                  <p>{product.description}</p>

                  {quantity > 0 ? (
                    <div className="quantity-control">
                      <button
                        type="button"
                        onClick={() => changeQuantity(product.id, -1)}
                        aria-label={`Remove ${product.name}`}
                      >
                        −
                      </button>
                      <span>{quantity}</span>
                      <button
                        type="button"
                        onClick={() => addChocolate(product.id)}
                        aria-label={`Add ${product.name}`}
                        disabled={totalSelected >= maxChocolates}
                      >
                        +
                      </button>
                    </div>
                  ) : (
                    <button
                      type="button"
                      className="add-btn"
                      onClick={() => addChocolate(product.id)}
                      disabled={totalSelected >= maxChocolates}
                    >
                      <span>＋</span> Add
                    </button>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        <aside className="hamper-sidebar">
          <div className="hamper-box">
            <h2>Your Hamper</h2>

            <div className="hamper-content">
              <div className="vessel-summary">
                <div className="vessel-image">
                  <img
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuCQO8Mhv5-duE3U2L8QlKPc6ozfPG1Iwdio2rG5ebISQxb4jLuWlz9poSPkokvwrmbvl1DAs_xCcvZEt7ITXwH1CIghHKI9SMy1T7BXRCKymOafMczmil1RT0vfHFZBKBA6SrupHoJMHWzrbVBBYWRKYfwK86qgLw7bBqiSH6F_I-g0ST0Rus5so6G8nzMEn749pro42ZKq54YE-wWIQAkCn6VLRl2NL0DfojdP5Gn9PJVbMRxkxswu_w"
                    alt="Classic ivory box"
                  />
                </div>

                <div className="vessel-info">
                  <h4>Classic Ivory Box</h4>
                  <p>12 Piece Capacity</p>
                </div>

                <strong>${vesselPrice}</strong>
              </div>

              <div className="contents-progress">
                <div className="progress-label">
                  <span>Contents ({totalSelected}/{maxChocolates})</span>
                </div>
                <div className="progress-track">
                  <div
                    className="progress-fill"
                    style={{ width: `${(totalSelected / maxChocolates) * 100}%` }}
                  />
                </div>
              </div>

              <div className="selected-items">
                {Array.from({ length: 4 }, (_, index) => {
                  const item = selectedItems[index];

                  if (!item) {
                    return (
                      <div className="selected-item" key={`empty-${index}`}>
                        <div className="selected-name">
                          <span className="empty-slot" />
                          <span className="empty-text">Empty Slot</span>
                        </div>
                      </div>
                    );
                  }

                  return (
                    <div className="selected-item" key={item.id}>
                      <div className="selected-name">
                        <span className="item-number">{item.quantity}</span>
                        <span>{item.name}</span>
                      </div>

                      <strong>${(item.quantity * item.price).toFixed(2)}</strong>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="hamper-footer">
              <div className="total-row">
                <span>Estimated Total</span>
                <strong>${(vesselPrice + subtotal).toFixed(2)}</strong>
              </div>

              <button
                type="button"
                className="review-btn"
                onClick={() => navigate("/review")}
              >
                Review &amp; Checkout <span>→</span>
              </button>
            </div>
          </div>
        </aside>
      </main>

      <footer className="contents-footer">
        <div className="footer-grid">
          <div>
            <div className="footer-brand">CHOCOLATIER</div>
            <p>Artisanal craftsmanship meeting high-end luxury in every bite.</p>
          </div>

          <div className="footer-links">
            <div>
              <Link to="/privacy">Privacy Policy</Link>
              <Link to="/shipping">Shipping &amp; Returns</Link>
            </div>

            <div>
              <Link to="/bulk-orders">Bulk Orders</Link>
              <Link to="/sustainability">Sustainability</Link>
            </div>
          </div>

          <div className="newsletter">
            <label>Join our Newsletter</label>
            <div className="newsletter-input">
              <input type="email" placeholder="Email Address" />
              <button type="button" aria-label="Subscribe">→</button>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default Contents;
