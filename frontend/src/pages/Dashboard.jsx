import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const Dashboard = () => {
  const navigate = useNavigate();

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchProducts = async () => {
      const token = localStorage.getItem("token");

      if (!token) {
        navigate("/login");
        return;
      }

      try {
        const response = await fetch(
          "http://localhost:5000/api/products",
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        const data = await response.json();

        if (response.ok) {
          setProducts(data);
        } else {
          setError(data.message || "Unable to load products.");
        }
      } catch (err) {
        setError("Server is not responding.");
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, [navigate]);

  const logoutHandler = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  if (loading) {
    return (
      <h2 className="text-center mt-10">
        Loading products...
      </h2>
    );
  }

  return (
    <div className="max-w-6xl mx-auto p-8">

      <div className="flex justify-between items-center mb-8">

        <h1 className="text-4xl font-bold">
          ☕ Coffee Dashboard
        </h1>

        <button
          onClick={logoutHandler}
          className="bg-red-500 text-white px-5 py-2 rounded"
        >
          Logout
        </button>

      </div>

      {error && (
        <p className="text-red-500 mb-6">
          {error}
        </p>
      )}

      {products.length === 0 ? (
        <h3>No Products Available</h3>
      ) : (
        <div className="grid md:grid-cols-3 gap-6">

          {products.map((product) => (

            <div
              key={product.id}
              className="border rounded-lg shadow-lg p-5"
            >
              <h2 className="text-2xl font-bold">
                {product.name}
              </h2>

              <p className="text-green-600 font-semibold mt-2">
                ₹{product.price}
              </p>

              <p className="text-gray-600 mt-3">
                {product.description}
              </p>

            </div>

          ))}

        </div>
      )}

    </div>
  );
};

export default Dashboard;