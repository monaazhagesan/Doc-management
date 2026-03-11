import React from 'react';
import { cn } from '@/src/lib/utils';

interface EventCardProps {
  title: string;
  date: string;
  status?: 'Urgent' | 'Pending' | 'Completed';
  color: string;
  [key: string]: any;
}

export function EventCard({ title, date, status, color }: EventCardProps) {
  return (
    <div className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100 flex gap-3 items-start mb-3">
      <div className={cn("w-2 h-2 rounded-full mt-2 shrink-0", color)} />
      <div className="flex-1">
        <div className="flex justify-between items-start gap-2">
          <h3 className="text-sm font-semibold text-gray-800 leading-tight">{title}</h3>
          {status && (
            <span className={cn(
              "text-[10px] px-2 py-0.5 rounded-full font-bold uppercase tracking-wider",
              status === 'Urgent' ? "bg-red-100 text-red-600" : "bg-orange-100 text-orange-600"
            )}>
              {status}
            </span>
          )}
        </div>
        <p className="text-xs text-gray-400 mt-1">{date}</p>
      </div>
    </div>
  );
}
