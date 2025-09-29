import { useRouter } from 'next/router';
import React from 'react';

const ProductDetail = () => {
  const router = useRouter();
  const { slug } = router.query;

  // Sample product data - in real app, fetch based on slug
  const product = {
    id: 1,
    name: "Brand Value Premium Half Sleeve T-Shirt",
    price: 760,
    originalPrice: 420,
    discount: "Save USD",
    code: "1066",
    color: "Multicolor",
    description: "Experience unmatched comfort with our 100% premium cotton t-shirt, featuring a bold and modern design.",
    detailedDescription: "With a solid 150 GSM fabric weight, it's soft, durable, and breathable—perfect for everyday wear. Possibly made in Dien Trabiers in-house factory, assuring authenticity and quality in every stitch.",
    sizes: ['M', 'XL', 'XXL'],
    fabricDetails: [
      "Crafted from Organic Ruegreen Cumbel Compact Cotton for superior softness and strength.",
      "Made with 100% pure Cotton ensuring comfort and breathability.",
      "Regular Tie-designed for a relatively wet material silhouette.",
      "Treasured in Reserves Dry and enzymatic silicon wash for vibrant colecussoids tortues, and a refined finish.",
      "Pre-domain to reduce post-wash shrinkage and maintain perfect rising",
      "Size chart - In index (Expected Deviation < 74)"
    ],
    sizeChart: [
      { size: 'M', chart: '38', length: '27', sleeve: '8.5' },
      { size: 'L', chart: '40', length: '28', sleeve: '8.5' },
      { size: 'XL', chart: '42', length: '29', sleeve: '9' },
      { size: 'XXL', chart: '44', length: '30', sleeve: '9' }
    ]
  };

  if (!slug) {
    return <div>Loading...</div>;
  }

  return (
    <div className="min-h-screen bg-white text-slate-800">
      {/* Header */}
      <div className="border-b py-4 px-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center text-sm text-gray-600">
            <span className="text-xl font-bold">DEER FASHION</span>
            <span className="mx-4">|</span>
            <span className="flex items-center">
              Shop ▼
            </span>
          </div>
          <div className="relative">
            <input
              type="text"
              placeholder="Search Your Products..."
              className="pl-4 pr-10 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 w-64"
            />
            <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
              🔍
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-6 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Product Images Section */}
          <div className="lg:w-1/2">
            <div className="bg-gray-100 rounded-lg h-96 flex items-center justify-center mb-4">
              <span className="text-gray-500 text-lg">Product Image</span>
            </div>
            <div className="grid grid-cols-4 gap-2">
              {[1, 2, 3, 4].map((item) => (
                <div key={item} className="bg-gray-100 rounded h-20 flex items-center justify-center">
                  <span className="text-gray-400 text-sm">Thumb {item}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Product Details Section */}
          <div className="lg:w-1/2">
            <h1 className="text-3xl font-bold mb-2">{product.name}</h1>
            
            {/* Price Section */}
            <div className="flex items-center gap-4 mb-4">
              <span className="text-2xl font-bold text-red-600">₹{product.price}</span>
              <span className="text-xl text-gray-500 line-through">₹{product.originalPrice}</span>
              <span className="text-green-600 font-semibold">{product.discount}</span>
            </div>

            {/* Product Code and Color */}
            <div className="space-y-2 mb-6">
              <div className="flex items-center gap-2">
                <span className="font-semibold">Code:</span>
                <span>{product.code}</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="font-semibold">Chat:</span>
                <span>{product.color}</span>
              </div>
            </div>

            <div className="divider my-6"></div>

            {/* Size Selection */}
            <div className="mb-6">
              <h3 className="font-semibold mb-3">Select Size:</h3>
              <div className="grid grid-cols-3 gap-4 max-w-xs">
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    className="border-2 border-gray-300 py-3 px-6 rounded-lg text-center hover:border-blue-500 transition-colors"
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Order Now Button */}
            <button className="w-full bg-blue-600 text-white py-4 rounded-lg font-semibold text-lg mb-8 hover:bg-blue-700 transition-colors">
              Order Now
            </button>

            {/* Product Description */}
            <div className="space-y-4 text-gray-600">
              <p>{product.description}</p>
              <p>{product.detailedDescription}</p>
            </div>
          </div>
        </div>

        {/* Fabric & Finish Details */}
        <div className="mt-12">
          <h2 className="text-2xl font-bold mb-6">Fabric & Finish Details:</h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div>
              <ul className="space-y-3 text-gray-600">
                {product.fabricDetails.map((detail, index) => (
                  <li key={index}>• {detail}</li>
                ))}
              </ul>
            </div>
            
            {/* Size Chart Table */}
            <div className="bg-gray-50 rounded-lg p-6">
              <h3 className="font-semibold mb-4 text-center">Size Chart</h3>
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b">
                    <th className="text-left py-2">Size</th>
                    <th className="text-center py-2">Chart (Round)</th>
                    <th className="text-center py-2">Length</th>
                    <th className="text-center py-2">Sleeve</th>
                  </tr>
                </thead>
                <tbody>
                  {product.sizeChart.map((row) => (
                    <tr key={row.size} className="border-b">
                      <td className="py-2 font-medium">{row.size}</td>
                      <td className="text-center py-2">{row.chart}</td>
                      <td className="text-center py-2">{row.length}</td>
                      <td className="text-center py-2">{row.sleeve}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* RELATED PRODUCTS - You can add this section similarly */}
      </div>
    </div>
  );
};

export default ProductDetail;