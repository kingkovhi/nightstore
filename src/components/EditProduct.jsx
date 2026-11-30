
import { useState } from 'react';
import { doc, updateDoc } from 'firebase/firestore';
import { db } from '../firebase/config';

function EditProduct({ product, onClose }) {
  const [name, setName] = useState(product.name);
  const [category, setCategory] = useState(product.category);
  const [price, setPrice] = useState(String(product.price));
  const [image, setImage] = useState(product.image || '');

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  async function handleSubmit(event) {
    event.preventDefault();

    setLoading(true);
    setError('');

    try {
      await updateDoc(doc(db, 'products', product.id), {
        name: name.trim(),
        category,
        price: Number(price),
        image: image.trim()
      });

      onClose();
    } catch (error) {
      console.error(error);
      setError('Failed to update product.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="edit-product">
      <h3>Edit Product: {product.name}</h3>

      <form onSubmit={handleSubmit}>
        <label>Product Name</label>
        <input
          value={name}
          onChange={(event) => setName(event.target.value)}
          required
        />

        <label>Category</label>
        <select
          value={category}
          onChange={(event) => setCategory(event.target.value)}
        >
          <option value="Drinks">Drinks</option>
          <option value="Snacks">Snacks</option>
          <option value="Food">Food</option>
          <option value="Other">Other</option>
        </select>

        <label>Price</label>
        <input
          type="number"
          min="0.01"
          step="0.01"
          value={price}
          onChange={(event) => setPrice(event.target.value)}
          required
        />

        <label>Image / Emoji</label>
        <input
          value={image}
          onChange={(event) => setImage(event.target.value)}
        />

        {error && <p className="login-error">{error}</p>}

        <button type="submit" disabled={loading}>
          {loading ? 'Saving...' : 'Save Changes'}
        </button>

        <button type="button" onClick={onClose}>
          Cancel
        </button>
      </form>
    </div>
  );
}

export default EditProduct;