import { useState, useMemo } from "react";

const products = [
  { id: 1, name: "Wireless Headphones", category: "Electronics", price: 59.99 },
  { id: 2, name: "Smartphone", category: "Electronics", price: 699.0 },
  { id: 3, name: "Bluetooth Speaker", category: "Electronics", price: 39.99 },
  { id: 4, name: "Cotton T-Shirt", category: "Clothing", price: 19.99 },
  { id: 5, name: "Denim Jeans", category: "Clothing", price: 49.99 },
  { id: 6, name: "Running Shoes", category: "Footwear", price: 89.99 },
  { id: 7, name: "Leather Boots", category: "Footwear", price: 129.99 },
  { id: 8, name: "Coffee Maker", category: "Home", price: 79.99 },
  { id: 9, name: "Blender", category: "Home", price: 34.99 },
  { id: 10, name: "Novel Book", category: "Books", price: 14.99 },
  { id: 11, name: "Cookbook", category: "Books", price: 24.99 },
  { id: 12, name: "Backpack", category: "Accessories", price: 44.99 },
];

const categories = ["All", ...new Set(products.map((p) => p.category))];

function ProductCatalog() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  const filtered = useMemo(() => {
    return products.filter((p) => {
      const matchesName = p.name
        .toLowerCase()
        .includes(search.trim().toLowerCase());
      const matchesCategory = category === "All" || p.category === category;
      return matchesName && matchesCategory;
    });
  }, [search, category]);

  return (
    <div style={{ padding: "24px" }}>
      <h1>Product Catalog</h1>

      <div
        style={{
          display: "flex",
          gap: "12px",
          justifyContent: "center",
          marginBottom: "16px",
          flexWrap: "wrap",
        }}
      >
        <input
          type="text"
          placeholder="Search by name..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{
            padding: "8px 12px",
            fontSize: "16px",
            borderRadius: "6px",
            border: "1px solid var(--border)",
            minWidth: "240px",
          }}
        />

        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          style={{
            padding: "8px 12px",
            fontSize: "16px",
            borderRadius: "6px",
            border: "1px solid var(--border)",
          }}
        >
          {categories.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>
      </div>

      <p style={{ marginBottom: "20px" }}>
        Showing <strong>{filtered.length}</strong> product
        {filtered.length === 1 ? "" : "s"}
      </p>

      {filtered.length === 0 ? (
        <h2>No Products Found</h2>
      ) : (
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))",
            gap: "16px",
          }}
        >
          {filtered.map((p) => (
            <div
              key={p.id}
              style={{
                border: "1px solid var(--border)",
                borderRadius: "10px",
                padding: "16px",
                textAlign: "left",
                background: "var(--bg)",
                boxShadow: "var(--shadow)",
              }}
            >
              <h2 style={{ marginTop: 0 }}>{p.name}</h2>
              <p style={{ margin: "4px 0", color: "var(--accent)" }}>
                {p.category}
              </p>
              <p style={{ fontWeight: "bold", color: "var(--text-h)" }}>
                ₹{p.price.toFixed(2)}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default ProductCatalog;
