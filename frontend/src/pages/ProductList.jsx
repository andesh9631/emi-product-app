import { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

export default function ProductList() {

  const [products, setProducts] = useState([]);

  useEffect(() => {

    axios
      .get("http://localhost:5000/api/products")
      .then((res) => {
        console.log(res.data);   // debug

        if (Array.isArray(res.data)) {
          setProducts(res.data);
        } else if (res.data.products) {
          setProducts(res.data.products);
        } else {
          setProducts([]);
        }
      })
      .catch((err) => console.log(err));

  }, []);

  return (

<div className="p-10">

<h1 className="text-3xl font-bold mb-6">
Products
</h1>

<div className="grid grid-cols-3 gap-6">

{products && products.map((product) => (

<div
key={product._id}
className="border p-6 rounded-lg shadow"
>

<img
src={`/images/${product?.variants?.[0]?.image}`}
className="w-40 mx-auto mb-4"
/>

<h2 className="text-xl font-bold">
{product.name}
</h2>

<p className="text-gray-500">
{product.brand}
</p>

<Link
to={`/products/${product.slug}`}
className="bg-blue-500 text-white px-4 py-2 mt-3 inline-block rounded"
>
View Product
</Link>

</div>

))}

</div>

</div>

  );
}