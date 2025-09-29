import React from "react";

const SingleProduct = () => {
  return (
    <div className="min-h-screen bg-white text-slate-800">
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
          <div className="lg:w-1/2">
            <h1 className="text-3xl font-bold mb-2">Brand Value Premium Half Sleeve T-Shirt</h1>
            <div className="flex items-center gap-4 mb-4">
              <span className="text-2xl font-bold text-red-600">760</span>
              <span className="text-xl text-gray-500 line-through">420</span>
              <span className="text-green-600 font-semibold">Save USD</span>
            </div>
            <div className="space-y-2 mb-6">
              <div className="flex items-center gap-2">
                <span className="font-semibold">Code:</span>
                <span>1066</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="font-semibold">Chat:</span>
                <span>Multicolor</span>
              </div>
            </div>

            <div className="divider my-6"></div>
            <div className="mb-6">
              <h3 className="font-semibold mb-3">Select Size:</h3>
              <div className="grid grid-cols-3 gap-4 max-w-xs">
                {['M', 'XL', 'XXL'].map((size) => (
                  <button
                    key={size}
                    className="border-2 border-gray-300 py-3 px-6 rounded-lg text-center hover:border-blue-500 transition-colors"
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>
            <button className="w-full bg-blue-600 text-white py-4 rounded-lg font-semibold text-lg mb-8 hover:bg-blue-700 transition-colors">
              Order Now
            </button>
            <div className="space-y-4 text-gray-600">
              <p>
                Experience unmatched comfort with our 100% premium cotton t-shirt, featuring a bold and modern design.
              </p>
              <p>
                With a solid 150 GSM fabric weight, it's soft, durable, and breathable—perfect for everyday wear. 
                Possibly made in Dien Trabiers in-house factory, assuring authenticity and quality in every stitch.
              </p>
            </div>
          </div>
        </div>
        <div className="mt-12">
          <h2 className="text-2xl font-bold mb-6">Fabric & Finish Details:</h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div>
              <ul className="space-y-3 text-gray-600">
                <li>• Crafted from Organic Ruegreen Cumbel Compact Cotton for superior softness and strength.</li>
                <li>• Made with 100% pure Cotton ensuring comfort and breathability.</li>
                <li>• Regular Tie-designed for a relatively wet material silhouette.</li>
                <li>• Treasured in Reserves Dry and enzymatic silicon wash for vibrant colecussoids tortues, and a refined finish.</li>
                <li>• Pre-domain to reduce post-wash shrinkage and maintain perfect rising</li>
                <li>• Size chart - In index (Expected Deviation &lt; 74)</li>
              </ul>
            </div>
            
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
                  {[
                    { size: 'M', chart: '38', length: '27', sleeve: '8.5' },
                    { size: 'L', chart: '40', length: '28', sleeve: '8.5' },
                    { size: 'XL', chart: '42', length: '29', sleeve: '9' },
                    { size: 'XXL', chart: '44', length: '30', sleeve: '9' }
                  ].map((row) => (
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

        <div className="mt-16">
          <h2 className="text-2xl font-bold mb-8">RELATED PRODUCTS</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="border rounded-lg p-4">
              <div className="bg-gray-100 h-48 rounded-lg mb-4 flex items-center justify-center">
                <span className="text-gray-500">Product Image</span>
              </div>
              <h3 className="font-semibold mb-2">Menu Premium Half Sleeve T-Shirt</h3>
              <div className="flex items-center gap-2">
                <span className="text-red-600 font-bold">480</span>
                <span className="text-gray-500 line-through text-sm">750</span>
                <span className="text-green-600 text-sm font-semibold">Save USD</span>
              </div>
            </div>
            <div className="border rounded-lg p-4">
              <div className="bg-gray-100 h-48 rounded-lg mb-4 flex items-center justify-center">
                <span className="text-gray-500">Product Image</span>
              </div>
              <h3 className="font-semibold mb-2">Premium Half Sleeve T-Shirt</h3>
              <div className="flex items-center gap-2">
                <span className="text-red-600 font-bold">480</span>
                <span className="text-gray-500 line-through text-sm">750</span>
                <span className="text-green-600 text-sm font-semibold">Save USD</span>
              </div>
            </div>
            <div className="border rounded-lg p-4">
              <div className="bg-gray-100 h-48 rounded-lg mb-4 flex items-center justify-center">
                <span className="text-gray-500">Product Image</span>
              </div>
              <h3 className="font-semibold mb-2">Strength Premium Half Sleeve T-Shirt</h3>
              <div className="flex items-center gap-2">
                <span className="text-red-600 font-bold">480</span>
                <span className="text-gray-500 line-through text-sm">750</span>
                <span className="text-green-600 text-sm font-semibold">Save USD</span>
              </div>
            </div>
            <div className="border rounded-lg p-4">
              <div className="bg-gray-100 h-48 rounded-lg mb-4 flex items-center justify-center">
                <span className="text-gray-500">Product Image</span>
              </div>
              <h3 className="font-semibold mb-2">Brand Value Premium Half Sleeve T-Shirt</h3>
              <div className="flex items-center gap-2">
                <span className="text-red-600 font-bold">480</span>
                <span className="text-gray-500 line-through text-sm">750</span>
                <span className="text-green-600 text-sm font-semibold">Save USD</span>
              </div>
            </div>
          </div>
        </div>
        <div className="mt-16 bg-gray-50 rounded-lg p-8">
          <h2 className="text-2xl font-bold mb-4">DEER FASHION</h2>
          <p className="text-gray-600 leading-relaxed">
            Duen Trabiers BD is your go-to destination for premium Islamic and modest clothing in Bangladesh. 
            We bring you elegant shapes, stylish parjabis, comfortable kurias, hijabs, and more — all designed 
            to reflect your values with fashion. Experience reliable service, affordable prices, and fast delivery 
            across the country.
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-8 pt-8 border-t">
            <div>
              <h4 className="font-semibold mb-3">Payment System:</h4>
              <div className="flex gap-2">
                {['USDA', 'Crawl', 'Grads', 'VISA'].map((payment) => (
                  <span key={payment} className="bg-blue-100 text-blue-800 px-3 py-1 rounded text-sm">
                    {payment}
                  </span>
                ))}
              </div>
            </div>
            
            <div>
              <h4 className="font-semibold mb-3">Shipping Partner:</h4>
              <div className="flex gap-2">
                {['point:3', 'REDX', 'Viewer.net'].map((shipping) => (
                  <span key={shipping} className="bg-green-100 text-green-800 px-3 py-1 rounded text-sm">
                    {shipping}
                  </span>
                ))}
              </div>
            </div>
            
            <div>
              <h4 className="font-semibold mb-3">Our Social Links:</h4>
              <div className="flex gap-3">
                {[1, 2, 3, 4].map((item) => (
                  <div key={item} className="w-8 h-8 bg-gray-300 rounded-full flex items-center justify-center">
                    <span className="text-xs">Icon</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SingleProduct;