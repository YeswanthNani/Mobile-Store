import React from "react";

const BrandLogos = () => {
  const brands = [
    {
      name: "Samsung",
      logo: "https://www.freepnglogos.com/uploads/original-samsung-logo-10.png",
    },
    {
      name: "Apple",
      logo: "https://1000logos.net/wp-content/uploads/2016/10/Apple-Logo.png",
    },
    {
      name: "Google",
      logo: "https://static.vecteezy.com/system/resources/previews/068/842/026/non_2x/google-pixel-logo-emblem-icon-transparent-background-free-png.png",
    },
    {
      name: "Vivo",
      logo: "https://1000logos.net/wp-content/uploads/2022/02/Vivo-Logo.png",
    },
    {
      name: "Xiaomi",
      logo: "https://images.seeklogo.com/logo-png/40/1/xiaomi-new-2021-logo-png_seeklogo-400999.png",
    },
    {
      name: "Motorola",
      logo: "https://static.vecteezy.com/system/resources/previews/020/927/396/non_2x/motorola-brand-logo-phone-symbol-blue-with-name-black-design-usa-mobile-illustration-free-vector.jpg",
    },
    {
      name: "Lenovo",
      logo: "https://logos-world.net/wp-content/uploads/2022/07/Lenovo-Logo-2003.png",
    },
    {
      name: "Oppo",
      logo: "https://static.vecteezy.com/system/resources/previews/020/336/423/non_2x/oppo-logo-oppo-icon-free-free-vector.jpg",
    }
  ];

  return (
    <section id="brands" className="py-16 px-4 bg-gradient-to-br from-gray-100 to-purple-100 relative overflow-hidden">
      <div className="absolute inset-0 bg-white/30 backdrop-blur-sm"></div>
      <div className="container mx-auto relative z-10">
        <h2 className="text-3xl font-bold text-center mb-12 text-gray-800 relative">
          <span className="relative z-10">Trusted By Major Brands</span>
          <span className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-32 h-1 bg-gradient-to-r from-purple-600 to-blue-600 rounded-full"></span>
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-6">
          {brands.map((brand, index) => (
            <div
              key={brand.name}
              className="bg-white p-6 rounded-2xl shadow-xl flex flex-col items-center justify-center hover:shadow-2xl transition-all duration-500 transform hover:scale-105 border border-gray-200 h-32 relative overflow-hidden group"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-purple-500/5 to-blue-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <img
                src={brand.logo}
                alt={brand.name}
                className="object-contain relative z-10 transition-transform duration-300 group-hover:scale-110"
                style={{
                  height: "55px",
                  width: "auto",
                  marginBottom: "8px",
                  display: "block",
                }}
                onError={(e) => {
                  e.target.style.display = "none";
                  e.target.nextSibling.style.display = "block";
                }}
              />

              <span
                className="text-lg font-semibold text-gray-700 relative z-10"
                style={{ display: "none" }}
              >
                {brand.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BrandLogos;