import { products } from "../data/products";
import { useCart } from "../context/CartContext";

export default function ProductList() {
  const { addToCart, cart } = useCart();

  const getQuantity = (id: number) => {
    const item = cart.find(i => i.id === id);
    return item ? item.quantity : 0;
  };

  return (
    <div className="flex-1 bg-white p-6 rounded-lg shadow-md">
      <h2 className="text-2xl font-semibold mb-4">Products</h2>
      <div className="space-y-4">
        {products.map(p => (
          <div
            key={p.id}
            className="flex justify-between items-center p-4 border rounded hover:shadow-lg transition relative"
          >
            <div>
              <h4 className="font-medium">{p.name}</h4>
              <p className="text-gray-600">${p.price}</p>
            </div>

            <div className="flex items-center gap-2">
              {getQuantity(p.id) > 0 && (
                <span className="bg-red-500 text-white text-xs px-2 py-1 rounded-full">
                  {getQuantity(p.id)}
                </span>
              )}
              <button
                onClick={() => addToCart(p)}
                className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition"
              >
                Add to Cart
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
