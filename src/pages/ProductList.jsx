import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

export default function ProductList() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("products")) || [];
    setProducts(data);
  }, []);

  return (
    <div className="container">
      <h3>📦 Daftar Produk</h3>

      {products.length === 0 && <p>😢 Belum ada produk</p>}

      <div className="grid">
        {products.map((p) => (
          <div className="card" key={p.id}>
            <h4>{p.name}</h4>
            <p>💰 Rp {p.price}</p>
            <Link to={`/detail/${p.id}`}>🔍 Detail</Link>
          </div>
        ))}
      </div>
    </div>
  );
}
