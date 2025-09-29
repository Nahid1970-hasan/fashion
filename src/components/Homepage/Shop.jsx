import React from "react";
import Link from "next/link";

const Shop = () => {
  const products = [
    {
      id: 1,
      name: "Men Premium Half Sleever T-Shirt Combo",
      price: 1000,
      originalPrice: 1100,
      discount: "5% off",
      image: "/assets/images/products/product1.jpg",
      slug: "men-premium-half-sleever-combo"
    },
    {
      id: 2,
      name: "Premium Half Sleever T-Shirt",
      price: 800,
      originalPrice: 900,
      discount: "11% off",
      image: "/assets/images/products/product2.jpg",
      slug: "premium-half-sleever-tshirt"
    },
    {
      id: 3,
      name: "Stronger Premium Half Sleever T-Shirt",
      price: 400,
      originalPrice: 500,
      discount: "20% off",
      image: "/assets/images/products/product3.jpg",
      slug: "stronger-premium-half-sleever"
    },
    {
      id: 4,
      name: "Brand Value Premium Half Sleever T-Shirt",
      price: 800,
      originalPrice: 900,
      discount: "11% off",
      image: "/assets/images/products/product4.jpg",
      slug: "brand-value-premium-half-sleever"
    },
    {
      id: 5,
      name: "Premium Half Sleever T-Shirt",
      price: 800,
      originalPrice: 900,
      discount: "11% off",
      image: "/assets/images/products/product5.jpg",
      slug: "premium-half-sleever-tshirt-2"
    },
    {
      id: 6,
      name: "Men Premium Half Sleever T-Shirt",
      price: 400,
      originalPrice: 500,
      discount: "20% off",
      image: "/assets/images/products/product6.jpg",
      slug: "men-premium-half-sleever"
    },
    {
      id: 7,
      name: "Ring Mens Premium Sports T-Shirt",
      price: 800,
      originalPrice: 900,
      discount: "11% off",
      image: "/assets/images/products/product7.jpg",
      slug: "ring-mens-premium-sports"
    },
    {
      id: 8,
      name: "Men Premium Half Sleever T-Shirt",
      price: 800,
      originalPrice: 900,
      discount: "11% off",
      image: "/assets/images/products/product8.jpg",
      slug: "men-premium-half-sleever-2"
    },
    {
      id: 9,
      name: "Signature Premium Half Sleever T-Shirt",
      price: 400,
      originalPrice: 500,
      discount: "20% off",
      image: "/assets/images/products/product9.jpg",
      slug: "signature-premium-half-sleever"
    }
  ];

  return (
    <div className="min-h-screen bg-white text-slate-800">
      <div className="bg-gray-100 py-2 px-4 text-center">
        <p className="text-sm font-medium">DECLUDIVE T-SHIRTS OUR SALT | Limited time only</p>
      </div>
      <div className="border-b py-4 px-6">
        <div className="flex items-center text-sm text-gray-600">
          <span className="font-semibold">DEER FASHION</span>
          <span className="mx-2">/</span>
          <span>Home / moms-fashion / half-sleever-t-shirt</span>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row p-6 gap-6"> 
        <div className="lg:w-1/4 space-y-6">
          <div>
            <h3 className="font-bold mb-3">Filters</h3>
            <div className="mb-6">
              <h4 className="font-semibold mb-2">productS</h4>
              <ul className="space-y-1 text-sm">
                <li className="flex items-center">
                  <input type="checkbox" className="checkbox checkbox-xs mr-2" />
                  <span>Design T-Shirt</span>
                </li>
                <li className="flex items-center">
                  <input type="checkbox" className="checkbox checkbox-xs mr-2" />
                  <span>Polo</span>
                </li>
                <li className="flex items-center">
                  <input type="checkbox" className="checkbox checkbox-xs mr-2" />
                  <span>Print</span>
                </li>
              </ul>
            </div>

            {/* SIZE */}
            <div className="mb-6">
              <h4 className="font-semibold mb-2">SIZE</h4>
              <div className="grid grid-cols-3 gap-2 text-sm">
                <button className="border py-1 px-2 rounded">M</button>
                <button className="border py-1 px-2 rounded">XL</button>
                <button className="border py-1 px-2 rounded">XXL</button>
              </div>
            </div>

            <div className="mb-6">
              <h4 className="font-semibold mb-2">PRICE RANGE</h4>
              <div className="text-sm">
                <div className="flex justify-between mb-2">
                  <span>Min: 400</span>
                  <span>Max: 1500</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-1">
                  <div className="bg-blue-600 h-1 rounded-full w-1/2"></div>
                </div>
              </div>
            </div>

            <div className="divider"></div>

            <div className="mb-6">
              <h4 className="font-semibold mb-2">COLOR</h4>
              <div className="space-y-1 text-sm">
                <div className="flex items-center">
                  <input type="checkbox" className="checkbox checkbox-xs mr-2" />
                  <span>Sky Blue</span>
                </div>
                <div className="flex items-center">
                  <input type="checkbox" className="checkbox checkbox-xs mr-2" />
                  <span>One</span>
                </div>
                <div className="flex items-center">
                  <input type="checkbox" className="checkbox checkbox-xs mr-2" />
                  <span>MattColor</span>
                </div>
              </div>
            </div>
            <div className="mb-6">
              <h4 className="font-semibold mb-2">BRANDS</h4>
              <div className="flex items-center text-sm">
                <input type="checkbox" className="checkbox checkbox-xs mr-2" />
                <span>Dem Fashion</span>
              </div>
            </div>
          </div>
        </div>
        <div className="lg:w-3/4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {products.map((product) => (
              <div key={product.id} className="card bg-base-100 shadow-sm border hover:shadow-md transition-shadow">
                <figure className="px-4 pt-4">
                  <Link href={`/product-detail?product=${encodeURIComponent(JSON.stringify(product))}`}>
                    <div className="w-full h-48 bg-gray-200 rounded-lg flex items-center justify-center cursor-pointer hover:bg-gray-300 transition-colors">
                      <span className="text-gray-500">product Image</span>
                    </div>
                  </Link>
                </figure>
                <div className="card-body p-4">
                  <Link href={`/product-detail?product=${encodeURIComponent(JSON.stringify(product))}`}>
                    <h3 className="card-title text-sm font-semibold hover:text-blue-600 cursor-pointer">
                      {product.name}
                    </h3>
                  </Link>
                  <div className="flex items-center gap-2">
                    <span className="text-lg font-bold">₹{product.price}</span>
                    <span className="text-sm text-gray-500 line-through">₹{product.originalPrice}</span>
                    <span className="text-sm text-green-600">{product.discount}</span>
                  </div>
                  <div className="rating rating-sm">
                    <input type="radio" name={`rating-${product.id}`} className="mask mask-star" />
                    <input type="radio" name={`rating-${product.id}`} className="mask mask-star" checked />
                    <input type="radio" name={`rating-${product.id}`} className="mask mask-star" />
                    <input type="radio" name={`rating-${product.id}`} className="mask mask-star" />
                    <input type="radio" name={`rating-${product.id}`} className="mask mask-star" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Shop;