import { useDispatch } from "react-redux";
import { clearCart } from "../redux/cartSlice";

function Checkout() {
  const dispatch = useDispatch();

  return (
    <div>
      <h2>Checkout</h2>
      <button onClick={() => dispatch(clearCart())}>
        Confirm Order
      </button>
    </div>
  );
}

export default Checkout;
