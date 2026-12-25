import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Navbar from './components/Navbar.jsx';
import Home from './pages/Home.jsx';
import About from './pages/About.jsx';
import Contact from './pages/Contact.jsx';
import Offers from './pages/Offers.jsx';
import Menu from './pages/Menu.jsx';

function App() {
  const [cartItems, setCartItems] = useState([]);

  const addToCart = (name, price) => {
    setCartItems((items) => [...items, { name, price }]);
  };

  return (
    <Router>
      <Navbar cartItems={cartItems} />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/offers" element={<Offers />} />
        <Route path="/menu" element={<Menu cartItems={cartItems} addToCart={addToCart} />} />
      </Routes>
    </Router>
  );
}

export default App;
