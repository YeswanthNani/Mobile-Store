import React from 'react';
import ProductCard from './ProductCard';

const ProductListSection = ({ id, title, items, buttonText, bgColor, type }) => (
  <section id={id} className={`py-16 px-4 ${bgColor} relative overflow-hidden`}>
    <div className="absolute inset-0 bg-gradient-to-br from-transparent to-purple-50/30 pointer-events-none"></div>
    <div className="container mx-auto relative z-10">
      <h2 className="text-4xl font-extrabold text-center mb-12 text-gray-800 relative">
        <span className="relative z-10">{title}</span>
        <span className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-32 h-1 bg-gradient-to-r from-purple-600 to-blue-600 rounded-full"></span>
      </h2>
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6 xl:gap-8">
        {items.map((item, index) => (
          <ProductCard
            key={item.id}
            id={item.id}
            name={item.name}
            price={item.price}
            type={type}
            tag={item.tag}
            tagColor={item.tagColor}
            image={item.image}
            style={{ animationDelay: `${index * 0.1}s` }}
          />
        ))}
      </div>
      <div className="text-center mt-12">
        <button className="bg-gradient-to-r from-purple-700 to-purple-900 text-white font-bold py-3 px-8 rounded-full shadow-lg hover:from-purple-800 hover:to-purple-900 transition-all duration-300 transform hover:scale-105">
          {buttonText}
        </button>
      </div>
    </div>
  </section>
);

export default ProductListSection;