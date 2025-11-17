import React from 'react';

const ProductCard = ({ id, name, price, type, tag, tagColor, image }) => {
  const [isHovered, setIsHovered] = useState(false);
  
  return (
    <div 
      className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 group relative"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="absolute inset-0 bg-gradient-to-br from-purple-600/5 to-blue-600/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-0"></div>
      <div className="relative">
        <img
          src={image}
          alt={name}
          className="w-full h-48 object-cover transition-all duration-500 group-hover:scale-105"
          onError={(e) => { e.target.src = 'https://placehold.co/300x300/e5e5e5/333333?text=Device'; }}
        />
        {tag && (
          <span className={`absolute top-3 right-3 ${tagColor} text-white px-3 py-1 text-xs font-semibold rounded-full shadow-md z-10 animate-pulse`}>
            {tag}
          </span>
        )}
      </div>
      <div className="p-4 flex flex-col justify-between h-32 relative z-10">
        <h3 className="text-lg font-semibold text-gray-800 line-clamp-2 group-hover:text-purple-700 transition-colors duration-300">{name}</h3>
        <div>
          <p className="text-xl font-extrabold text-purple-700 mt-2">{price}</p>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
