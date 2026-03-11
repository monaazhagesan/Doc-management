import React, { useState } from 'react';
import { Calendar, FileText, Landmark, ShieldCheck, Receipt, Briefcase } from 'lucide-react';
import { EventCard } from '../components/EventCard';
import { CategoryCard } from '../components/CategoryCard';
import { DocumentUpload } from '../components/DocumentUpload';
import { motion, AnimatePresence } from 'motion/react';

const upcomingEvents = [
  {
    title: "Due date for filing Income tax return",
    date: "30/11/2025",
    status: "Urgent" as const,
    color: "bg-red-500"
  },
  {
    title: "Due date for Q1 TDS filing",
    date: "31/03/2026",
    color: "bg-yellow-500"
  },
  {
    title: "Last date for Payment of advance tax 2nd Installment",
    date: "15/09/2025",
    color: "bg-yellow-500"
  }
];

const categories = [
  { icon: FileText, label: "IT Docs", color: "bg-blue-500" },
  { icon: Receipt, label: "GST Docs", color: "bg-emerald-500" },
  { icon: Landmark, label: "MCA Docs", color: "bg-purple-500" },
  { icon: Briefcase, label: "Audit Docs", color: "bg-orange-500" },
  { icon: ShieldCheck, label: "Compliance", color: "bg-pink-500" },
  { icon: Calendar, label: "Events", color: "bg-cyan-500" }
];

export function Dashboard() {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="space-y-6"
    >
      {/* Upcoming Events Section */}
      <section>
        <div className="flex items-center gap-2 mb-4">
          <Calendar className="text-blue-600" size={20} />
          <h2 className="text-lg font-bold text-gray-800">Upcoming Events</h2>
        </div>
        <div className="space-y-1">
          {upcomingEvents.map((event, index) => (
            <EventCard 
              key={index} 
              title={event.title}
              date={event.date}
              status={event.status as any}
              color={event.color}
            />
          ))}
        </div>
      </section>

      {/* Document Categories Section */}
      <section>
        <h2 className="text-lg font-bold text-gray-800 mb-4">Document Categories</h2>
        <div className="grid grid-cols-3 gap-3">
          {categories.map((cat, index) => (
            <CategoryCard 
              key={index} 
              icon={cat.icon}
              label={cat.label}
              color={cat.color}
              onClick={() => setSelectedCategory(cat.label)}
            />
          ))}
        </div>
      </section>

      <AnimatePresence>
        {selectedCategory && (
          <DocumentUpload 
            category={selectedCategory} 
            onClose={() => setSelectedCategory(null)} 
          />
        )}
      </AnimatePresence>
    </motion.div>
  );
}
