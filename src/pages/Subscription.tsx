import React from 'react';
import { CreditCard, CheckCircle2, Zap, Calendar, ArrowRight, Loader2 } from 'lucide-react';
import { motion } from 'motion/react';
import { cn } from '@/src/lib/utils';
import { createCheckoutSession } from '../services/stripe';

const planFeatures = [
  'Unlimited Document Storage',
  'Priority CA Consultation',
  'Real-time Compliance Alerts',
  'Annual Audit Support',
  'GST & IT Filing Assistance'
];

export function Subscription() {
  const [isLoading, setIsLoading] = React.useState(false);

  const handleRenew = async () => {
    setIsLoading(true);
    try {
      await createCheckoutSession();
    } catch (error) {
      alert('Failed to initiate payment. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-6 pt-4"
    >
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold text-gray-800">Subscription</h2>
      </div>

      {/* Active Plan Card */}
      <div className="bg-[#1e3a8a] text-white p-6 rounded-[2rem] relative overflow-hidden shadow-xl shadow-blue-200">
        <div className="relative z-10">
          <div className="flex justify-between items-start mb-4">
            <div>
              <span className="text-[10px] font-bold uppercase tracking-widest opacity-60">Active Plan</span>
              <h3 className="text-2xl font-bold">Premium Business</h3>
            </div>
            <div className="bg-white/20 p-2 rounded-xl backdrop-blur-md">
              <Zap size={24} className="text-yellow-400" />
            </div>
          </div>

          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <Calendar size={18} className="opacity-60" />
              <div>
                <p className="text-[10px] opacity-60 uppercase font-bold">Renewal Date</p>
                <p className="text-sm font-semibold">October 24, 2024</p>
              </div>
            </div>
            
            <div className="flex items-center gap-3">
              <CreditCard size={18} className="opacity-60" />
              <div>
                <p className="text-[10px] opacity-60 uppercase font-bold">Payment Method</p>
                <p className="text-sm font-semibold">•••• 4242</p>
              </div>
            </div>
          </div>

          <button 
            onClick={handleRenew}
            disabled={isLoading}
            className="w-full mt-6 bg-white text-blue-900 py-3 rounded-xl font-bold text-sm flex items-center justify-center gap-2 active:scale-95 transition-transform disabled:opacity-50 disabled:active:scale-100"
          >
            {isLoading ? (
              <Loader2 className="animate-spin" size={16} />
            ) : (
              <>
                Renew Subscription
                <ArrowRight size={16} />
              </>
            )}
          </button>
        </div>

        {/* Decorative circles */}
        <div className="absolute top-[-20%] right-[-10%] w-48 h-48 bg-blue-400/20 rounded-full blur-3xl" />
        <div className="absolute bottom-[-10%] left-[-5%] w-32 h-32 bg-indigo-400/20 rounded-full blur-2xl" />
      </div>

      {/* Plan Features */}
      <section className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
        <h3 className="text-sm font-bold text-gray-800 mb-4 uppercase tracking-wider">Plan Features</h3>
        <ul className="space-y-3">
          {planFeatures.map((feature, index) => (
            <li key={index} className="flex items-center gap-3 text-sm text-gray-600">
              <CheckCircle2 size={18} className="text-emerald-500 shrink-0" />
              {feature}
            </li>
          ))}
        </ul>
      </section>

      {/* Upgrade Option */}
      <div className="bg-orange-50 p-4 rounded-2xl border border-orange-100 flex items-center justify-between">
        <div>
          <h4 className="text-sm font-bold text-orange-800">Need more power?</h4>
          <p className="text-xs text-orange-600 mt-0.5">Upgrade to Enterprise plan</p>
        </div>
        <button className="bg-orange-500 text-white px-4 py-2 rounded-lg text-xs font-bold shadow-md shadow-orange-200">
          View Plans
        </button>
      </div>
    </motion.div>
  );
}
