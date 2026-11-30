
import { signOut } from 'firebase/auth';
import { auth } from '../firebase/config';
import AddProduct from './AddProduct';
import ProductList from './ProductList';

function AdminDashboard({ user }) {
  async function handleLogout() {
    try {
      await signOut(auth);
    } catch (error) {
      console.error('Logout failed:', error);
    }
  }

  return (
    <div className="admin-dashboard">
      <header className="admin-header">
        <h1>Night<span>Store</span></h1>

        <button onClick={handleLogout}>
          Log Out
        </button>
      </header>

      <main className="dashboard-content">
        <p className="dashboard-label">ADMINISTRATION</p>

        <h2>Welcome back!</h2>

        <p>
          Logged in as: {user.email}
        </p>

        <div className="dashboard-card">
          <h3>Product Management</h3>
          <p>
            Manage your NightStore products and stock availability.
          </p>
          <AddProduct />
          <ProductList />
        </div>
      </main>
    </div>
  );
}

export default AdminDashboard;
