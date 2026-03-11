import React from 'react';
import { Header } from './Header';
import { BottomNav } from './BottomNav';

export function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-gray-50 pb-20 font-sans">
      <Header />
      <main className="px-4 -mt-8 relative z-10">
        {children}
      </main>
      <BottomNav />
    </div>
  );
}
