import React from 'react';
import { Bell, FileUp, Clock, CheckCircle2, AlertCircle } from 'lucide-react';
import { motion } from 'motion/react';
import { cn } from '@/src/lib/utils';

const mockNotifications = [
  {
    id: 1,
    title: 'New Document Uploaded',
    message: 'Your GST return for February has been uploaded by the CA.',
    time: '2 hours ago',
    type: 'upload',
    icon: FileUp,
    color: 'text-blue-600 bg-blue-50'
  },
  {
    id: 2,
    title: 'Deadline Reminder',
    message: 'Income tax filing deadline is approaching in 5 days.',
    time: '5 hours ago',
    type: 'deadline',
    icon: Clock,
    color: 'text-orange-600 bg-orange-50'
  },
  {
    id: 3,
    title: 'Task Completed',
    message: 'The audit for Mcube Traders has been successfully completed.',
    time: 'Yesterday',
    type: 'completion',
    icon: CheckCircle2,
    color: 'text-emerald-600 bg-emerald-50'
  },
  {
    id: 4,
    title: 'Appointment Confirmed',
    message: 'Your consultation with Mr. Pores is confirmed for tomorrow at 10 AM.',
    time: 'Yesterday',
    type: 'appointment',
    icon: CheckCircle2,
    color: 'text-purple-600 bg-purple-50'
  }
];

export function Notifications() {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-6 pt-4"
    >
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold text-gray-800">Notifications</h2>
        <button className="text-xs font-bold text-blue-600">Mark all as read</button>
      </div>

      <div className="space-y-4">
        {mockNotifications.map((notif) => (
          <div key={notif.id} className="bg-white p-4 rounded-2xl border border-gray-100 shadow-sm flex gap-4">
            <div className={cn("p-3 rounded-xl h-fit", notif.color)}>
              <notif.icon size={20} />
            </div>
            <div className="flex-1">
              <div className="flex justify-between items-start mb-1">
                <h3 className="text-sm font-bold text-gray-800">{notif.title}</h3>
                <span className="text-[10px] text-gray-400">{notif.time}</span>
              </div>
              <p className="text-xs text-gray-500 leading-relaxed">{notif.message}</p>
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  );
}
