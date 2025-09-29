import { useRouter } from "next/router";

const products = [
  {
    id: 1,
    name: "Men Premium Half Sleever T-Shirt Combo",
    price: 1000,
    originalPrice: 1100,
    discount: "5% off",
    image: "/assets/images/categories/categorie1.jpg",
    slug: "men-premium-half-sleever-combo",
    description: "High-quality cotton T-shirt combo for men."
  },
  {
    id: 2,
    name: "Premium Half Sleever T-Shirt",
    price: 800,
    originalPrice: 900,
    discount: "11% off",
    image: "/assets/images/categories/categorie2.jpg",
    slug: "premium-half-sleever-tshirt",
    description: "Soft premium T-shirt for everyday comfort."
  },
  // ... add other products same as your Shop.js
];

const ProductDetail = () => {
  const router = useRouter();
  const { slug } = router.query;

  const product = products.find((p) => p.slug === slug);

  if (!product) {
    return <p className="text-center mt-10">Product not found</p>;
  }

  return (
    <div className="min-h-screen p-6">
      <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* IMAGE */}
        <div className="bg-gray-100 p-4 rounded-lg">
          <img src={product.image} alt={product.name} className="w-full rounded" />
        </div>

        {/* DETAILS */}
        <div>
          <h1 className="text-2xl font-bold mb-2">{product.name}</h1>
          <div className="flex items-center gap-2 mb-4">
            <span className="text-xl font-bold">₹{product.price}</span>
            <span className="text-gray-500 line-through">₹{product.originalPrice}</span>
            <span className="text-green-600">{product.discount}</span>
          </div>
          <p className="mb-6 text-gray-700">{product.description}</p>

          <button className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition">
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
