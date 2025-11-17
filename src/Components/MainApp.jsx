import React, { useState } from "react";
import Header from "./Header";
import HeroSection from "./HeroSection";
import ProductListSection from "./ProductListSection";
import BrandLogos from "./BrandLogos";
import FooterNewsletter from "./FooterNewsletter";
import ChatWidget from "./ChatWidget";

const MockProductCard = ({ item, onAddToCart }) => {
  const { id, name, price, tag, tagColor, image } = item;
  const [isHovered, setIsHovered] = useState(false);
  
  return (
    <div 
      className="w-full max-w-sm rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 bg-white m-2 transform hover:-translate-y-2 relative group"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="absolute inset-0 bg-gradient-to-br from-purple-600/10 to-blue-600/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-0"></div>
      <div className="relative">
        <img
          className="w-full h-48 object-contain pt-4 transition-transform duration-500 group-hover:scale-105"
          src={image}
          alt={name}
        />
        {tag && (
          <span
            className={`absolute top-2 right-2 text-xs font-bold px-3 py-1 rounded-full text-white ${tagColor} animate-pulse`}
          >
            {tag}
          </span>
        )}
      </div>
      <div className="px-6 py-4 text-center relative z-10">
        <div className="font-bold text-lg mb-1 text-gray-800">{name}</div>
        <p className="text-purple-600 text-xl font-extrabold mb-4">{price}</p>
        <button
          onClick={() => onAddToCart(item)}
          className="bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800 text-white font-bold py-2 px-4 rounded-full transition-all duration-300 w-full transform hover:scale-105 shadow-md"
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
};

const MockProductListSection = ({
  id,
  title,
  items,
  onAddToCart,
  bgColor,
  type,
  buttonText,
}) => (
  <section id={id} className={`py-12 px-4 ${bgColor} relative overflow-hidden`}>
    <div className="absolute inset-0 bg-gradient-to-br from-transparent to-purple-50/30 pointer-events-none"></div>
    <div className="max-w-7xl mx-auto relative z-10">
      <h2 className="text-3xl font-extrabold text-gray-900 text-center mb-10 relative">
        <span className="relative z-10">{title}</span>
        <span className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-32 h-1 bg-gradient-to-r from-purple-600 to-blue-600 rounded-full"></span>
      </h2>
      <div className="flex flex-wrap justify-center -m-2">
        {items.map((item) => (
          <MockProductCard
            key={item.id}
            item={item}
            onAddToCart={onAddToCart}
          />
        ))}
      </div>
      <div className="text-center mt-8">
        <button className="bg-gradient-to-r from-gray-200 to-gray-300 text-gray-800 font-semibold py-2 px-6 rounded-full hover:from-gray-300 hover:to-gray-400 transition-all duration-300 transform hover:scale-105 shadow-md">
          {buttonText}
        </button>
      </div>
    </div>
  </section>
);

const MainApp = () => {
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [email, setEmail] = useState("");
  const [isSubscribed, setIsSubscribed] = useState(false);

  const [cartItems, setCartItems] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email) {
      setIsSubscribed(true);
      setTimeout(() => setIsSubscribed(false), 3000);
      setEmail("");
    }
  };

  const handleAddToCart = (product) => {
    const newItem = {
      ...product,
      cartId: Date.now() + Math.random(),
      quantity: 1,
    };
    setCartItems((prevItems) => [...prevItems, newItem]);
    setIsCartOpen(true);
  };
  const handleRemoveFromCart = (cartId) => {
    setCartItems((prevItems) =>
      prevItems.filter((item) => (item.cartId || item.id) !== cartId)
    );
  };
  const toggleCart = () => {
    setIsCartOpen(!isCartOpen);
  };

  const mobilePhones = [
    {
      id: 1,
      name: "Iphones",
      price: "$999.00",
      tag: "New Model",
      tagColor: "bg-green-500",
      image:
        "https://iplanet.one/cdn/shop/files/iPhone_13_Blue_PDP_Image_Position-1A__GBEN.jpg?v=1691170152&width=1920",
    },
    {
      id: 2,
      name: "Vivo",
      price: "$549.00",
      tag: "Hot Deal",
      tagColor: "bg-red-500",
      image:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT8ZpZa2HBsmVHDd4aW9eWQl8n4UXb6oAMbrw&s",
    },
    {
      id: 3,
      name: "Samsung Flip",
      price: "$499.00",
      tag: "Best Seller",
      tagColor: "bg-purple-600",
      image:
        "https://images.samsung.com/is/image/samsung/assets/in/smartphones/galaxy-z-flip6/buy/Flip6_720x480.jpg?imbypass=true",
    },
    {
      id: 4,
      name: "Google Pixel",
      price: "$299.00",
      tag: "Sale 15%",
      tagColor: "bg-yellow-600",
      image:
        "https://storage.googleapis.com/wayfinder-datalayer-public-bucket/cp_asset/img_assets/google_pixel_10_en_us/a2a_desktop_08_09_17_20_01.webp",
    },
    {
      id: 5,
      name: "Oppo",
      price: "$199.00",
      tag: null,
      image:
        "https://www.oppo.com/content/dam/oppo/common/mkt/v2-2/reno14-series/in/navigation/reno14-pro/440-440-white-v2.png",
    },
  ];

  const tablets = [
    {
      id: 6,
      name: "Tablet iPad ",
      price: "$799.00",
      tag: "High Res",
      tagColor: "bg-blue-500",
      image:
        "https://media.tatacroma.com/Croma%20Assets/Computers%20Peripherals/Tablets%20and%20iPads/Images/264261_zzl2aq.png",
    },
    {
      id: 7,
      name: "Huawei ",
      price: "$389.00",
      tag: "Sale 10%",
      tagColor: "bg-red-500",
      image:
        "https://consumer.huawei.com/content/dam/huawei-cbg-site/common/mkt/plp-x/tablets-v5/product-shelf-and-pop-up/view-all/all-matepad-11-5-s.jpg",
    },
    {
      id: 8,
      name: "Lenovo",
      price: "$150.00",
      tag: null,
      image:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSQMDkS22U1XKst8YVfqftkoeWZJnck3Wo_CQ&s",
    },
    {
      id: 9,
      name: "Xiaomi",
      price: "$85.00",
      tag: "Pocket Size",
      tagColor: "bg-gray-700",
      image:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTOCmAchQa_t2fKraYGMjNLf8gG9mtlIs0Tag&s",
    },
    {
      id: 10,
      name: "Motrolo Tab G70",
      price: "$1200.00",
      tag: "Pro Art",
      tagColor: "bg-indigo-600",
      image:
        "https://m.media-amazon.com/images/I/41Mv1xita4L._QL92_SH45_SS200_.jpg",
    },
  ];

  const accessories = [
    {
      id: 11,
      name: "Fast Wireless Charger",
      price: "$45.00",
      tag: "New Arrival",
      tagColor: "bg-green-500",
      image:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTKkxod7sj3J10DkLJvZUE2xXdZpoWc_V0TgFeDw90VOwv0rOtNL3C-ZNxpRLgcWsSLn2g&usqp=CAU",
    },
    {
      id: 12,
      name: "Premium Phone Case (Carbon)",
      price: "$29.00",
      tag: "Durable",
      tagColor: "bg-gray-700",
      image:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRktqpMohvjxUYO-5RUv4htALLA3bnZnmU9IWmcyhLHYC8zEvS1yNE-ggcxd4FPZ8iPWEY&usqp=CAU",
    },
    {
      id: 13,
      name: "Noise Cancelling Earbuds",
      price: "$79.00",
      tag: "Bestseller",
      tagColor: "bg-purple-600",
      image:
        "https://www.cnet.com/a/img/resize/9b48db25ddd7f1c0edf7f7dc6e93941eddb4e1da/hub/2023/09/26/cdecf7b6-069e-48bf-9046-133efae96eca/airpods-pro-2-usb-c-blue-background.jpg?auto=webp&fit=crop&height=576&width=768",
    },
    {
      id: 14,
      name: "Magnetic Car Mount",
      price: "$25.00",
      tag: null,
      image:
        "https://ringke.co.in/cdn/shop/products/41-GCR_LCHL.jpg?v=1672738843",
    },
    {
      id: 15,
      name: "Screen Protector",
      price: "$15.00",
      tag: "Great Value",
      tagColor: "bg-yellow-600",
      image:
        "https://www.belkin.com/dw/image/v2/BGBH_PRD/on/demandware.static/-/Sites-master-product-catalog-blk/default/dw15c5f01e/images/hi-res/4/4e9ff9bab9d936d8_OVA147zz_TemperedGlassPrivacy-iPhone15_Hero_WEB.jpg?sfrm=png",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-purple-50 font-sans">
      <style>{`
.animate-fadeInUp {
animation: fadeInUp 0.3s ease-out;
}
@keyframes fadeInUp {
from {
opacity: 0;
transform: translateY(20px);
}
to {
opacity: 1;
transform: translateY(0);
}
}
.glass-effect {
background: rgba(255, 255, 255, 0.7);
backdrop-filter: blur(10px);
-webkit-backdrop-filter: blur(10px);
}
`}</style>
      <Header
        isCartOpen={isCartOpen}
        toggleCart={toggleCart}
        cartItems={cartItems}
        removeFromCart={handleRemoveFromCart}
      />
      <main>
        <HeroSection />
        <MockProductListSection
          id="mobile-phones"
          title="Top Mobile Phones & Repair Services"
          items={mobilePhones}
          onAddToCart={handleAddToCart}
          buttonText="Browse All Phones"
          bgColor="bg-white"
          type="phone"
        />
        <MockProductListSection
          id="tablets"
          title="Bestselling Tablets & Pads"
          items={tablets}
          onAddToCart={handleAddToCart}
          buttonText="Browse All Tablets"
          bgColor="bg-gray-100"
          type="tablet"
        />
        <MockProductListSection
          id="accessories"
          title="Essential Mobile Accessories"
          items={accessories}
          onAddToCart={handleAddToCart}
          buttonText="Browse All Accessories"
          bgColor="bg-white"
          type="accessory"
        />
        <BrandLogos />
      </main>
      <FooterNewsletter
        handleSubscribe={handleSubscribe}
        email={email}
        setEmail={setEmail}
        isSubscribed={isSubscribed}
      />
      <ChatWidget isChatOpen={isChatOpen} setIsChatOpen={setIsChatOpen} />
    </div>
  );
};

export default MainApp;