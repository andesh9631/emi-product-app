// import { useParams } from "react-router-dom";
// import { useEffect, useState } from "react";
// import axios from "axios";

// import ProductGallery from "../components/ProductGallery";
// import EMIPlans from "../components/EMIPlans";

// export default function ProductPage() {

//   const { slug } = useParams();

//   const [product,setProduct] = useState(null);
//   const [emiPlans,setEmiPlans] = useState([]);
//   const [selectedVariant,setSelectedVariant] = useState(null);

//   useEffect(()=>{

//     axios
//       .get(`http://localhost:5000/api/products/${slug}`)
//       .then(res=>{

//         setProduct(res.data.product);
//         setEmiPlans(res.data.emiPlans);

//         if(res.data.product?.variants?.length){
//           setSelectedVariant(res.data.product.variants[0]);
//         }

//       })

//   },[slug]);

//   if(!product || !selectedVariant) return <div className="p-10">Loading...</div>;

//   return (

// <div className="max-w-7xl mx-auto grid grid-cols-2 gap-10 p-10">

// {/* LEFT SIDE */}
// <div>

// <ProductGallery image={selectedVariant.image} />

// {/* FINISHES */}

// <p className="mt-6 text-gray-500">
// Available in {product.variants.length} finishes
// </p>

// <div className="flex gap-3 mt-2">

// {product.variants.map((variant,index)=>{

// const colorMap={
// Orange:"#f59e0b",
// Blue:"#2563eb",
// Black:"#000",
// Gold:"#eab308",
// Silver:"#9ca3af",
// White:"#e5e7eb",
// Green:"#16a34a"
// }

// return(

// <button
// key={index}
// onClick={()=>setSelectedVariant(variant)}
// className={`w-6 h-6 rounded-full border-2 ${
// selectedVariant.color===variant.color
// ? "border-black scale-110"
// : "border-gray-300"
// }`}
// style={{background:colorMap[variant.color]||"#ddd"}}
// />

// )

// })}

// </div>

// </div>

// {/* RIGHT SIDE */}

// <div>

// <h1 className="text-3xl font-bold">
// {product.name}
// </h1>

// <p className="text-gray-500 mt-1">
// Storage: {selectedVariant.storage}
// </p>

// <p className="text-gray-400 line-through mt-4">
// ₹{selectedVariant.mrp}
// </p>

// <p className="text-3xl font-bold">
// ₹{selectedVariant.price}
// </p>

// <p className="text-gray-500 mt-2">
// EMI plans backed by mutual funds
// </p>

// <EMIPlans plans={emiPlans} />

// </div>

// </div>

//   );
// }

import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";

import ProductGallery from "../components/ProductGallery";
import EMIPlans from "../components/EMIPlans";

export default function ProductPage() {
  const { slug } = useParams();

  const [product, setProduct] = useState(null);
  const [emiPlans, setEmiPlans] = useState([]);
  const [selectedVariant, setSelectedVariant] = useState(null);

  useEffect(() => {
    axios.get(`http://localhost:5000/api/products/${slug}`).then((res) => {
      setProduct(res.data.product);
      setEmiPlans(res.data.emiPlans);

      if (res.data.product?.variants?.length) {
        setSelectedVariant(res.data.product.variants[0]);
      }
    });
  }, [slug]);

  if (!product || !selectedVariant)
    return <div className="p-10">Loading...</div>;

  return (
    <div className="max-w-7xl mx-auto grid grid-cols-2 gap-10 p-10">
      {/* LEFT SIDE */}
      <div>
        <ProductGallery image={selectedVariant.image} />

        {/* FINISHES */}

        <p className="mt-6 text-gray-500">
          Available in {product.variants.length} finishes
        </p>

        <div className="flex gap-3 mt-2">
          {product.variants.map((variant, index) => {
            const colorMap = {
              Orange: "#f59e0b",
              Blue: "#2563eb",
              Black: "#000",
              Gold: "#eab308",
              Silver: "#9ca3af",
              White: "#e5e7eb",
              Green: "#16a34a",
            };

            return (
              <button
                key={index}
                onClick={() => setSelectedVariant(variant)}
                className={`w-6 h-6 rounded-full border-2 ${
                  selectedVariant.color === variant.color
                    ? "border-black scale-110"
                    : "border-gray-300"
                }`}
                style={{ background: colorMap[variant.color] || "#ddd" }}
              />
            );
          })}
        </div>
      </div>

      {/* RIGHT SIDE */}

      <div>
        <h1 className="text-3xl font-bold">{product.name}</h1>

        <p className="text-gray-500 mt-1">Storage: {selectedVariant.storage}</p>

        <p className="text-gray-400 line-through mt-4">
          ₹{selectedVariant.mrp}
        </p>

        <p className="text-3xl font-bold">₹{selectedVariant.price}</p>

        <p className="text-gray-500 mt-2">EMI plans backed by mutual funds</p>

        <EMIPlans plans={emiPlans} />
      </div>
    </div>
  );
}