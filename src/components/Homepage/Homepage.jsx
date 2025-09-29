"use client";
import React from "react";
import { Carousel, Divider, Card, Button } from "antd";
import { motion } from "framer-motion";
import Image from "next/image";
import {
  FaFacebookF,
  FaInstagram,
  FaYoutube,
  FaCcVisa,
  FaCcMastercard,
  FaCcPaypal,
} from "react-icons/fa";

const categories = [
  { name: "Half Sleeve T-shirt", img: "/images/cat1.png" },
  { name: "Kids T-shirt", img: "/images/cat2.png" },
  { name: "Football Jersey", img: "/images/cat3.png" },
  { name: "Polo T-shirt", img: "/images/cat4.png" },
  { name: "Calligraphy T-shirt", img: "/images/cat5.png" },
  { name: "Sports T-shirt", img: "/images/cat6.png" },
  { name: "Joggers", img: "/images/cat7.png" },
  { name: "Winter Collection", img: "/images/cat8.png" },
];

const products = [
  { id: 1, name: "Half Sleeve T-shirt", price: "৳420", img: "/images/p1.png" },
  { id: 2, name: "Full Sleeve T-shirt", price: "৳590", img: "/images/p2.png" },
  { id: 3, name: "Polo T-shirt", price: "৳590", img: "/images/p3.png" },
  { id: 4, name: "Signature T-shirt", price: "৳420", img: "/images/p4.png" },
  { id: 5, name: "Joggers", price: "৳750", img: "/images/p5.png" },
  { id: 6, name: "Kids T-shirt", price: "৳350", img: "/images/p6.png" },
];

const Homepage = () => {
  return (
    <div className="font-sans bg-gray-50">
      <section className="relative">
        <Carousel autoplay dots={false}>
          <div className="relative h-[500px] w-full">
            <Image src="/images/banner1.jpg" alt="banner1" fill className="object-cover" />
            <div className="absolute inset-0 bg-black/40 flex flex-col justify-center items-center text-white">
              <h1 className="text-4xl md:text-5xl font-bold">PREMIUM Collection</h1>
              <p className="mt-4 text-lg">Choose your favorite dress with confidence</p>
              <div className="mt-6 flex gap-4">
                <Button type="primary" className="bg-[#061A6E]">Shop Now</Button>
              </div>
            </div>
          </div>
        </Carousel>
      </section>

      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-[#061A6E] mb-12">
            Shop by Categories
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {categories.map((cat, idx) => (
              <motion.div key={idx} whileHover={{ scale: 1.05 }}>
                <Card hoverable cover={<Image src={cat.img} alt={cat.name} width={300} height={300} />}>
                  <p className="text-center font-medium">{cat.name}</p>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      <section className="py-12 bg-gray-100">
        <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-6">
          <Image src="/images/promo1.jpg" alt="promo1" width={400} height={400} className="rounded-lg shadow" />
          <Image src="/images/promo2.jpg" alt="promo2" width={400} height={400} className="rounded-lg shadow" />
          <Image src="/images/promo3.jpg" alt="promo3" width={400} height={400} className="rounded-lg shadow" />
        </div>
      </section>
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-[#061A6E] mb-12">
            Featured Products
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {products.map((product) => (
              <Card
                key={product.id}
                hoverable
                cover={<Image src={product.img} alt={product.name} width={300} height={300} />}
              >
                <h3 className="font-semibold">{product.name}</h3>
                <p className="text-[#061A6E] font-bold mt-2">{product.price}</p>
                <Button type="primary" className="mt-4 w-full bg-[#061A6E]">Add to Cart</Button>
              </Card>
            ))}
          </div>
        </div>
      </section>

      
      {/* <footer className="bg-black text-white py-10 mt-10">
        <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <h3 className="font-bold text-lg mb-3">Deen Fashion</h3>
            <p className="text-sm text-gray-300">
              Premium blank & modest clothing in Bangladesh. Elegant designs,
              stylish patterns & affordable prices.
            </p>
          </div>
          <div>
            <h4 className="font-semibold mb-3">Information</h4>
            <ul className="space-y-2 text-sm">
              <li>Shipment Policy</li>
              <li>Care Instructions</li>
              <li>Terms & Conditions</li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-3">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li>Contact Us</li>
              <li>New Arrival</li>
              <li>Offers</li>
              <li>Shop</li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-3">Follow Us</h4>
            <div className="flex gap-3 text-lg">
              <FaFacebookF />
              <FaInstagram />
              <FaYoutube />
            </div>
            <div className="mt-4 flex gap-3 text-2xl text-gray-300">
              <FaCcVisa /> <FaCcMastercard /> <FaCcPaypal />
            </div>
          </div>
        </div>
        <Divider className="bg-gray-700" />
        <p className="text-center text-xs text-gray-400">
          © 2025 Shop.deenfashionbd.com | All rights reserved
        </p>
      </footer> */}
    </div>
  );
};

export default Homepage;
