import Navbar from "../components/Navbar";
import { useNavigate } from "react-router-dom";

function Checkout({ cart, setCart }) {
  const navigate = useNavigate();
  const total = cart.reduce((sum, item) => sum + item.price, 0);

  return (
    <>
      <Navbar cartCount={cart.length} setCart={setCart} />

      <div className="container">
        <h2>Checkout</h2>

        {cart.map((item, i) => (
          <p key={i}>
            {item.title} - ₹{item.price}
          </p>
        ))}

        <p className="total">Total: ₹{total}</p>

        <button onClick={() => navigate("/home")}>
          Back to Home
        </button>
      </div>
    </>
  );
}

export default Checkout;
