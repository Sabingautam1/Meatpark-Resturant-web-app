import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Logo from '../Images/logo.png';
import CartIcon from '../Images/basket.png'; // Assuming you have a cart icon image
import './navbar.css'; // Import your CSS file

function Navbar({ cartItems }) {
  const [isCartOpen, setIsCartOpen] = useState(false);

  const toggleCart = () => {
    setIsCartOpen(!isCartOpen);
  };

  return (
    <nav className="navbar">
      <img src={Logo} alt='logo' className="logo" />
      <ul className="nav-links">
        <li><Link to="/">Home</Link></li>
        <li><Link to="/about">About</Link></li>
        <li><Link to="/contact">Contact</Link></li>
        <li><Link to="/offers">Offers</Link></li>
        <li><Link to="/menu">Menu</Link></li>
      </ul>
      <div className="cart">
        <button type="button" className="cart-toggle" onClick={toggleCart} aria-expanded={isCartOpen} aria-label={`Cart, ${cartItems.length} items`}>
          <img src={CartIcon} alt="" className="cart-icon" />
          <span className="cart-count">{cartItems.length}</span>
        </button>
        {isCartOpen && (
          <div className="cart-content">
            {cartItems.length === 0 ? (
              <p>Your cart is empty</p>
            ) : (
              <ul>
                {cartItems.map((item, index) => (
                  <li key={index}>{item.name} - ${item.price}</li>
                ))}
              </ul>
            )}
          </div>
        )}
      </div>
    </nav>
  );
}

export default Navbar;
