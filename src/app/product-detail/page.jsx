import React from "react";
import { useSearchParams } from "next/navigation";

export default function ProductDetailPage() {
  const searchParams = useSearchParams();
  const product = searchParams.get("product");
  const productObj = product ? JSON.parse(product) : null;

  if (!productObj) return <div>Product not found.</div>;

  return (
    <div className="container mx-auto py-10">
      <h1 className="text-2xl font-bold mb-4">{productObj.name}</h1>
      <img src={productObj.image} alt={productObj.name} className="w-64 h-64 object-cover mb-4" />
      <p className="mb-2">Price: {productObj.price}</p>
      <p className="mb-2">{productObj.description}</p>
      {/* Add more product details as needed */}
    </div>
  );
}
