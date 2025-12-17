import React from "react";

interface LogoProps {
  className?: string;
}

export const Logo: React.FC<LogoProps> = ({ className = "w-10 h-10" }) => {
  return (
    <div className={`${className} relative flex items-center justify-center rounded-xl overflow-hidden shadow-[0_0_20px_rgba(255,230,0,0.3)] bg-black/20 border border-white/10`}>
      <img 
        src="/logo.png" 
        alt="AURA Logo" 
        className="w-full h-full object-cover"
      />
    </div>
  );
};