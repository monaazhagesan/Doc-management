import React from 'react';
import { LucideIcon } from 'lucide-react';
import { cn } from '@/src/lib/utils';

interface CategoryCardProps {
  icon: LucideIcon;
  label: string;
  color: string;
  onClick?: () => void;
  [key: string]: any;
}

export function CategoryCard({ icon: Icon, label, color, onClick }: CategoryCardProps) {
  return (
    <button 
      onClick={onClick}
      className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100 flex flex-col items-center justify-center gap-3 transition-transform active:scale-95"
    >
      <div className={cn("p-3 rounded-xl", color)}>
        <Icon size={24} className="text-white" />
      </div>
      <span className="text-xs font-bold text-gray-700 whitespace-nowrap">{label}</span>
    </button>
  );
}
