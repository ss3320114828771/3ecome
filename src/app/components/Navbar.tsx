"use client";

import Link from 'next/link';
import { useState, useEffect } from 'react';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);

  // Effect to change navbar background on scroll for that modern "floating" feel
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-100 transition-all duration-500 px-6 py-4 ${
      isScrolled ? 'mt-0' : 'mt-4'
    }`}>
      <div className={`max-w-7xl mx-auto flex items-center justify-between px-8 py-4 transition-all duration-500 
        ${isScrolled 
          ? 'bg-white/80 backdrop-blur-2xl shadow-2xl rounded-full border border-white/20' 
          : 'bg-white/40 backdrop-blur-md rounded-[2.5rem] border border-white/10'
        }`}>
        
        {/* Logo with Poly-Colored Gradient */}
        <Link href="/" className="group flex items-center gap-2">
          <div className="w-10 h-10 bg-linear-to-tr from-blue-600 to-purple-600 rounded-xl flex items-center justify-center text-white font-black text-xl shadow-lg group-hover:rotate-12 transition-transform">
            S
          </div>
          <span className="text-2xl font-black tracking-tighter text-slate-900">
            SAJID<span className="text-blue-600">.</span>STORE
          </span>
        </Link>

        {/* Separated Links with Modern Hover States */}
        <div className="hidden md:flex items-center gap-8">
          {[
            { name: 'Home', path: '/' },
            { name: 'About', path: '/about' },
            { name: 'Suggestions', path: '/suggestions' },
            { name: 'Contact', path: '/contact' }
          ].map((link) => (
            <Link 
              key={link.name} 
              href={link.path} 
              className="text-sm font-bold uppercase tracking-widest text-slate-600 hover:text-blue-600 transition-colors relative group"
            >
              {link.name}
              <span className="absolute -bottom-1 left-0 w-0 h-1 bg-linear-to-r from-blue-600 to-purple-600 transition-all duration-300 group-hover:w-full rounded-full"></span>
            </Link>
          ))}
        </div>

        {/* Boxed Rounded Action Button */}
        <div className="flex items-center gap-4">
          <Link href="/login">
            <button className="bg-slate-900 text-white px-8 py-3 rounded-2xl font-bold text-sm uppercase tracking-tighter hover:bg-blue-600 hover:shadow-[0_10px_30px_rgba(37,99,235,0.3)] transition-all active:scale-95 shadow-xl">
              Login
            </button>
          </Link>
          
          {/* Mobile Menu Icon (Visual Only) */}
          <div className="md:hidden flex flex-col gap-1 cursor-pointer">
            <span className="w-6 h-1 bg-slate-900 rounded-full"></span>
            <span className="w-4 h-1 bg-blue-600 rounded-full"></span>
            <span className="w-6 h-1 bg-slate-900 rounded-full"></span>
          </div>
        </div>
      </div>
    </nav>
  );
}