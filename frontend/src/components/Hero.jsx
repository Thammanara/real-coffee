import { Link } from "react-router-dom";

function Hero() {
  return (
    <section className="flex flex-col items-center justify-center text-center px-6 py-32">

      <h2 className="text-5xl md:text-7xl font-bold leading-tight">
        Fresh Coffee <br />
        For Real Coffee Lovers
      </h2>

      <p className="text-gray-400 text-lg md:text-xl mt-6 max-w-2xl">
        Premium coffee beans and custom coffee powder made with authentic flavor and delivered fresh to your doorstep.
      </p>

      <Link to="/products">
        <button className="mt-10 bg-yellow-600 hover:bg-yellow-500 px-8 py-4 rounded-2xl text-lg font-semibold transition duration-300">
          Order Now
        </button>
      </Link>

    </section>
  );
}

export default Hero;