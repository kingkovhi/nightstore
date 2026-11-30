
import { useState } from 'react';
import { addDoc, collection } from 'firebase/firestore';
import { db } from '../firebase/config';

function AddProduct() {
  const [name, setName] = useState('');
  const [category, setCategory] = useState('Drinks');
  const [price, setPrice] = useState('');
  const [image, setImage] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  async function handleSubmit(event) {
    event.preventDefault();
    setLoading(true);
    setMessage('');

    try {
      await addDoc(collection(db, 'products'), {
        name: name.trim(),
        category,
        price: Number(price),
        image: image.trim(),
        available: true
      });

      setName('');
      setCategory('Drinks');
      setPrice('');
      setImage('');
      setMessage('Product added successfully!');
    } catch (error) {
      console.error(error);
      setMessage('Could not add product. Please try again.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="add-product">
      <h3>Add a Product</h3>

      <form onSubmit={handleSubmit}>
        <label>Product Name</label>
        <input
          value={name}
          onChange={(event) => setName(event.target.value)}
          placeholder="e.g. Coca-Cola"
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

        <label>Price (R)</label>
        <input
          type="number"
          min="0.01"
          step="0.01"
          value={price}
          onChange={(event) => setPrice(event.target.value)}
          placeholder="e.g. 15"
          required
        />

        <label>Product Image / Emoji</label>
        <input
          value={image}
          onChange={(event) => setImage(event.target.value)}
          placeholder="e.g. 🥤"
        />

        <button type="submit" disabled={loading}>
          {loading ? 'Adding...' : 'Add Product'}
        </button>

        {message && <p>{message}</p>}
      </form>
    </div>
  );
}

export default AddProduct;