import React from 'react';

const Button = ({ children, variant = 'primary', className = '', onClick }) => {
  const baseStyles = "px-8 py-3 rounded-full font-bold transition-all duration-300 flex items-center gap-2 transform active:scale-95 shadow-lg";
  const variants = {
    primary: "bg-gradient-to-r from-teal-500 to-emerald-500 text-white hover:shadow-teal-500/50 hover:-translate-y-1",
    secondary: "bg-white text-slate-900 border border-slate-200 hover:border-teal-500 hover:text-teal-600",
    dark: "bg-slate-800 text-white hover:bg-slate-700 border border-slate-700",
    outline: "border-2 border-teal-400 text-teal-400 hover:bg-teal-400/10"
  };

  return (
    <button className={`${baseStyles} ${variants[variant]} ${className}`} onClick={onClick}>
      {children}
    </button>
  );
};

export default Button;