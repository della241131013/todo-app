import { useParams, Link } from "react-router-dom";

export default function ProductDetail() {
  const { id } = useParams();
  const products = JSON.parse(localStorage.getItem("products")) || [];
  const product = products.find((p) => p.id == id);

  if (!product) {
    return <p>❌ Produk tidak ditemukan</p>;
  }

  return (
    <div className="container">
      <h3>🔍 Detail Produk</h3>
      <p>📛 Nama: {product.name}</p>
      <p>💰 Harga: Rp {product.price}</p>
      <Link to="/">⬅️ Kembali</Link>
    </div>
  );
}
