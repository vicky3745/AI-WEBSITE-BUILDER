import React from 'react';
import { Outlet, Link } from 'react-router-dom';

export default function Layout() {
  return (
    <div className="flex flex-col min-h-screen font-sans text-gray-800">
      <header className="py-6 border-b">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="relative z-50 flex justify-between items-center">
            <div className="flex items-center md:gap-x-12">
              <Link to="/" aria-label="Home" className="flex items-center">
                <svg className="h-10 w-auto" viewBox="0 0 180 40" fill="none">
                  <rect x="0" y="8" width="24" height="24" rx="4" fill="#000000"/>
                  <path d="M8 20L12 24L20 16" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  <text x="32" y="26" fontFamily="Poppins" fontSize="20" fontWeight="700" fill="#000000">ChurnPredict</text>
                </svg>
              </Link>
            </div>
            <div className="flex items-center gap-x-5 md:gap-x-8">
              <Link to="/" className="inline-block rounded-lg px-2 py-1 text-sm text-gray-700 hover:bg-gray-100 hover:text-gray-900">Home</Link>
              <Link to="/about" className="inline-block rounded-lg px-2 py-1 text-sm text-gray-700 hover:bg-gray-100 hover:text-gray-900">About</Link>
              <Link to="/contact" className="inline-block rounded-lg px-2 py-1 text-sm text-gray-700 hover:bg-gray-100 hover:text-gray-900">Contact</Link>
            </div>
          </nav>
        </div>
      </header>

      <Outlet />

      <footer className="bg-white border-t">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="py-8 text-center text-sm text-gray-500">
            Copyright &copy; {new Date().getFullYear()} ChurnPredict. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}
