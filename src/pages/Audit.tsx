import React from 'react';
import { ShieldCheck, Search, FileCheck, AlertTriangle } from 'lucide-react';
import { motion } from 'motion/react';

export function Audit() {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-6 pt-4"
    >
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold text-gray-800">Audit & Compliance</h2>
      </div>

      <div className="bg-white p-8 rounded-3xl border border-dashed border-gray-200 flex flex-col items-center text-center">
        <div className="w-16 h-16 bg-blue-50 rounded-2xl flex items-center justify-center text-blue-600 mb-4">
          <ShieldCheck size={32} />
        </div>
        <h3 className="text-lg font-bold text-gray-800">Audit Ready</h3>
        <p className="text-sm text-gray-500 mt-2 max-w-[200px]">
          All your documents are verified and ready for the upcoming audit cycle.
        </p>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div className="bg-white p-4 rounded-2xl border border-gray-100 shadow-sm">
          <AlertTriangle className="text-orange-500 mb-2" size={20} />
          <h4 className="text-xs font-bold text-gray-800">Pending Actions</h4>
          <p className="text-xl font-bold text-gray-900 mt-1">02</p>
        </div>
        <div className="bg-white p-4 rounded-2xl border border-gray-100 shadow-sm">
          <FileCheck className="text-emerald-500 mb-2" size={20} />
          <h4 className="text-xs font-bold text-gray-800">Verified Docs</h4>
          <p className="text-xl font-bold text-gray-900 mt-1">48</p>
        </div>
      </div>
    </motion.div>
  );
}
