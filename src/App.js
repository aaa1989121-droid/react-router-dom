import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import ProductList from './pages/ProductList';
import ProductDetails from './pages/ProductDetails';
import AddProduct from './pages/AddProduct';
import CategoryList from './pages/CategoryList';
import Cart from './pages/Cart';

import axios from 'axios';
import './App.css';
import { CartProvider } from './context/CartContext';

const App = () => {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await axios.get('https://fakestoreapi.com/products');
        setProducts(response.data);
      } catch (error) {
        console.error('Error fetching products', error);
      }
    };
    fetchProducts();
  }, []);

  const addProduct = async (newProduct) => {
    try {
      const response = await axios.post('https://fakestoreapi.com/products', newProduct);
      setProducts(prevProducts => [...prevProducts, response.data]);
    } catch (error) {
      console.error('Error adding product', error);
    }
  };

  return (
    <CartProvider> 
      <Router>
        <Navbar />
        <div className="content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/products" element={<ProductList products={products} />} />
            <Route path="/product/:id" element={<ProductDetails />} />
            <Route path="/categories" element={<CategoryList />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/addproduct" element={<AddProduct addProduct={addProduct} />} />
          </Routes>
        </div>
      </Router>
    </CartProvider>
  );
};

export default App;
