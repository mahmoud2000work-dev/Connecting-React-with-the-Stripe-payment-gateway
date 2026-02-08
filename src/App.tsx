import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import ProductList from "./components/ProductList";
import Cart from "./components/Cart";
import { CartProvider } from "./context/CartContext";
import Success from "./pages/Success";
import Cancel from "./pages/Cancel";

function App() {
  return (
    <CartProvider>
      <Router>
        <Routes>
          <Route
            path="/"
            element={
              <div className="min-h-screen bg-gray-50 p-10">
                <h1 className="text-4xl font-bold text-center mb-10 text-blue-600">
                  React Stripe Store
                </h1>
                <div className="flex flex-col md:flex-row gap-10">
                  <ProductList />
                  <Cart />
                </div>
              </div>
            }
          />
          <Route path="/success" element={<Success />} />
          <Route path="/cancel" element={<Cancel />} />
        </Routes>
      </Router>
    </CartProvider>
  );
}

export default App;
