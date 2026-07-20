
import { Link } from 'react-router-dom'
function Navbar() {
  return (
    <nav className="flex justify-between items-center px-6 md:px-12 py-6 border-b border-gray-800">

      <h1 className="text-3xl font-bold text-yellow-500">
        Real Coffee ☕
      </h1>

      <div className="hidden md:flex space-x-8 text-lg">

         <Link to="/" className="hover:text-yellow-400 transition">
            Home
        </Link>

        <Link to="/products" className="hover:text-yellow-400 transition">
             Products
        </Link>

        <Link to="/cart" className="hover:text-yellow-400 transition">
            Cart
        </Link>

        <Link to="/login" className="hover:text-yellow-400 transition">
            Login
        </Link>

        </div>

    </nav>
  )
}

export default Navbar