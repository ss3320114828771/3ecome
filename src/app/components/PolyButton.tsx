import React from 'react';

// Defining types for TypeScript safety
interface PolyButtonProps {
  text: string;
  variant: 'blue' | 'purple' | 'green' | 'rose' | 'orange' | 'dark';
  onClick?: () => void;
}

export default function PolyButton({ text, variant, onClick }: PolyButtonProps) {
  // Mapping variants to stunning poly-colored gradients and matching shadows
  const themes = {
    blue: "from-blue-600 via-blue-500 to-cyan-400 shadow-blue-200 hover:shadow-blue-400/50",
    purple: "from-purple-600 via-indigo-600 to-purple-400 shadow-purple-200 hover:shadow-purple-400/50",
    green: "from-emerald-600 via-teal-500 to-green-400 shadow-emerald-200 hover:shadow-emerald-400/50",
    rose: "from-rose-600 via-pink-500 to-rose-400 shadow-rose-200 hover:shadow-rose-400/50",
    orange: "from-orange-500 via-amber-500 to-yellow-400 shadow-orange-200 hover:shadow-orange-400/50",
    dark: "from-slate-900 via-slate-800 to-slate-900 shadow-gray-300 hover:shadow-gray-400/50"
  };

  return (
    <button 
      onClick={onClick}
      className={`
        relative overflow-hidden group
        px-10 py-4 m-2 
        rounded-[1.25rem] 
        font-black text-white uppercase tracking-tighter
        bg-linear-to-br ${themes[variant]}
        shadow-[0_15px_30px_-5px_rgba(0,0,0,0.1)] 
        transition-all duration-300 ease-out
        hover:-translate-y-1.5 hover:scale-[1.03]
        active:scale-95 active:translate-y-0
        border-b-4 border-black/20
        flex items-center justify-center
      `}
    >
      {/* Glossy Overlay Effect */}
      <span className="absolute inset-0 w-full h-full bg-linear-to-t from-white/0 to-white/20 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
      
      <span className="relative z-10">
        {text}
      </span>
    </button>
  );
}