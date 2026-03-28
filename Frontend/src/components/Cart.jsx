import { useContext } from 'react';
import { CartContext } from '../Context/Cartprovide';

const Cart = () => {
  const { cart } = useContext(CartContext);

  const total = cart.reduce((sum, item) => sum + item.price, 0);

  return (
    <div style={{ padding: "20px" }}>
      <h1>Mera Cart 🛒</h1>

      {cart.length === 0 ? (
        <p>Cart khali hai 😢</p>
      ) : (
        <>
          {cart.map((item, index) => (
            <div key={index} style={{
              display: "flex",
              justifyContent: "space-between",
              border: "1px solid #ddd",
              borderRadius: "10px",
              padding: "15px",
              marginBottom: "10px"
            }}>
              <span>{item.emoji} {item.name}</span>
              <span>₹{item.price}</span>
            </div>
          ))}

          <hr />
          <h2>Total: ₹{total}</h2>
          <button style={{
            background: "green",
            color: "white",
            border: "none",
            padding: "10px 20px",
            borderRadius: "8px",
            cursor: "pointer",
            fontSize: "16px"
          }}>
            Order Karo ✅
          </button>
        </>
      )}
    </div>
  );
}

export default Cart;