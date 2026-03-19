import { useState } from "react";

// Data 
const PRODUCTS = [
  { id: 1, name: "Wireless Headphones", price: 49,  emoji: "🎧" },
  { id: 2, name: "Mechanical Keyboard", price: 79,  emoji: "⌨️" },
  { id: 3, name: "USB-C Hub",           price: 35,  emoji: "🔌" },
  { id: 4, name: "Webcam HD",           price: 89,  emoji: "📷" },
  { id: 5, name: "Mouse Pad XL",        price: 19,  emoji: "🖱️" },
  { id: 6, name: "Desk Lamp LED",       price: 29,  emoji: "💡" },
];

//App (lifted state lives here) 
export default function App() {
  const [page, setPage]     = useState("home");      // current page
  const [cart, setCart]     = useState([]);           // lifted cart state
  const [order, setOrder]   = useState(null);         // confirmed order

  function addToCart(product) {
    const exists = cart.find((item) => item.id === product.id);
    if (exists) {
      setCart(cart.map((item) =>
        item.id === product.id ? { ...item, qty: item.qty + 1 } : item
      ));
    } else {
      setCart([...cart, { ...product, qty: 1 }]);
    }
  }

  function removeFromCart(id) {
    setCart(cart.filter((item) => item.id !== id));
  }

  function placeOrder(formData) {
    setOrder(formData);
    setCart([]);
    setPage("confirmation");
  }

  const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);

  return (
    <div style={{ fontFamily: "Arial, sans-serif", maxWidth: "600px", margin: "0 auto", padding: "1rem" }}>
      {/* ── Navbar ── */}
      <nav style={{ display: "flex", gap: "1rem", marginBottom: "2rem", borderBottom: "1px solid #ddd", paddingBottom: "0.75rem", alignItems: "center" }}>
        <strong style={{ flex: 1 }}>🛒 ShopReact</strong>
        <button onClick={() => setPage("home")}>Home</button>
        <button onClick={() => setPage("products")}>Products</button>
        <button onClick={() => setPage("cart")}>
          Cart {totalItems > 0 && <span style={{ background: "red", color: "#fff", borderRadius: "999px", padding: "0 6px", fontSize: "0.75rem" }}>{totalItems}</span>}
        </button>
      </nav>

      {/* ── Pages ── */}
      {page === "home"         && <HomePage setPage={setPage} />}
      {page === "products"     && <ProductsPage addToCart={addToCart} setPage={setPage} />}
      {page === "cart"         && <CartPage cart={cart} removeFromCart={removeFromCart} setPage={setPage} />}
      {page === "checkout"     && <CheckoutPage cart={cart} placeOrder={placeOrder} setPage={setPage} />}
      {page === "confirmation" && <ConfirmationPage order={order} setPage={setPage} />}
    </div>
  );
}

// Page: Home
function HomePage({ setPage }) {
  return (
    <div style={{ textAlign: "center", padding: "3rem 1rem" }}>
      <h1>Welcome to ShopReact</h1>
      <p style={{ color: "#666" }}>Affordable tech for everyone.</p>
      <button onClick={() => setPage("products")} style={{ marginTop: "1rem", padding: "0.6rem 1.5rem", fontSize: "1rem" }}>
        Browse Products →
      </button>
    </div>
  );
}

//  Page: Products 
function ProductsPage({ addToCart, setPage }) {
  return (
    <div>
      <h2>Products</h2>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
        {PRODUCTS.map((p) => (
          <div key={p.id} style={{ border: "1px solid #ddd", borderRadius: "8px", padding: "1rem", textAlign: "center" }}>
            <div style={{ fontSize: "2.5rem" }}>{p.emoji}</div>
            <div style={{ fontWeight: "bold", margin: "0.5rem 0" }}>{p.name}</div>
            <div style={{ color: "#555", marginBottom: "0.75rem" }}>${p.price}</div>
            <button onClick={() => addToCart(p)}>Add to Cart</button>
          </div>
        ))}
      </div>
      <button onClick={() => setPage("cart")} style={{ marginTop: "1.5rem" }}>View Cart →</button>
    </div>
  );
}

// Page: Cart
function CartPage({ cart, removeFromCart, setPage }) {
  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  return (
    <div>
      <h2>Your Cart</h2>
      {cart.length === 0 ? (
        <p>Your cart is empty. <button onClick={() => setPage("products")}>Shop now</button></p>
      ) : (
        <>
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr style={{ background: "#f0f0f0" }}>
                <th style={th}>Item</th>
                <th style={th}>Qty</th>
                <th style={th}>Price</th>
                <th style={th}></th>
              </tr>
            </thead>
            <tbody>
              {cart.map((item) => (
                <tr key={item.id} style={{ borderBottom: "1px solid #eee" }}>
                  <td style={td}>{item.emoji} {item.name}</td>
                  <td style={td}>{item.qty}</td>
                  <td style={td}>${item.price * item.qty}</td>
                  <td style={td}>
                    <button onClick={() => removeFromCart(item.id)} style={{ color: "red" }}>Remove</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <p style={{ textAlign: "right", fontWeight: "bold", marginTop: "1rem" }}>Total: ${total}</p>
          <button onClick={() => setPage("checkout")} style={{ float: "right", padding: "0.5rem 1.2rem" }}>
            Checkout →
          </button>
        </>
      )}
    </div>
  );
}

//Page: Checkout
function CheckoutPage({ cart, placeOrder, setPage }) {
  const [form, setForm] = useState({ name: "", email: "", address: "" });
  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function handleSubmit() {
    if (!form.name || !form.email || !form.address) return alert("Please fill all fields.");
    placeOrder(form);
  }

  return (
    <div>
      <h2>Checkout</h2>
      <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem", marginBottom: "1.5rem" }}>
        <input name="name"    value={form.name}    onChange={handleChange} placeholder="Full Name"       style={{ padding: "0.4rem" }} />
        <input name="email"   value={form.email}   onChange={handleChange} placeholder="Email"           style={{ padding: "0.4rem" }} />
        <input name="address" value={form.address} onChange={handleChange} placeholder="Shipping Address" style={{ padding: "0.4rem" }} />
      </div>
      <p><strong>Order total: ${total}</strong></p>
      <div style={{ display: "flex", gap: "0.5rem" }}>
        <button onClick={() => setPage("cart")}>← Back</button>
        <button onClick={handleSubmit} style={{ background: "green", color: "#fff", padding: "0.5rem 1rem" }}>
          Place Order
        </button>
      </div>
    </div>
  );
}

//Page: Confirmation
function ConfirmationPage({ order, setPage }) {
  return (
    <div style={{ textAlign: "center", padding: "3rem 1rem" }}>
      <div style={{ fontSize: "3rem" }}>✅</div>
      <h2>Order Placed!</h2>
      <p>Thanks, <strong>{order.name}</strong>! A confirmation will be sent to <strong>{order.email}</strong>.</p>
      <p style={{ color: "#666" }}>Shipping to: {order.address}</p>
      <button onClick={() => setPage("home")} style={{ marginTop: "1rem" }}>Back to Home</button>
    </div>
  );
}

// Shared styles 
const th = { padding: "0.5rem 0.75rem", textAlign: "left" };
const td = { padding: "0.5rem 0.75rem" };