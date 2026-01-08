import { useEffect, useState } from "react";

export default function ProductList() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("products")) || [];
    setProducts(data);
  }, []);

  const handleDelete = (id) => {
    if (!window.confirm("Yakin mau hapus produk ini?")) return;

    const updated = products.filter(p => p.id !== id);
    setProducts(updated);
    localStorage.setItem("products", JSON.stringify(updated));
  };

  return (
    <div className="container">
      {products.length === 0 ? (
        <p>Belum ada produk</p>
      ) : (
        <div className="grid">
          {products.map(product => (
            <div className="card" key={product.id}>
              <h3>{product.name}</h3>
              <p>Rp {product.price}</p>

              <button
                onClick={() => handleDelete(product.id)}
                style={{
                  marginTop: "10px",
                  background: "#ff4d4f",
                  color: "white",
                  border: "none",
                  padding: "8px 12px",
                  borderRadius: "10px",
                  cursor: "pointer",
                }}
              >
                Hapus
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
