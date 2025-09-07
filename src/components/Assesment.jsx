import { useState, useEffect } from 'react';
import axios from 'axios';


const Assessment = () => {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await axios.get('https://fakestoreapi.com/products');
        setProducts(response.data);
      } catch (error) {
        console.error('Error fetching products:', error);
      }
    };

    fetchProducts();
  }, []);

  return (
    <main className="container">
      <header className="header">
        <h1>Product Gallery</h1>
        <p>Browse our latest collection</p>
      </header>
      <section className="grid">
        {products.map(e => (
          <article key={e.id} className="card">
            <img src={e.image} alt={e.title} className="card-image" />
            <div className="card-content">
              <h3 className="card-title">{e.title}</h3>
              <p className="card-price">${e.price}</p>
            </div>
          </article>
        ))}
      </section>
    </main>
  );
};

export default Assessment;
