import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function AddProduct() {
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const submitHandler = (e) => {
    e.preventDefault();

    if (!name || !price) {
      setError("❗ Semua field wajib diisi");
      return;
    }

    const newProduct = {
      id: Date.now(),
      name,
      price,
    };

    const data = JSON.parse(localStorage.getItem("products")) || [];
    localStorage.setItem("products", JSON.stringify([...data, newProduct]));

    navigate("/");
  };

  return (
    <div className="container">
      <h3>➕ Tambah Produk</h3>

      <form className="form" onSubmit={submitHandler}>
        {error && <p className="error">{error}</p>}

        <input
          type="text"
          placeholder="📛 Nama produk"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          type="number"
          placeholder="💵 Harga"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
        />

        <button type="submit">💾 Simpan</button>
      </form>
    </div>
  );
}
