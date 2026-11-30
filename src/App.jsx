
import { useEffect, useState } from 'react';
import './App.css';

import { onAuthStateChanged } from 'firebase/auth';
import { auth } from './firebase/config';

import AdminLogin from './components/AdminLogin';
import AdminDashboard from './components/AdminDashboard';

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Products from './components/Products';

function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  const isAdminPage = window.location.pathname === '/admin';

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  if (isAdminPage) {
    if (loading) return <p>Loading...</p>;

    return user
      ? <AdminDashboard user={user} />
      : <AdminLogin />;
  }

  return (
    <div className="app">
      <Navbar />
      <Hero />
      <Products />
    </div>
  );
}

export default App;
