import React from 'react';
import { Menu, Bell } from 'lucide-react';
import { Link } from 'react-router-dom';

export function Header() {
  return (
    <header className="bg-[#1e3a8a] text-white p-4 pb-12 rounded-b-[2.5rem] relative overflow-hidden">
      <div className="flex justify-between items-center mb-6">
        <button className="p-2 hover:bg-white/10 rounded-full transition-colors">
          <Menu size={24} />
        </button>
        <div className="text-center">
          <h1 className="text-lg font-bold leading-tight">Pores Fernando & Co</h1>
          <p className="text-xs opacity-80">Chartered Accountants</p>
        </div>
        <Link to="/notifications" className="p-2 hover:bg-white/10 rounded-full transition-colors relative">
          <Bell size={24} />
          <span className="absolute top-2 right-2 w-4 h-4 bg-red-500 text-[10px] flex items-center justify-center rounded-full border-2 border-[#1e3a8a]">
            3
          </span>
        </Link>
      </div>
      
      <div className="px-2">
        <h2 className="text-2xl font-bold mb-1">Mcube Traders</h2>
        <p className="text-sm opacity-80">Your Documents</p>
      </div>

      {/* Subtle background glow */}
      <div className="absolute top-[-50%] right-[-20%] w-64 h-64 bg-blue-400/20 blur-[80px] rounded-full pointer-events-none" />
    </header>
  );
}
