import React from 'react';

const FooterNewsletter = ({ handleSubscribe, email, setEmail, isSubscribed }) => (
  <section id="contact" className="bg-gradient-to-br from-gray-900 to-purple-900 text-white py-16 px-4 relative overflow-hidden">
    <div className="absolute inset-0 bg-black/20"></div>
    <div className="absolute top-0 left-0 w-full h-full">
      <div className="absolute top-0 left-0 w-64 h-64 bg-purple-500 rounded-full filter blur-3xl opacity-10 -translate-x-1/2 -translate-y-1/2"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-blue-500 rounded-full filter blur-3xl opacity-10 translate-x-1/2 translate-y-1/2"></div>
    </div>
    <div className="container mx-auto relative z-10">
      <div className="max-w-4xl mx-auto text-center p-8 bg-white/10 backdrop-blur-md rounded-2xl shadow-2xl mb-16 border border-white/20">
        <h2 className="text-4xl font-extrabold mb-4 text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-blue-400">Join Our YN Mobile Store</h2>
        <p className="text-lg mb-8 text-gray-300">
          Be the first to know about exclusive deals, special offers, and repair tips.
        </p>
        <form onSubmit={handleSubscribe} className="flex flex-col md:flex-row gap-4 justify-center items-center">
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email address"
            className="px-6 py-3 rounded-full text-gray-900 w-full md:w-80 border-2 border-transparent focus:border-purple-500 focus:ring-2 focus:ring-purple-500 transition shadow-inner bg-white/90 backdrop-blur-sm"
            required
          />
          <button
            type="submit"
            className="bg-gradient-to-r from-purple-600 to-blue-600 text-white font-bold py-3 px-8 rounded-full hover:from-purple-700 hover:to-blue-700 transition duration-300 shadow-lg transform hover:scale-105"
          >
            Subscribe
          </button>
        </form>
        {isSubscribed && (
          <p className="mt-6 text-green-400 font-semibold text-lg animate-pulse">
            Subscription confirmed! Welcome to the center.
          </p>
        )}
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-12 mt-12 border-t border-gray-700 pt-8">
        <div>
          <h3 className="text-xl font-bold mb-5 text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-blue-400">Customer Service</h3>
          <ul className="space-y-3 text-gray-400">
            <li className="flex items-center">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
              +91 6301 935 279
            </li>
            <li className="flex items-center">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
              support@ynmobilestore.com
            </li>
            <li className="flex items-start">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-2 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              143 OB Layout, Lingarajapuram, Bengaluru
            </li>
          </ul>
        </div>
        <div>
          <h3 className="text-xl font-bold mb-5 text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-blue-400">Shop Categories</h3>
          <ul className="space-y-3">
            <li><a href="#mobile-phones" className="hover:text-purple-400 transition flex items-center"><span className="mr-2">→</span> Mobile Phones</a></li>
            <li><a href="#tablets" className="hover:text-purple-400 transition flex items-center"><span className="mr-2">→</span> Tablets & Pads</a></li>
            <li><a href="#accessories" className="hover:text-purple-400 transition flex items-center"><span className="mr-2">→</span> Accessories</a></li>
            <li><a href="#brands" className="hover:text-purple-400 transition flex items-center"><span className="mr-2">→</span> Our Brands</a></li>
          </ul>
        </div>
        <div>
          <h3 className="text-xl font-bold mb-5 text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-blue-400">Support</h3>
          <ul className="space-y-3">
            <li><a href="#" className="hover:text-purple-400 transition flex items-center"><span className="mr-2">→</span> Shipping & Returns</a></li>
            <li><a href="#" className="hover:text-purple-400 transition flex items-center"><span className="mr-2">→</span> Warranty Policy</a></li>
            <li><a href="#" className="hover:text-purple-400 transition flex items-center"><span className="mr-2">→</span> FAQ</a></li>
            <li><a href="#" className="hover:text-purple-400 transition flex items-center"><span className="mr-2">→</span> Repair Tracking</a></li>
          </ul>
        </div>
        <div>
          <h3 className="text-xl font-bold mb-5 text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-blue-400">Follow Us</h3>
          <div className="flex space-x-6 text-gray-400">
            <a href="#" className="hover:text-purple-400 transition transform hover:scale-110">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.477 2 2 6.477 2 12c0 5.016 3.66 9.176 8.442 9.873V15.42H7.284V12h3.158V9.38c0-3.13 1.889-4.85 4.707-4.85 1.343 0 2.753.239 2.753.239V7.95H15.82c-1.54 0-2.02.96-2.02 1.98v2.07h3.493l-.558 3.42H13.79V21.87C18.34 21.176 22 17.016 22 12c0-5.523-4.477-10-10-10z"/></svg>
            </a>
            <a href="#" className="hover:text-purple-400 transition transform hover:scale-110">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7" viewBox="0 0 24 24" fill="currentColor"><path d="M22 6c0-1.103-.897-2-2-2h-2.29l-.265-1.514C17.202 1.94 15.686 1 14 1H10c-1.686 0-3.202.94-3.445 2.486L6.29 4H4c-1.103 0-2 .897-2 2v14c0 1.103.897 2 2 2h16c1.103 0 2-.897 2-2V6zm-10 12c-3.309 0-6-2.691-6-6s2.691-6 6-6 6 2.691 6 6-2.691 6-6 6zm6-6c0 1.654-.705 3.135-1.83 4.195C15.016 16.275 13.56 17 12 17c-3.86 0-7-3.14-7-7s3.14-7 7-7 7 3.14 7 7zm-1.82-5.75c0-.75-.61-1.36-1.36-1.36s-1.36.61-1.36 1.36.61 1.36 1.36 1.36 1.36-.61 1.36-1.36z"/></svg>
            </a>
            <a href="#" className="hover:text-purple-400 transition transform hover:scale-110">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7" viewBox="0 0 24 24" fill="currentColor"><path d="M22.46 6.17c-.77.34-1.6.57-2.47.68.88-.53 1.54-1.37 1.85-2.37-.82.48-1.74.83-2.72 1.02C17.84 4.54 16.7 4 15.48 4c-2.3 0-4.17 1.87-4.17 4.17 0 .33.04.65.11.96C7.57 9.17 4.07 7.28 1.68 4.38c-.35.6-.55 1.29-.55 2.03 0 1.44.73 2.71 1.84 3.45-.68-.02-1.33-.2-1.89-.52v.05c0 2.02 1.43 3.71 3.32 4.1-.35.1-.73.15-1.11.15-.27 0-.53-.03-.79-.08 0 1.63 1.03 2.99 2.4 3.37C5.3 18.23 3.52 18.7 1.5 18.7c-.32 0-.64-.02-.95-.06C2.9 19.81 5.09 20.5 7.44 20.5 15.46 20.5 19.86 13.8 19.86 8.08c0-.18-.01-.36-.01-.54.85-.61 1.58-1.37 2.15-2.27z"/></svg>
            </a>
            <a href="#" className="hover:text-purple-400 transition transform hover:scale-110">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7" viewBox="0 0 24 24" fill="currentColor"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>
            </a>
          </div>
        </div>
      </div>
    </div>
    
    <div className="bg-black/30 text-gray-500 py-6 mt-8 text-center text-sm backdrop-blur-sm">
      <p>©2035 YN MObile Store. All rights reserved. Powered by Yeswanth Nani.</p>
    </div>
  </section>
);

export default FooterNewsletter;