import React from 'react';

export default function Newsletter() {
  return (
    <div className="py-12 border-t border-gray-100">
      <div className="container mx-auto px-4 text-center">
        <h3 className="text-xl font-bold mb-4">Join Our Newsletter</h3>
        <p className="text-gray-600 mb-6">Get exclusive access to new collections and special offers.</p>
        <div className="max-w-md mx-auto flex gap-4">
          <input 
            type="email" 
            placeholder="Enter your email" 
            className="flex-1 px-4 py-2 border border-gray-300 focus:outline-none focus:border-black"
          />
          <button className="px-6 py-2 bg-black text-white font-medium hover:bg-gray-800 transition-colors">
            Subscribe
          </button>
        </div>
      </div>
    </div>
  );
}

