import React, { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { CartContext } from '../context/CartContext';
import { AuthContext } from '../context/AuthContext';

const Checkout = () => {
  const { user } = useContext(AuthContext);
  const { cart, getTotal } = useContext(CartContext);
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [shipping, setShipping] = useState({ address: '', city: '', zip: '' });
  const [payment, setPayment] = useState({ cardNumber: '', expiry: '', cvv: '' });

  if (!user) return <p>Please log in to checkout.</p>;

  const handleNext = () => setStep(step + 1);
  const handleSubmit = () => {
    // Simulate order placement
    alert('Order placed successfully!');
    navigate('/confirmation');
  };

  return (
    <div>
      {step === 1 && (
        <div>
          <h2>Shipping Info</h2>
          <input placeholder="Address" value={shipping.address} onChange={(e) => setShipping({ ...shipping, address: e.target.value })} />
          <input placeholder="City" value={shipping.city} onChange={(e) => setShipping({ ...shipping, city: e.target.value })} />
          <input placeholder="Zip" value={shipping.zip} onChange={(e) => setShipping({ ...shipping, zip: e.target.value })} />
          <button onClick={handleNext}>Next</button>
        </div>
      )}
      {step === 2 && (
        <div>
          <h2>Payment Info</h2>
          <input placeholder="Card Number" value={payment.cardNumber} onChange={(e) => setPayment({ ...payment, cardNumber: e.target.value })} />
          <input placeholder="Expiry" value={payment.expiry} onChange={(e) => setPayment({ ...payment, expiry: e.target.value })} />
          <input placeholder="CVV" value={payment.cvv} onChange={(e) => setPayment({ ...payment, cvv: e.target.value })} />
          <button onClick={handleNext}>Next</button>
        </div>
      )}
      {step === 3 && (
        <div>
          <h2>Review Order</h2>
          <p>Total: ${getTotal()}</p>
          <button onClick={handleSubmit}>Place Order</button>
        </div>
      )}
    </div>
  );
};

export default Checkout;