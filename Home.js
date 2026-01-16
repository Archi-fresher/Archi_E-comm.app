import axios from "axios";
import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import { useNavigate } from "react-router-dom";

function Home({ cart, setCart }) {
  const [products, setProducts] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    axios
      .get("https://dummyjson.com/products")
      .then((res) => setProducts(res.data.products));
  }, []);

  return (
    <>
      <Navbar cartCount={cart.length} setCart={setCart} />

      <div className="container">
        <h2>Home</h2>

        <button onClick={() => navigate("/checkout")}>
          Go to Checkout
        </button>

        {products.map((p) => (
          <div className="product" key={p.id}>
            <h4>{p.title}</h4>
            <p>₹{p.price}</p>
            <button onClick={() => setCart([...cart, p])}>
              Add to Cart
            </button>
          </div>
        ))}
      </div>
    </>
  );
}

export default Home;
