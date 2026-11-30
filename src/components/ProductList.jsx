

import { useEffect, useState } from 'react';
import EditProduct from './EditProduct';
import {
  collection,
  onSnapshot,
  updateDoc,
  deleteDoc,
  doc
} from 'firebase/firestore';

import { db } from '../firebase/config';

function ProductList() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingProduct, setEditingProduct] = useState(null);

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
        console.error('Error loading products:', error);
        setLoading(false);
      }
    );

    return () => unsubscribe();
  }, []);

  async function toggleAvailability(product) {
    try {
      await updateDoc(doc(db, 'products', product.id), {
        available: !product.available
      });
    } catch (error) {
      console.error('Could not update stock:', error);
      alert('Failed to update product availability.');
    }
  }

  async function handleDelete(product) {
    const confirmed = window.confirm(
      `Are you sure you want to delete ${product.name}?`
    );

    if (!confirmed) return;

    try {
      await deleteDoc(doc(db, 'products', product.id));
    } catch (error) {
      console.error('Could not delete product:', error);
      alert('Failed to delete product.');
    }
  }

  if (loading) {
    return <p>Loading products...</p>;
  }

 
return (
  <div className="product-list">
    <h3>Your Products ({products.length})</h3>

    {products.length === 0 ? (
      <p>No products have been added yet.</p>
    ) : (
      <div className="admin-products">
        {products.map((product) => (
          <div className="admin-product" key={product.id}>
            <span className="product-image">
              {product.image || '📦'}
            </span>

            <div className="admin-product-info">
              <h4>{product.name}</h4>
              <p>{product.category}</p>
              <strong>
                R{Number(product.price).toFixed(2)}
              </strong>
            </div>

            <span className={
              product.available ? 'in-stock' : 'out-of-stock'
            }>
              {product.available ? 'In Stock' : 'Out of Stock'}
            </span>

            <div className="product-actions">
              <button
                onClick={() => toggleAvailability(product)}
                className="stock-button"
              >
                {product.available ? 'Mark Out of Stock' : 'Mark In Stock'}
              </button>

              <button
                onClick={() => handleDelete(product)}
                className="delete-button"
              >
                Delete
              </button>

              <button
                type="button"
                className="edit-button"
                onClick={() => {
                    console.log('Edit clicked:', product);
                    setEditingProduct(product);
                }}
            >
             Edit
            </button>
            </div>
          </div>
        ))}
      </div>
    )}

    {console.log('Currently editing:', editingProduct)}

    {editingProduct && (
        
      <EditProduct
        product={editingProduct}
        onClose={() => setEditingProduct(null)}
      />
    )}
  </div>
);


}

export default ProductList;
