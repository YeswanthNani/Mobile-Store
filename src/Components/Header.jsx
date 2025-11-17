import React, { useState, useEffect } from 'react';

const Header = ({ isCartOpen, toggleCart, cartItems: cartItemsProp, removeFromCart }) => {
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [cartItems, setCartItems] = useState([]);
  
  
  const [showSignInModal, setShowSignInModal] = useState(false);
  const [showCreateAccountModal, setShowCreateAccountModal] = useState(false);
  const [showMyAccount, setShowMyAccount] = useState(false);
  const [showOrderHistory, setShowOrderHistory] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  
  
  const [loginForm, setLoginForm] = useState({ email: '', password: '' });
  const [registerForm, setRegisterForm] = useState({ 
    name: '', 
    email: '', 
    password: '', 
    confirmPassword: '' 
  });
  const [userProfile, setUserProfile] = useState({
    name: 'John Doe',
    email: 'john.doe@example.com',
    phone: '+91 6301 935 279',
    address: '143 OB Layout, Lingarajapuram, Bengaluru'
  });
  const [userSettings, setUserSettings] = useState({
    notifications: true,
    newsletter: true,
    orderUpdates: false,
    darkMode: false
  });
  
  
  const [loginError, setLoginError] = useState('');
  const [registerError, setRegisterError] = useState('');
  const [profileError, setProfileError] = useState('');
  const [profileSuccess, setProfileSuccess] = useState('');
  const [settingsSuccess, setSettingsSuccess] = useState('');
  
 
  const [orders] = useState([
    {
      id: 'ORD-2023-001',
      date: '2023-10-15',
      status: 'Delivered',
      total: '$999.00',
      items: ['iPhone 13 Pro']
    },
    {
      id: 'ORD-2023-002',
      date: '2023-11-02',
      status: 'Processing',
      total: '$499.00',
      items: ['Samsung Flip', 'Screen Protector']
    }
  ]);
    
  useEffect(() => {
    const savedCart = localStorage.getItem('cart');
    if (savedCart) {
      setCartItems(JSON.parse(savedCart));
    }
    
    const savedLoginStatus = localStorage.getItem('isLoggedIn');
    if (savedLoginStatus) {
      setIsLoggedIn(JSON.parse(savedLoginStatus));
    }
    
    
    const savedProfile = localStorage.getItem('userProfile');
    if (savedProfile) {
      setUserProfile(JSON.parse(savedProfile));
    }
    
    
    const savedSettings = localStorage.getItem('userSettings');
    if (savedSettings) {
      const settings = JSON.parse(savedSettings);
      setUserSettings(settings);
      
      
      if (settings.darkMode) {
        document.documentElement.classList.add('dark');
      }
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cartItemsProp || cartItems));
  }, [cartItemsProp]);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 10) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const effectiveCartItems = cartItemsProp || cartItems; 

  const cartItemsCount = (effectiveCartItems || []).reduce((total, item) => total + (item.quantity || 1), 0);

  const handleLogout = () => {
    setIsLoggedIn(false);
    localStorage.setItem('isLoggedIn', JSON.stringify(false));
    setIsProfileOpen(false);
  };

 
  const isValidEmail = (email) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  };

  
  const isValidPassword = (password) => {
    return password.length >= 8;
  };

  const handleLogin = () => {
    
    setLoginError('');
    
   
    if (!loginForm.email || !loginForm.password) {
      setLoginError('Please fill in all fields');
      return;
    }
    
    if (!isValidEmail(loginForm.email)) {
      setLoginError('Please enter a valid email address');
      return;
    }
    
    if (!isValidPassword(loginForm.password)) {
      setLoginError('Password must be at least 8 characters');
      return;
    }
    
    
    setIsLoggedIn(true);
    localStorage.setItem('isLoggedIn', JSON.stringify(true));
    setShowSignInModal(false);
    setIsProfileOpen(false);
    
    
    setLoginForm({ email: '', password: '' });
  };
  
  const handleCreateAccount = () => {
   
    setRegisterError('');
    
    
    if (!registerForm.name || !registerForm.email || 
        !registerForm.password || !registerForm.confirmPassword) {
      setRegisterError('Please fill in all fields');
      return;
    }
    
    if (!isValidEmail(registerForm.email)) {
      setRegisterError('Please enter a valid email address');
      return;
    }
    
    if (!isValidPassword(registerForm.password)) {
      setRegisterError('Password must be at least 8 characters');
      return;
    }
    
    if (registerForm.password !== registerForm.confirmPassword) {
      setRegisterError('Passwords do not match');
      return;
    }
    
    
    const newUserProfile = {
      ...userProfile,
      name: registerForm.name,
      email: registerForm.email
    };
    
    
    setUserProfile(newUserProfile);
    localStorage.setItem('userProfile', JSON.stringify(newUserProfile));
    
   
    setIsLoggedIn(true);
    localStorage.setItem('isLoggedIn', JSON.stringify(true));
    
    setShowCreateAccountModal(false);
    setIsProfileOpen(false);
    
    
    setRegisterForm({ name: '', email: '', password: '', confirmPassword: '' });
  };
  
  const handleSaveProfile = () => {
    
    setProfileError('');
    
   
    if (!userProfile.name || !userProfile.email) {
      setProfileError('Name and email are required');
      return;
    }
    
    if (!isValidEmail(userProfile.email)) {
      setProfileError('Please enter a valid email address');
      return;
    }
    
   
    localStorage.setItem('userProfile', JSON.stringify(userProfile));
    
    
    setProfileSuccess('Profile updated successfully');
    
    
    setTimeout(() => {
      setProfileSuccess('');
    }, 3000);
  };
  
  const handleSaveSettings = () => {
   
    localStorage.setItem('userSettings', JSON.stringify(userSettings));
    
    
    if (userSettings.darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    
   
    setSettingsSuccess('Settings saved successfully');
    
   
    setTimeout(() => {
      setSettingsSuccess('');
    }, 3000);
  };
  
 
  const ToggleSwitch = ({ id, checked, onChange, label }) => {
    return (
      <div className="flex items-center justify-between">
        <label htmlFor={id} className="text-gray-700">{label}</label>
        <button
          type="button"
          id={id}
          className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-offset-2 ${
            checked ? 'bg-purple-600' : 'bg-gray-300'
          }`}
          onClick={() => onChange(!checked)}
        >
          <span
            className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
              checked ? 'translate-x-6' : 'translate-x-1'
            }`}
          />
        </button>
      </div>
    );
  };
    
  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  return (
    <>
      <header className={`bg-white shadow-md sticky top-0 z-40 border-b border-gray-200 transition-all duration-300 ${isScrolled ? 'py-2 shadow-lg' : 'py-4'}`}>
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center">
            <div className="text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-purple-700 to-purple-900">
              YN<span className="text-gray-900">-Mobile Store</span>
            </div>
            
            <nav className="hidden lg:flex space-x-10">
              <a href="#" className="text-gray-700 hover:text-purple-700 font-medium transition duration-200 text-lg relative group">
                Home
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-purple-700 transition-all duration-300 group-hover:w-full"></span>
              </a>
              <a href="#mobile-phones" className="text-gray-700 hover:text-purple-700 font-medium transition duration-200 text-lg relative group">
                Mobile Phones
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-purple-700 transition-all duration-300 group-hover:w-full"></span>
              </a>
              <a href="#tablets" className="text-gray-700 hover:text-purple-700 font-medium transition duration-200 text-lg relative group">
                Tablets
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-purple-700 transition-all duration-300 group-hover:w-full"></span>
              </a>
              <a href="#accessories" className="text-gray-700 hover:text-purple-700 font-medium transition duration-200 text-lg relative group">
                Accessories
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-purple-700 transition-all duration-300 group-hover:w-full"></span>
              </a>
              <a href="#brands" className="text-gray-700 hover:text-purple-700 font-medium transition duration-200 text-lg relative group">
                Brands
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-purple-700 transition-all duration-300 group-hover:w-full"></span>
              </a>
              <a href="#contact" className="text-gray-700 hover:text-purple-700 font-medium transition duration-200 text-lg relative group">
                Contact
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-purple-700 transition-all duration-300 group-hover:w-full"></span>
              </a>
            </nav>
            
            <div className="flex items-center space-x-4">
              <div className="relative">
                <button 
                  className="text-gray-700 hover:text-purple-700 p-2 rounded-full hover:bg-purple-50 transition-all duration-300 transform hover:scale-110"
                  onClick={() => setIsProfileOpen(!isProfileOpen)}
                >
                 
                  <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                </button>
                
                {isProfileOpen && (
                  <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg py-1 z-50 border border-gray-200 animate-fadeInUp">
                    {isLoggedIn ? (
                      <>
                        <button 
                          onClick={() => {setShowMyAccount(true); setIsProfileOpen(false);}}
                          className="flex items-center w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-purple-50 hover:text-purple-700 transition"
                        >
                      
                          <svg className="h-4 w-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                          </svg>
                          My Account
                        </button>
                        <button 
                          onClick={() => {setShowOrderHistory(true); setIsProfileOpen(false);}}
                          className="flex items-center w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-purple-50 hover:text-purple-700 transition"
                        >
                          
                          <svg className="h-4 w-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" />
                          </svg>
                          Order History
                        </button>
                        <button 
                          onClick={() => {setShowSettings(true); setIsProfileOpen(false);}}
                          className="flex items-center w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-purple-50 hover:text-purple-700 transition"
                        >
                         
                          <svg className="h-4 w-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                            <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                          </svg>
                          Settings
                        </button>
                        <button 
                          onClick={handleLogout}
                          className="flex items-center w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-purple-50 hover:text-purple-700 transition"
                        >
                         
                          <svg className="h-4 w-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                          </svg>
                          Logout
                        </button>
                      </>
                    ) : (
                      <>
                        <button 
                          onClick={() => {setShowSignInModal(true); setIsProfileOpen(false);}}
                          className="flex items-center w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-purple-50 hover:text-purple-700 transition"
                        >
                         
                          <svg className="h-4 w-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M11 16l-4-4m0 0l4-4m-4 4h14m-5 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h7a3 3 0 013 3v1" />
                          </svg>
                          Sign In
                        </button>
                        <button 
                          onClick={() => {setShowCreateAccountModal(true); setIsProfileOpen(false);}}
                          className="flex items-center w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-purple-50 hover:text-purple-700 transition"
                        >
                        
                          <svg className="h-4 w-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z" />
                          </svg>
                          Create Account
                        </button>
                      </>
                    )}
                  </div>
                )}
              </div>
              
              <div className="relative">
                <button 
                  className="text-gray-700 hover:text-purple-700 p-2 rounded-full hover:bg-purple-50 transition-all duration-300 transform hover:scale-110 relative"
                  onClick={toggleCart}
                >
                 
                  <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                  </svg>
                  {cartItemsCount > 0 && (
                    <span className="absolute -top-1 -right-1 bg-gradient-to-r from-purple-700 to-purple-900 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center animate-pulse">
                      {cartItemsCount}
                    </span>
                  )}
                </button>
                
                {isCartOpen && (
                  <div className="absolute right-0 mt-2 w-80 bg-white rounded-md shadow-lg z-50 border border-gray-200 animate-fadeInUp">
                    <div className="px-4 py-3 border-b border-gray-200 flex justify-between items-center bg-gradient-to-r from-purple-50 to-purple-100">
                      <h3 className="text-lg font-semibold text-gray-800">Shopping Cart</h3>
                      <button onClick={toggleCart} className="text-gray-400 hover:text-gray-700 text-xl">
                       
                        <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                        </svg>
                      </button>
                    </div>
                    {(effectiveCartItems || []).length > 0 ? (
                      <>
                        <div className="max-h-60 overflow-y-auto">
                          {(effectiveCartItems || []).map((item) => (
                            <div key={item.cartId || item.id} className="flex items-center px-4 py-3 border-b border-gray-100 hover:bg-gray-50 transition">
                              <img 
                                src={item.image} 
                                alt={item.name} 
                                className="h-12 w-12 object-cover rounded"
                              />
                              <div className="ml-3 flex-1">
                                <h4 className="text-sm font-medium text-gray-800">{item.name}</h4>
                                <p className="text-sm text-gray-500">{item.price} {(item.quantity || 1) > 1 ? `× ${item.quantity || 1}` : ''}</p>
                              </div>
                              <button 
                                onClick={() => removeFromCart(item.cartId || item.id)}
                                className="text-gray-400 hover:text-red-500 transition"
                              >
                               
                                <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                                  <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                                </svg>
                              </button>
                            </div>
                          ))}
                        </div>
                        <div className="px-4 py-3 border-t border-gray-200 bg-gradient-to-r from-purple-50 to-purple-100">
                          <div className="flex justify-between mb-3">
                            <span className="text-gray-800 font-medium">Total:</span>
                            <span className="text-gray-800 font-medium">
                              ${(effectiveCartItems || []).reduce((total, item) => total + (parseFloat(item.price.replace('$', '')) * (item.quantity || 1)), 0).toFixed(2)}
                            </span>
                          </div>
                          <button className="w-full bg-gradient-to-r from-purple-700 to-purple-900 text-white py-2 rounded-md hover:from-purple-800 hover:to-purple-900 transition duration-300 transform hover:scale-105">
                            Checkout
                          </button>
                        </div>
                      </>
                    ) : (
                      <div className="px-4 py-8 text-center text-gray-500">
                        <p>Your cart is empty</p>
                      </div>
                    )}
                  </div>
                )}
              </div>
              
              <button 
                className="lg:hidden text-gray-700 p-2 rounded-full hover:bg-purple-50 transition-all duration-300 transform hover:scale-110"
                onClick={toggleMobileMenu}
              >
               
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              </button>
            </div>
          </div>
          
          {isMobileMenuOpen && (
            <div className="lg:hidden py-4 border-t border-gray-200 animate-fadeInUp">
              <nav className="flex flex-col space-y-3">
                <a href="#" className="text-gray-700 hover:text-purple-700 font-medium transition duration-200 text-lg">Home</a>
                <a href="#mobile-phones" className="text-gray-700 hover:text-purple-700 font-medium transition duration-200 text-lg">Mobile Phones</a>
                <a href="#tablets" className="text-gray-700 hover:text-purple-700 font-medium transition duration-200 text-lg">Tablets</a>
                <a href="#accessories" className="text-gray-700 hover:text-purple-700 font-medium transition duration-200 text-lg">Accessories</a>
                <a href="#brands" className="text-gray-700 hover:text-purple-700 font-medium transition duration-200 text-lg">Brands</a>
                <a href="#contact" className="text-gray-700 hover:text-purple-700 font-medium transition duration-200 text-lg">Contact</a>
              </nav>
            </div>
          )}
        </div>
      </header>

      
      {showSignInModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4 animate-fadeIn">
          <div className="bg-white rounded-lg shadow-xl w-full max-w-md animate-fadeInUp">
            <div className="bg-gradient-to-r from-purple-700 to-purple-900 text-white p-4 rounded-t-lg flex justify-between items-center">
              <h3 className="text-xl font-bold">Sign In</h3>
              <button 
                onClick={() => {setShowSignInModal(false); setLoginError('');}} 
                className="text-white hover:text-gray-200 p-1 rounded-full hover:bg-white/20 transition"
              >
               
                <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            <div className="p-6">
              {loginError && (
                <div className="mb-4 p-3 bg-red-100 text-red-700 rounded-md">
                  {loginError}
                </div>
              )}
              <div className="mb-4">
                <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="signin-email">
                  Email
                </label>
                <input 
                  id="signin-email"
                  className={`shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline ${loginError && !loginForm.email ? 'border-red-500' : 'focus:border-purple-500'}`}
                  type="email" 
                  placeholder="Enter your email"
                  value={loginForm.email}
                  onChange={(e) => setLoginForm({...loginForm, email: e.target.value})}
                />
              </div>
              <div className="mb-6">
                <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="signin-password">
                  Password
                </label>
                <input 
                  id="signin-password"
                  className={`shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline ${loginError && !loginForm.password ? 'border-red-500' : 'focus:border-purple-500'}`}
                  type="password" 
                  placeholder="Enter your password"
                  value={loginForm.password}
                  onChange={(e) => setLoginForm({...loginForm, password: e.target.value})}
                />
              </div>
              <div className="flex items-center justify-between mb-4">
                <label className="inline-flex items-center">
                  <input type="checkbox" className="form-checkbox h-4 w-4 text-purple-600" />
                  <span className="ml-2 text-gray-700 text-sm">Remember me</span>
                </label>
                <a href="#" className="text-sm text-purple-600 hover:text-purple-800">Forgot password?</a>
              </div>
              <button 
                onClick={handleLogin}
                className="bg-gradient-to-r from-purple-700 to-purple-900 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline w-full hover:from-purple-800 hover:to-purple-900 transition duration-300"
              >
                Sign In
              </button>
              <div className="mt-4 text-center">
                <p className="text-sm text-gray-600">
                  Don't have an account? 
                  <button 
                    onClick={() => {setShowSignInModal(false); setShowCreateAccountModal(true); setLoginError('');}}
                    className="text-purple-600 hover:text-purple-800 font-semibold ml-1"
                  >
                    Create one
                  </button>
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

     
      {showCreateAccountModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4 animate-fadeIn">
          <div className="bg-white rounded-lg shadow-xl w-full max-w-md animate-fadeInUp">
            <div className="bg-gradient-to-r from-purple-700 to-purple-900 text-white p-4 rounded-t-lg flex justify-between items-center">
              <h3 className="text-xl font-bold">Create Account</h3>
              <button 
                onClick={() => {setShowCreateAccountModal(false); setRegisterError('');}} 
                className="text-white hover:text-gray-200 p-1 rounded-full hover:bg-white/20 transition"
              >
                
                <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            <div className="p-6">
              {registerError && (
                <div className="mb-4 p-3 bg-red-100 text-red-700 rounded-md">
                  {registerError}
                </div>
              )}
              <div className="mb-4">
                <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="register-name">
                  Full Name
                </label>
                <input 
                  id="register-name"
                  className={`shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline ${registerError && !registerForm.name ? 'border-red-500' : 'focus:border-purple-500'}`}
                  type="text" 
                  placeholder="Enter your full name"
                  value={registerForm.name}
                  onChange={(e) => setRegisterForm({...registerForm, name: e.target.value})}
                />
              </div>
              <div className="mb-4">
                <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="register-email">
                  Email
                </label>
                <input 
                  id="register-email"
                  className={`shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline ${registerError && !registerForm.email ? 'border-red-500' : 'focus:border-purple-500'}`}
                  type="email" 
                  placeholder="Enter your email"
                  value={registerForm.email}
                  onChange={(e) => setRegisterForm({...registerForm, email: e.target.value})}
                />
              </div>
              <div className="mb-4">
                <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="register-password">
                  Password
                </label>
                <input 
                  id="register-password"
                  className={`shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline ${registerError && !registerForm.password ? 'border-red-500' : 'focus:border-purple-500'}`}
                  type="password" 
                  placeholder="Enter your password"
                  value={registerForm.password}
                  onChange={(e) => setRegisterForm({...registerForm, password: e.target.value})}
                />
                <p className="text-xs text-gray-500 mt-1">Password must be at least 8 characters</p>
              </div>
              <div className="mb-6">
                <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="register-confirm-password">
                  Confirm Password
                </label>
                <input 
                  id="register-confirm-password"
                  className={`shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline ${registerError && !registerForm.confirmPassword ? 'border-red-500' : 'focus:border-purple-500'}`}
                  type="password" 
                  placeholder="Confirm your password"
                  value={registerForm.confirmPassword}
                  onChange={(e) => setRegisterForm({...registerForm, confirmPassword: e.target.value})}
                />
              </div>
              <div className="mb-4">
                <label className="inline-flex items-center">
                  <input type="checkbox" className="form-checkbox h-4 w-4 text-purple-600" />
                  <span className="ml-2 text-gray-700 text-sm">I agree to the Terms of Service and Privacy Policy</span>
                </label>
              </div>
              <button 
                onClick={handleCreateAccount}
                className="bg-gradient-to-r from-purple-700 to-purple-900 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline w-full hover:from-purple-800 hover:to-purple-900 transition duration-300"
              >
                Create Account
              </button>
              <div className="mt-4 text-center">
                <p className="text-sm text-gray-600">
                  Already have an account? 
                  <button 
                    onClick={() => {setShowCreateAccountModal(false); setShowSignInModal(true); setRegisterError('');}}
                    className="text-purple-600 hover:text-purple-800 font-semibold ml-1"
                  >
                    Sign in
                  </button>
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

     
      {showMyAccount && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4 animate-fadeIn">
          <div className="bg-white rounded-lg shadow-xl w-full max-w-md animate-fadeInUp">
            <div className="bg-gradient-to-r from-purple-700 to-purple-900 text-white p-4 rounded-t-lg flex justify-between items-center">
              <h3 className="text-xl font-bold">My Account</h3>
              <button 
                onClick={() => {setShowMyAccount(false); setProfileError('');}} 
                className="text-white hover:text-gray-200 p-1 rounded-full hover:bg-white/20 transition"
              >
               
                <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            <div className="p-6">
              {profileSuccess && (
                <div className="mb-4 p-3 bg-green-100 text-green-700 rounded-md">
                  {profileSuccess}
                </div>
              )}
              {profileError && (
                <div className="mb-4 p-3 bg-red-100 text-red-700 rounded-md">
                  {profileError}
                </div>
              )}
              <div className="flex items-center mb-6">
                <div className="w-20 h-20 rounded-full bg-gradient-to-r from-purple-400 to-purple-600 flex items-center justify-center text-white text-2xl font-bold">
                  {userProfile.name.split(' ').map(n => n[0]).join('')}
                </div>
                <div className="ml-4">
                  <h4 className="text-xl font-semibold text-gray-800">{userProfile.name}</h4>
                  <p className="text-gray-600">{userProfile.email}</p>
                </div>
              </div>
              <div className="space-y-4">
                <div>
                  <label className="block text-gray-700 text-sm font-bold mb-2">Full Name</label>
                  <input 
                    className={`shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline ${profileError && !userProfile.name ? 'border-red-500' : 'focus:border-purple-500'}`}
                    type="text" 
                    value={userProfile.name}
                    onChange={(e) => setUserProfile({...userProfile, name: e.target.value})}
                  />
                </div>
                <div>
                  <label className="block text-gray-700 text-sm font-bold mb-2">Email</label>
                  <input 
                    className={`shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline ${profileError && !userProfile.email ? 'border-red-500' : 'focus:border-purple-500'}`}
                    type="email" 
                    value={userProfile.email}
                    onChange={(e) => setUserProfile({...userProfile, email: e.target.value})}
                  />
                </div>
                <div>
                  <label className="block text-gray-700 text-sm font-bold mb-2">Phone</label>
                  <input 
                    className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline focus:border-purple-500" 
                    type="tel" 
                    value={userProfile.phone}
                    onChange={(e) => setUserProfile({...userProfile, phone: e.target.value})}
                  />
                </div>
                <div>
                  <label className="block text-gray-700 text-sm font-bold mb-2">Address</label>
                  <textarea 
                    className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline focus:border-purple-500" 
                    rows="3"
                    value={userProfile.address}
                    onChange={(e) => setUserProfile({...userProfile, address: e.target.value})}
                  />
                </div>
              </div>
              <div className="mt-6 flex justify-end">
                <button 
                  onClick={handleSaveProfile}
                  className="bg-gradient-to-r from-purple-700 to-purple-900 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline hover:from-purple-800 hover:to-purple-900 transition duration-300"
                >
                  Save Changes
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

    
      {showOrderHistory && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4 animate-fadeIn">
          <div className="bg-white rounded-lg shadow-xl w-full max-w-2xl animate-fadeInUp">
            <div className="bg-gradient-to-r from-purple-700 to-purple-900 text-white p-4 rounded-t-lg flex justify-between items-center">
              <h3 className="text-xl font-bold">Order History</h3>
              <button 
                onClick={() => setShowOrderHistory(false)} 
                className="text-white hover:text-gray-200 p-1 rounded-full hover:bg-white/20 transition"
              >
               
                <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            <div className="p-6">
              {orders.length > 0 ? (
                <div className="space-y-4">
                  {orders.map((order) => (
                    <div key={order.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                      <div className="flex justify-between items-start mb-2">
                        <div>
                          <h4 className="font-semibold text-lg">{order.id}</h4>
                          <p className="text-sm text-gray-600">Date: {order.date}</p>
                        </div>
                        <span className={`px-2 py-1 rounded-full text-xs font-semibold ${
                          order.status === 'Delivered' 
                            ? 'bg-green-100 text-green-800' 
                            : 'bg-yellow-100 text-yellow-800'
                        }`}>
                          {order.status}
                        </span>
                      </div>
                      <div className="mb-2">
                        <p className="text-sm text-gray-700">Items: {order.items.join(', ')}</p>
                      </div>
                      <div className="flex justify-between items-center">
                        <p className="font-semibold">{order.total}</p>
                        <button className="text-purple-600 hover:text-purple-800 text-sm font-medium">
                          View Details
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8">
                 
                  <svg className="h-12 w-12 text-gray-400 mx-auto mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                  </svg>
                  <p className="text-gray-500">You haven't placed any orders yet</p>
                  <button className="mt-4 bg-purple-600 hover:bg-purple-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline transition duration-300">
                    Start Shopping
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

    
      {showSettings && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4 animate-fadeIn">
          <div className="bg-white rounded-lg shadow-xl w-full max-w-md animate-fadeInUp">
            <div className="bg-gradient-to-r from-purple-700 to-purple-900 text-white p-4 rounded-t-lg flex justify-between items-center">
              <h3 className="text-xl font-bold">Settings</h3>
              <button 
                onClick={() => {setShowSettings(false); setSettingsSuccess('');}} 
                className="text-white hover:text-gray-200 p-1 rounded-full hover:bg-white/20 transition"
              >
             
                <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            <div className="p-6">
              {settingsSuccess && (
                <div className="mb-4 p-3 bg-green-100 text-green-700 rounded-md">
                  {settingsSuccess}
                </div>
              )}
              <div className="space-y-6">
                <h4 className="font-semibold text-lg text-gray-800">Notification Preferences</h4>
                
                <ToggleSwitch
                  id="notifications"
                  label="Push Notifications"
                  checked={userSettings.notifications}
                  onChange={(checked) => {
                    setUserSettings({...userSettings, notifications: checked});
                  
                    if (checked && 'Notification' in window && Notification.permission === 'default') {
                      Notification.requestPermission().then(permission => {
                        if (permission === 'granted') {
                          new Notification('Notifications Enabled', {
                            body: 'You will now receive push notifications from YN Mobile Store',
                            icon: '/favicon.ico'
                          });
                        }
                      });
                    }
                  }}
                />
                
                <ToggleSwitch
                  id="newsletter"
                  label="Newsletter Subscription"
                  checked={userSettings.newsletter}
                  onChange={(checked) => {
                    setUserSettings({...userSettings, newsletter: checked});
                    
                    if (checked) {
                     
                      console.log('Subscribed to newsletter');
                    } else {
                      
                      console.log('Unsubscribed from newsletter');
                    }
                  }}
                />
                
                <ToggleSwitch
                  id="orderUpdates"
                  label="Order Updates"
                  checked={userSettings.orderUpdates}
                  onChange={(checked) => {
                    setUserSettings({...userSettings, orderUpdates: checked});
                 
                    if (checked) {
                      console.log('Order updates enabled');
                    } else {
                      console.log('Order updates disabled');
                    }
                  }}
                />
                
                <ToggleSwitch
                  id="darkMode"
                  label="Dark Mode"
                  checked={userSettings.darkMode}
                  onChange={(checked) => {
                    setUserSettings({...userSettings, darkMode: checked});
        
                    if (checked) {
                      document.documentElement.classList.add('dark');
                    } else {
                      document.documentElement.classList.remove('dark');
                    }
                  }}
                />
              </div>
              
              <div className="mt-8 space-y-3">
                <button 
                  onClick={handleSaveSettings}
                  className="w-full bg-gradient-to-r from-purple-700 to-purple-900 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline hover:from-purple-800 hover:to-purple-900 transition duration-300"
                >
                  Save Settings
                </button>
                <button 
                  onClick={() => {setShowSettings(false); setSettingsSuccess('');}}
                  className="w-full bg-gray-200 hover:bg-gray-300 text-gray-800 font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline transition duration-300"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Header;