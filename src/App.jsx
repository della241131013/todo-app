import { Routes, Route, Link } from "react-router-dom";
import { useTheme } from "./contexts";
import ProductList from "./pages/ProductList";
import AddProduct from "./pages/AddProduct";
import ProductDetail from "./pages/ProductDetail";
import "./App.css";


export default function App() {
  const { theme, toggleTheme } = useTheme();

  return (
    <div className={`app ${theme}`}>
      <nav className="navbar">
        <h2>🛍️ Toko Della</h2>
        <div className="nav-right">
          <Link to="/">📋 Daftar</Link>
          <Link to="/add">➕ Tambah</Link>
          <button onClick={toggleTheme}>🎀 Tema</button>
        </div>
      </nav>

      <Routes>
        <Route path="/" element={<ProductList />} />
        <Route path="/add" element={<AddProduct />} />
        <Route path="/detail/:id" element={<ProductDetail />} />
      </Routes>
    </div>
  );
}
