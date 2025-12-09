import React from 'react';

export default function Background() {
  return (
    <div className="fixed inset-0 z-[-1] overflow-hidden bg-slate-50 pointer-events-none">
      {/* 1. The Grid Pattern */}
      <div 
        className="absolute inset-0 opacity-[0.4]" 
        style={{
          backgroundImage: `radial-gradient(#cbd5e1 1px, transparent 1px)`,
          backgroundSize: '40px 40px'
        }}
      ></div>

      {/* 2. Floating Orb 1 (Top Left - Teal) */}
      <div className="absolute -top-[10%] -left-[10%] w-[50vw] h-[50vw] bg-teal-400/20 rounded-full blur-[80px] animate-blob mix-blend-multiply"></div>

      {/* 3. Floating Orb 2 (Top Right - Blue) */}
      <div className="absolute top-[10%] -right-[10%] w-[50vw] h-[50vw] bg-blue-400/20 rounded-full blur-[80px] animate-blob animation-delay-2000 mix-blend-multiply"></div>

      {/* 4. Floating Orb 3 (Bottom Center - Purple/Soft) */}
      <div className="absolute -bottom-[20%] left-[20%] w-[60vw] h-[60vw] bg-purple-300/20 rounded-full blur-[100px] animate-blob animation-delay-4000 mix-blend-multiply"></div>
    </div>
  );
}