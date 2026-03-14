import { Link } from "react-router-dom";

export default function ProductCard({ product }) {

  const variant = product.variants[0];

  return (
    <div className="border rounded-lg p-4 shadow-md">

      <img
        src={`/images/${variant.image}`}
        alt={product.name}
        className="w-full h-40 object-contain"
      />

      <h2 className="text-lg font-bold mt-3">
        {product.name}
      </h2>

      <p className="text-gray-400 line-through">
        ₹{variant.mrp}
      </p>

      <p className="text-xl font-semibold">
        ₹{variant.price}
      </p>

      {/* SIMPLE BUTTON */}
      <button
        className="mt-4 bg-green-600 text-white w-full py-2 rounded-lg"
      >
        Proceed with Selected EMI
      </button>

    </div>
  );
}