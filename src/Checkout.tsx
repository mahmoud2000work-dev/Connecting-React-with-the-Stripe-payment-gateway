import axios from "axios";

export default function Checkout() {

  const handleCheckout = async () => {

    const response = await axios.post(
      "http://localhost:5000/create-checkout-session",
      {
        items: [
          {
            name: "React Course",
            price: 20,
            quantity: 1,
          },
        ],
      }
    );

    window.location.href = response.data.url;
  };

  return (
    <button onClick={handleCheckout}>
      Pay Now
    </button>
  );
}
