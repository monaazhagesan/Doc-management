import React, { useState, useEffect } from 'react';
import { Plus, Clock, CheckCircle2, AlertCircle, Calendar, FileCheck, HelpCircle, UserCheck, Loader2 } from 'lucide-react';
import { motion } from 'motion/react';
import { cn } from '@/src/lib/utils';

const requestTypes = [
  { id: 'appointment', label: 'Appointment', icon: Calendar, color: 'text-blue-600 bg-blue-50' },
  { id: 'cert', label: 'Certification', icon: FileCheck, color: 'text-emerald-600 bg-emerald-50' },
  { id: 'reissue', label: 'Doc Reissue', icon: HelpCircle, color: 'text-purple-600 bg-purple-50' },
  { id: 'consult', label: 'Consultation', icon: UserCheck, color: 'text-orange-600 bg-orange-50' },
];

interface Request {
  id: number;
  type: string;
  title: string;
  status: string;
  date: string;
}

export function Requests() {
  const [requests, setRequests] = useState<Request[]>([]);
  const [loading, setLoading] = useState(true);
  const [showNewRequest, setShowNewRequest] = useState(false);

  useEffect(() => {
    fetch('/api/requests')
      .then(res => res.json())
      .then(data => {
        setRequests(data);
        setLoading(false);
      })
      .catch(err => {
        console.error('Failed to fetch requests:', err);
        setLoading(false);
      });
  }, []);

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-6 pt-4"
    >
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold text-gray-800">Service Requests</h2>
        <button 
          onClick={() => setShowNewRequest(true)}
          className="bg-blue-600 text-white p-2 rounded-xl shadow-lg shadow-blue-200 active:scale-95 transition-transform"
        >
          <Plus size={20} />
        </button>
      </div>

      {/* Request Categories */}
      <div className="grid grid-cols-2 gap-3">
        {requestTypes.map((type) => (
          <button 
            key={type.id}
            className="bg-white p-4 rounded-2xl border border-gray-100 shadow-sm flex flex-col items-start gap-3 text-left hover:border-blue-200 transition-colors"
          >
            <div className={cn("p-2 rounded-lg", type.color)}>
              <type.icon size={20} />
            </div>
            <span className="text-xs font-bold text-gray-700">{type.label}</span>
          </button>
        ))}
      </div>

      {/* Recent Requests */}
      <section className="space-y-3">
        <h3 className="text-sm font-bold text-gray-500 uppercase tracking-wider">Recent Activity</h3>
        {loading ? (
          <div className="flex justify-center py-10">
            <Loader2 className="animate-spin text-blue-600" size={32} />
          </div>
        ) : (
          <div className="space-y-3">
            {requests.map((req) => {
              const typeInfo = requestTypes.find(t => t.label === req.type) || requestTypes[0];
              const Icon = typeInfo.icon;
              
              return (
                <div key={req.id} className="bg-white p-4 rounded-2xl border border-gray-100 shadow-sm flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-gray-50 rounded-xl flex items-center justify-center text-gray-400">
                      <Icon size={20} />
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-gray-800">{req.title}</h4>
                      <p className="text-[10px] text-gray-400 mt-0.5">{req.type} • {req.date}</p>
                    </div>
                  </div>
                  <div className={cn(
                    "flex items-center gap-1 text-[10px] font-bold px-2 py-1 rounded-full",
                    req.status === 'Confirmed' ? "bg-emerald-100 text-emerald-600" :
                    req.status === 'Pending' ? "bg-orange-100 text-orange-600" :
                    "bg-blue-100 text-blue-600"
                  )}>
                    {req.status === 'Confirmed' && <CheckCircle2 size={12} />}
                    {req.status === 'Pending' && <Clock size={12} />}
                    {req.status === 'Completed' && <CheckCircle2 size={12} />}
                    {req.status}
                  </div>
                </div>
              );
            })}
            {requests.length === 0 && (
              <div className="text-center py-10 text-gray-400 text-sm">No requests found.</div>
            )}
          </div>
        )}
      </section>
    </motion.div>
  );
}
