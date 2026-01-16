import { NavLink, useNavigate } from "react-router-dom";

function Navbar({ cartCount, setCart }) {
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("token");
    setCart([]);             
    navigate("/", { replace: true });
  };

  return (
    <nav>
      <NavLink to="/home">Home</NavLink>
      <NavLink to="/checkout">Checkout</NavLink>

      <span>Cart: {cartCount}</span>

      <button onClick={logout}>Logout</button>
    </nav>
  );
}

export default Navbar;
