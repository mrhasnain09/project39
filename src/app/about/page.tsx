"use client";

import React from "react";

const AboutPage: React.FC = () => {
  return (
    <main className="min-h-screen bg-blue-200 text-gray-900 flex flex-col">
      
      {/* Navbar */}
      <header className="w-full flex justify-between items-center px-8 py-4 shadow-md bg-white">
        <div className="text-xl font-bold">My Store</div>
        <nav className="flex space-x-6">
          <a href="/" className="hover:text-blue-600">Home</a>
          <a href="/about" className="hover:text-blue-600">About</a>
        </nav>
      </header>

      {/* About Section */}
      <section className="flex flex-col items-center text-center mt-10 px-6">
        <h1 className="text-4xl font-bold mb-6">About Us</h1>

        <div className="flex flex-col md:flex-row items-center justify-between w-full max-w-5xl">
          
          {/* Left Image */}
          <div className="md:w-1/2 flex justify-center mb-6 md:mb-0">
              alt="About"
              className="w-72 h-72 object-cover rounded-xl shadow-lg"
            /
          </div>

          {/* Right Text */}
          <div className="md:w-1/2 text-left">
            <p className="text-lg text-gray-700 leading-relaxed">
              Our store is committed to delivering the highest quality products 
              with excellent customer service. We aim to create a shopping 
              experience that is simple, enjoyable, and trustworthy.  
              Thank you for choosing us!
            </p>
          </div>
        </div>
      </section>
    </main>
  );
};

export default AboutPage;
