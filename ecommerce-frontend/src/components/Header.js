import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { CartContext } from '../context/CartContext';

const Header = () => {
  const { user, logout } = useContext(AuthContext);
  const { cart } = useContext(CartContext);

  return (
    <header style={{ display: 'flex', justifyContent: 'space-between', padding: '10px', background: '#f0f0f0' }}>
      <Link to="/">Home</Link>
      <Link to="/cart">Cart ({cart.length})</Link>
      {user ? (
        <div>
          Welcome, {user.email} <button onClick={logout}>Logout</button>
        </div>
      ) : (
        <Link to="/auth">Login/Signup</Link>
      )}
    </header>
  );
};

export default Header;