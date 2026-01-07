import React, { useState, useEffect } from 'react';
// import { getCartItems, removeFromCart } from './api';

const Cart = () => {
  const [cartItems, setCartItems] = useState([]);

  const fetchCartItems = async () => {
    const items = await getCartItems();
    setCartItems(items);
  };

  const handleCheckout = () => {
    alert("سفارش شما ثبت شد!");
  };

  useEffect(() => {
    fetchCartItems();
  }, []);

  return (
    <div>
      <h2>سبد خرید</h2>
      <ul>
        {cartItems.map((item) => (
          <li key={item.id}>
            {item.productName} - رنگ: {item.color} - قیمت: {item.price} تومان
            <button onClick={() => removeFromCart(item.id)}>حذف</button>
          </li>
        ))}
      </ul>
      <button onClick={handleCheckout}>ثبت سفارش نهایی</button>
    </div>
  );
};

export default Cart;