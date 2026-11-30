
import { useEffect, useState } from 'react';
import { collection, onSnapshot } from 'firebase/firestore';
import { db } from '../firebase/config';

function Products() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onSnapshot(
      collection(db, 'products'),
      (snapshot) => {
        const productData = snapshot.docs.map((item) => ({
          id: item.id,
          ...item.data()
        }));

        setProducts(productData);
        setLoading(false);
      },
      (error) => {
        console.error('Could not load products:', error);
        setLoading(false);
      }
    );

    return () => unsubscribe();
  }, []);

  if (loading) {
    return <section className="products"><p>Loading products...</p></section>;
  }


return (
  <section className="products" id="products">
    <div className="products-heading">
      <p className="section-label">OUR PRODUCTS</p>
      <h2>Available at NightStore</h2>
      <p>Everyday essentials, conveniently close.</p>
    </div>

    {products.length === 0 ? (
      <p>No products are currently available.</p>
    ) : (
      <div className="product-grid">
        {products.map((product) => (
          <div className="product-card" key={product.id}>
            <div className="public-product-image">
              {product.image || '📦'}
            </div>

            <div className="public-product-info">
              <p className="product-category">{product.category}</p>

              <h3>{product.name}</h3>

              <div className="product-card-bottom">
                <strong>
                  R{Number(product.price).toFixed(2)}
                </strong>

                <span className={
                  product.available ? 'in-stock' : 'out-of-stock'
                }>
                  <span className="status-dot"></span>
                  {product.available ? 'Available' : 'Out of Stock'}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    )}
  </section>
);


}

export default Products;
