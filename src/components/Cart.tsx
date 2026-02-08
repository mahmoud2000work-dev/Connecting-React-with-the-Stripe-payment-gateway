import axios from "axios";
import { useCart } from "../context/CartContext";

export default function Cart() {
  const { cart } = useCart();
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const handleCheckout = async () => {
    if (cart.length === 0) return;
    const response = await axios.post(
      "http://localhost:5000/create-checkout-session",
      { items: cart }
    );

    window.location.href = response.data.url;
  };

  return (
    <div className="w-full md:w-1/3 bg-white p-6 rounded-lg shadow-md">
      <h2 className="text-2xl font-semibold mb-4">Cart</h2>
      <div className="space-y-2 mb-4">
        {cart.map(item => (
          <div key={item.id} className="flex justify-between">
            <span>{item.name} x {item.quantity}</span>
            <span>${item.price * item.quantity}</span>
          </div>
        ))}
      </div>
      <div className="flex justify-between font-bold mb-4">
        <span>Total:</span>
        <span>${total}</span>
      </div>
      <button
        onClick={handleCheckout}
        className="w-full bg-green-600 text-white py-2 rounded hover:bg-green-700 transition disabled:opacity-50"
        disabled={cart.length === 0}
      >
        Checkout
      </button>
    </div>
  );
}
