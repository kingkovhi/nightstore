
import StoreStatus from './StoreStatus';

function Navbar() {
  return (
    <nav className="navbar">
      <div className="logo">
        Night<span>Store</span>
      </div>

      <div className="nav-links">
        <a href="#home">Home</a>
        <a href="#products">Products</a>
        <a href="#about">About</a>
      </div>

      <div className="nav-actions">
        <StoreStatus />

        <a href="/admin" className="admin-login-button">
          Admin Login
        </a>
      </div>
    </nav>
  );
}

export default Navbar;

