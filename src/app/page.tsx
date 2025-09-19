"use client";

import React from "react";
import Link from "next/link";

const HomePage: React.FC = () => {
  return (
    <main className="min-h-screen bg-blue-100 text-green-800 flex flex-col">
      
      {/* Navbar */}
      <header className="w-full flex justify-between items-center px-8 py-4 shadow-md bg-white">
        <div className="text-xl font-bold">My Store</div>
        <nav className="flex space-x-6">
          <Link href="/" className="hover:text-blue-600">Home</Link>
          <Link href="/about" className="hover:text-blue-600">About</Link>
          
        </nav>
      </header>

      {/* Hero Section */}
      <section className="flex flex-col items-center text-center mt-10 px-6">
        <h1 className="text-4xl font-bold mb-3">Welcome to my store</h1>
        
        <div className="flex flex-col md:flex-row items-center justify-between mt-8 w-full max-w-5xl">
          
          {/* Left Text */}
          <div className="md:w-1/2 text-left mb-6 md:mb-0">
            <p className="text-lg text-yellow-800 leading-relaxed">
              Explore a wide range of quality products tailored for your needs.  
              We believe in providing the best shopping experience for everyone.
            </p>
          </div>

          {/* Right Image */}
          <div className="md:w-1/2 flex justify-center">
            <img
              src="picr.jpg"
              alt="Store"
              className="w-72 h-72 object-cover rounded-xl shadow-lg"
            />
          </div>
        </div>

        {/* Center Button */}
        <Link
          href="/about"
          className="mt-10 px-6 py-3 bg-green-700 text-white rounded-lg shadow hover:bg-blue-700 transition"
        >
          Get Started
        </Link>
      </section>
    </main>
  );
};

export default HomePage;
