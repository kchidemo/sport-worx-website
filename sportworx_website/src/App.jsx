import React from "react";

const SITE = {
  title: "Sport Worx Private Limited",
  tagline: "Quality sportswear, equipment & corporate wear",
  email: "hello@sportworxint.com",
  phone: "0719538973",
  address: "34 George Road, Msasa, Harare",
  cta: "Shop Now",
};

const NAVY = "#0b2340"; // brand navy

const categories = [
  { id: "apparel", name: "Sportswear" },
  { id: "equipment", name: "Equipment" },
  { id: "corporate", name: "Corporate Wear" },
];

const sampleProducts = Array.from({ length: 6 }).map((_, i) => ({
  id: i + 1,
  title: `Product ${i + 1}`,
  desc: `High-quality item suitable for teams and individuals.`,
  img: `/assets/products/product${i + 1}.jpg`, // replace with image URL or import
}));

export default function App() {
  const [filter, setFilter] = React.useState("all");

  function handleContact(e) {
    e.preventDefault();
    const form = e.target;
    const name = form.name.value.trim();
    const msg = form.message.value.trim();
    const subject = encodeURIComponent(`Sport Worx inquiry from ${name || "Visitor"}`);
    const body = encodeURIComponent(`${msg}\n\nPhone: ${form.phone?.value || SITE.phone}`);
    window.location.href = `mailto:${SITE.email}?subject=${subject}&body=${body}`;
  }

  const productsToShow = sampleProducts.filter((p) => (filter === "all" ? true : p.title.toLowerCase().includes(filter)));

  return (
    <div>
      <header className="header" style={{ background: NAVY }}>
        <div className="container inner">
          <div className="brand">
            <div>
              <img src="/assets/logo.png" alt="Sport Worx logo" onError={(e) => { e.target.style.display = "none"; }} />
            </div>
            <div>
              <h1 style={{ margin: 0 }}>{SITE.title}</h1>
              <p style={{ margin: 0, fontSize: 13, opacity: 0.9 }}>{SITE.tagline}</p>
            </div>
          </div>

          <nav>
            <a href="#products">Products</a>
            <a href="#gallery">Gallery</a>
            <a href="#about">About</a>
            <a href="#contact" className="btn btn-outline" style={{ marginLeft: 12, borderColor: NAVY, color: "#fff", background: "#fff" }}>{SITE.cta}</a>
          </nav>
        </div>
      </header>

      <main className="container" style={{ paddingTop: 24, paddingBottom: 24 }}>
        {/* HERO */}
        <section className="grid grid-2" style={{ alignItems: "center", gap: 24 }}>
          <div>
            <h2 style={{ color: NAVY, fontSize: 34, margin: 0 }}>Equip your team. Outfit your brand.</h2>
            <p style={{ marginTop: 12, color: "#374151" }}>
              Sport Worx supplies performance sportswear, durable equipment and tailored corporate uniforms for teams, schools and businesses across Harare and beyond.
            </p>

            <div style={{ marginTop: 16 }}>
              <a href="#products" className="btn btn-primary" style={{ marginRight: 8 }}>Browse Products</a>
              <a href="#contact" className="btn btn-outline" style={{ borderColor: NAVY, color: NAVY }}>Get a Quote</a>
            </div>

            <div style={{ marginTop: 16, display: "grid", gridTemplateColumns: "repeat(3, 1fr)" }}>
              <div>
                <div style={{ fontSize: 20, fontWeight: 700, color: NAVY }}>100+</div>
                <div style={{ fontSize: 13 }}>SKUs</div>
              </div>
              <div>
                <div style={{ fontSize: 20, fontWeight: 700, color: NAVY }}>Teams</div>
                <div style={{ fontSize: 13 }}>School & Corporate</div>
              </div>
              <div>
                <div style={{ fontSize: 20, fontWeight: 700, color: NAVY }}>Local</div>
                <div style={{ fontSize: 13 }}>Harare-based</div>
              </div>
            </div>
          </div>

          <div className="card" style={{ padding: 16 }}>
            <div className="media">Hero image / store photo (replace with your image)</div>
            <div className="body">
              <h3 style={{ margin: 0 }}>Visit our store</h3>
              <p style={{ marginTop: 8, color: "#374151" }}>{SITE.address} • {SITE.phone}</p>
            </div>
          </div>
        </section>

        {/* PRODUCTS */}
        <section id="products" style={{ marginTop: 32 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <h3 style={{ color: NAVY }}>Products</h3>
            <div>
              <button onClick={() => setFilter("all")} className="btn" style={{ marginRight: 8, border: "1px solid " + NAVY, borderRadius: 8, padding: "6px 10px" }}>All</button>
              {categories.map((c) => (
                <button key={c.id} onClick={() => setFilter(c.id)} className="btn" style={{ marginRight: 8, border: "1px solid " + NAVY, borderRadius: 8, padding: "6px 10px" }}>{c.name}</button>
              ))}
            </div>
          </div>

          <p style={{ color: "#6b7280" }}>Browse a selection of our best-selling items. Click to view or request bulk pricing for teams.</p>

          <div className="grid grid-3" style={{ marginTop: 16 }}>
            {productsToShow.map((p) => (
              <div key={p.id} className="card">
                <div className="media">Product image</div>
                <div className="body">
                  <h4 style={{ margin: 0 }}>{p.title}</h4>
                  <p style={{ marginTop: 8, color: "#6b7280" }}>{p.desc}</p>
                  <div style={{ marginTop: 12, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <div style={{ color: NAVY, fontWeight: 700 }}>From: USD 10</div>
                    <a href="#contact" style={{ textDecoration: "underline", color: "#111827" }}>Request quote</a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* GALLERY */}
        <section id="gallery" style={{ marginTop: 32 }}>
          <h3 style={{ color: NAVY }}>Gallery</h3>
          <p style={{ color: "#6b7280" }}>Team kits, product close-ups and corporate wear examples. Replace these placeholders with your photos.</p>

          <div className="grid" style={{ gridTemplateColumns: "repeat(3, 1fr)", gap: 12, marginTop: 12 }}>
            {Array.from({ length: 9 }).map((_, i) => (
              <div key={i} style={{ height: 120, background: "#f3f4f6", borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center", color: "#9ca3af" }}>
                Image {i + 1}
              </div>
            ))}
          </div>
        </section>

        {/* ABOUT */}
        <section id="about" style={{ marginTop: 32, background: "#f9fafb", padding: 16, borderRadius: 8 }}>
          <h3 style={{ color: NAVY }}>About Sport Worx</h3>
          <p style={{ color: "#374151", marginTop: 8 }}>
            We provide quality sportswear and equipment to schools, clubs and businesses. Our corporate wear service includes logo embroidery and custom team kits tailored to your colours and branding.
          </p>

          <div style={{ marginTop: 12, display: "grid", gridTemplateColumns: "repeat(1,1fr)", gap: 12 }}>
            <div className="card" style={{ padding: 12 }}>
              <h4 style={{ margin: 0 }}>Custom kits</h4>
              <p style={{ marginTop: 8, color: "#6b7280" }}>Design, print and production for teams.</p>
            </div>
            <div className="card" style={{ padding: 12 }}>
              <h4 style={{ margin: 0 }}>Corporate uniforms</h4>
              <p style={{ marginTop: 8, color: "#6b7280" }}>Professional garments for companies and staff.</p>
            </div>
            <div className="card" style={{ padding: 12 }}>
              <h4 style={{ margin: 0 }}>Equipment supply</h4>
              <p style={{ marginTop: 8, color: "#6b7280" }}>Balls, nets, protective gear and more.</p>
            </div>
          </div>
        </section>

        {/* CONTACT */}
        <section id="contact" style={{ marginTop: 32 }}>
          <h3 style={{ color: NAVY }}>Contact & Store</h3>
          <div style={{ marginTop: 12, display: "grid", gridTemplateColumns: "1fr", gap: 12 }}>
            <div style={{ display: "grid", gridTemplateColumns: "1fr", gap: 12 }}>
              <form onSubmit={handleContact} style={{ background: "#fff", padding: 16, borderRadius: 8 }}>
                <label style={{ display: "block" }}>
                  <span style={{ fontSize: 13, fontWeight: 600 }}>Your name</span>
                  <input name="name" style={{ marginTop: 8, width: "100%", padding: 8, borderRadius: 6, border: "1px solid #e5e7eb" }} placeholder="Jane Doe" />
                </label>
                <label style={{ display: "block", marginTop: 8 }}>
                  <span style={{ fontSize: 13, fontWeight: 600 }}>Phone</span>
                  <input name="phone" style={{ marginTop: 8, width: "100%", padding: 8, borderRadius: 6, border: "1px solid #e5e7eb" }} placeholder="071..." />
                </label>
                <label style={{ display: "block", marginTop: 8 }}>
                  <span style={{ fontSize: 13, fontWeight: 600 }}>Message</span>
                  <textarea name="message" rows={5} style={{ marginTop: 8, width: "100%", padding: 8, borderRadius: 6, border: "1px solid #e5e7eb" }} placeholder="Tell us what you need (sizes, quantities, deadlines)"></textarea>
                </label>
                <div style={{ marginTop: 12 }}>
                  <button type="submit" style={{ background: NAVY, color: "#fff", padding: "8px 12px", borderRadius: 8 }}>Send</button>
                  <a href={`mailto:${SITE.email}`} style={{ marginLeft: 12, color: "#374151" }}>Or email: {SITE.email}</a>
                </div>
              </form>

              <div style={{ background: "#fff", padding: 16, borderRadius: 8 }}>
                <h4 style={{ margin: 0 }}>Store & Contacts</h4>
                <p style={{ marginTop: 8 }}>{SITE.address}</p>
                <p style={{ marginTop: 4 }}>Phone: {SITE.phone}</p>
                <p style={{ marginTop: 8 }}>Opening hours: Mon–Sat 9:00–17:00</p>
                <div style={{ marginTop: 12 }}>
                  <h5 style={{ margin: 0 }}>How to order</h5>
                  <ol style={{ marginTop: 8 }}>
                    <li>Send a brief (sizes, qty, colours)</li>
                    <li>Approve quote and sample</li>
                    <li>Production & delivery</li>
                  </ol>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div>
          <div>© {new Date().getFullYear()} {SITE.title}. All rights reserved.</div>
          <div style={{ marginTop: 6 }}>Contact: {SITE.email} • {SITE.phone}</div>
        </div>
      </footer>
    </div>
  );
}
