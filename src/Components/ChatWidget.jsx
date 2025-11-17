import React from 'react';

const ChatWidget = ({ isChatOpen, setIsChatOpen }) => (
  <>
    <button
      onClick={() => setIsChatOpen(!isChatOpen)}
      className={`fixed bottom-6 right-6 text-white p-5 rounded-full shadow-2xl transition-all duration-300 transform hover:scale-110 z-50 focus:outline-none focus:ring-4 focus:ring-purple-300 ${isChatOpen ? 'bg-red-500 hover:bg-red-600' : 'bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800'}`}
      aria-label={isChatOpen ? "Close chat" : "Open chat"}
    >
      {isChatOpen ? (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
        </svg>
      ) : (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
        </svg>
      )}
      <span className="absolute top-0 right-0 -mt-1 -mr-1 flex h-3 w-3">
        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
        <span className="relative inline-flex rounded-full h-3 w-3 bg-white"></span>
      </span>
    </button>

    {isChatOpen && (
      <div className="fixed bottom-24 right-6 w-80 h-96 bg-white rounded-xl shadow-2xl z-50 flex flex-col border border-gray-200 animate-fadeInUp overflow-hidden">
        <div className="bg-gradient-to-r from-purple-600 to-purple-700 text-white p-4 flex justify-between items-center shadow-md">
          <div className="flex items-center">
            <div className="relative mr-3">
              <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
              </div>
              <span className="absolute bottom-0 right-0 w-3 h-3 bg-green-400 rounded-full border-2 border-white"></span>
            </div>
            <div>
              <h3 className="font-bold text-lg">Live Support</h3>
              <p className="text-xs opacity-90">We typically reply in minutes</p>
            </div>
          </div>
          <button onClick={() => setIsChatOpen(false)} className="text-white hover:bg-white/20 p-1 rounded-full transition">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" /></svg>
          </button>
        </div>
        <div className="flex-1 p-4 overflow-y-auto space-y-3 bg-gradient-to-b from-gray-50 to-white">
          <div className="flex items-start">
            <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center mr-2 flex-shrink-0">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-purple-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
            </div>
            <div className="bg-gray-100 rounded-xl rounded-tl-none p-3 max-w-[80%]">
              <p className="text-sm text-gray-800">Hello! I'm the ToggleBot. How can I assist you with your device or repair query today?</p>
              <span className="text-xs text-gray-500 mt-1 block">Just now</span>
            </div>
          </div>
          <div className="flex justify-end">
            <div className="bg-gradient-to-r from-purple-600 to-purple-700 text-white rounded-xl rounded-tr-none p-3 max-w-[80%]">
              <p className="text-sm">Do you offer screen replacement for the latest tablets?</p>
              <span className="text-xs opacity-75 mt-1 block text-right">Just now</span>
            </div>
          </div>
          <div className="flex items-start">
            <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center mr-2 flex-shrink-0">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-purple-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
            </div>
            <div className="bg-gray-100 rounded-xl rounded-tl-none p-3 max-w-[80%]">
              <p className="text-sm text-gray-800">Yes, we offer screen replacement for all major tablet brands. Would you like to know more about our pricing and warranty?</p>
              <span className="text-xs text-gray-500 mt-1 block">Just now</span>
            </div>
          </div>
        </div>
        <div className="p-4 border-t border-gray-100 bg-white">
          <div className="flex">
            <input
              type="text"
              placeholder="Type your message..."
              className="flex-1 border border-gray-300 rounded-l-full px-4 py-2 focus:outline-none focus:border-purple-500 transition shadow-inner text-sm"
            />
            <button className="bg-gradient-to-r from-purple-600 to-purple-700 text-white px-4 py-2 rounded-r-full hover:from-purple-700 hover:to-purple-800 transition duration-300">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path d="M10.894 2.553a1 1 0 00-1.788 0l-7 14a1 1 0 00.985 1.428 1 1 0 00.198.016l.169-.009 6.848-2.397V13a1 1 0 001.077-.996l.003-.104V10.14l6.848 2.397a1 1 0 001.183-.341 1 1 0 00-.012-1.025l-7-14z"/></svg>
            </button>
          </div>
        </div>
      </div>
    )}
  </>
);

export default ChatWidget;