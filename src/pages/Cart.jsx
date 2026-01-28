import { useSelector, useDispatch } from "react-redux";
import { removeFromCart } from "../redux/cartSlice";

function Cart() {
  const { cartItems, total } = useSelector(state => state.cart);
  const dispatch = useDispatch();

  return (
    <div>
      <h2>Your Cart</h2>

      {cartItems.map(item => (
        <div key={item.id}>
          <p>{item.title}</p>
          <button onClick={() => dispatch(removeFromCart(item))}>
            Remove
          </button>
        </div>
      ))}

      <h3>Total: ${total.toFixed(2)}</h3>
    </div>
  );
}

export default Cart;
