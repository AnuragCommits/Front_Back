import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './App.css';

const App = () => {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get("http://localhost:3000/");
        setProducts(response.data);
      } catch (error) {
        console.error("Error fetching products:", error);
      }
    };
    fetchData();
  }, []);

  return (
    <div>
      <h2>Welcome</h2>
      {products.map((product) => (
        <div key={product.id}>
          <p>{product.title}</p>
          <img src={product.image} alt={product.title} width="100" />
        </div>
      ))}

      <pre>{JSON.stringify(products, null, 2)}</pre>
    </div>
  );
};

export default App;
