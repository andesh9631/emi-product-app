import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";

import ProductGallery from "../components/ProductGallery";
import EMIPlans from "../components/EMIPlans";

export default function ProductDetail() {
  const { slug } = useParams();

  const [product, setProduct] = useState(null);
  const [emiPlans, setEmiPlans] = useState([]);
  const [selectedVariant, setSelectedVariant] = useState(0);

  useEffect(() => {
    axios
      .get(`http://localhost:5000/api/products/${slug}`)
      .then((res) => {
        setProduct(res.data.product);
        setEmiPlans(res.data.emiPlans);
      })
      .catch((err) => console.log(err));
  }, [slug]);

  if (!product) return <div>Loading...</div>;

  const currentVariant = product.variants[selectedVariant];

  return (
    <div className="max-w-6xl mx-auto p-6 grid grid-cols-2 gap-10">
      {/* LEFT SIDE */}
      <ProductGallery
        variants={product.variants}
        selectedVariant={selectedVariant}
        setSelectedVariant={setSelectedVariant}
      />

      {/* RIGHT SIDE */}
      <div className="flex flex-col">
        <h1 className="text-3xl font-semibold">{product.name}</h1>

        <p className="text-gray-500 mt-1">Storage: {currentVariant.storage}</p>

        <p className="text-gray-400 line-through mt-4">
          ₹{currentVariant.mrp.toLocaleString()}
        </p>

        <p className="text-3xl font-bold">
          ₹{currentVariant.price.toLocaleString()}
        </p>

        <p className="text-gray-600 mt-3">EMI plans backed by mutual funds</p>

        {/* EMI LIST */}
        <EMIPlans price={currentVariant.price} plans={emiPlans} />

        {/* BUTTON BELOW EMI */}
        <div className="mt-6">
          <button className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700">
            Proceed with Selected Plan
          </button>
        </div>
      </div>
    </div>
  );
}
