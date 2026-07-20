function ProductCard({ title, description, color }) {
  return (
    <div className="bg-gray-900 p-6 rounded-3xl shadow-lg hover:scale-105 transition">

      <div className={`h-52 ${color} rounded-2xl mb-6`}></div>

      <h3 className="text-2xl font-bold">
        {title}
      </h3>

      <p className="text-gray-400 mt-3">
        {description}
      </p>

      <button className="mt-5 bg-yellow-600 hover:bg-yellow-500 px-5 py-3 rounded-xl">
        Buy Now
      </button>

    </div>
  )
}

export default ProductCard