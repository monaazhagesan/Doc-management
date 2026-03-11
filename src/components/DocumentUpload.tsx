import React, { useState, useRef } from 'react';
import { Upload, X, File, Loader2, CheckCircle2 } from 'lucide-react';
import { motion } from 'motion/react';
import { cn } from '@/src/lib/utils';

interface DocumentUploadProps {
  category: string;
  onClose: () => void;
}

export function DocumentUpload({ category, onClose }: DocumentUploadProps) {
  const [file, setFile] = useState<File | null>(null);
  const [uploading, setUploading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [success, setSuccess] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
    }
  };

  const handleUpload = async () => {
    if (!file) return;

    setUploading(true);
    
    // Mock upload progress
    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        return prev + 10;
      });
    }, 200);

    // Simulate server delay
    setTimeout(async () => {
      try {
        // In a real app without Firebase, you'd post to your own /api/upload endpoint
        // For now, we'll just simulate success
        setSuccess(true);
        setUploading(false);
        setTimeout(() => {
          onClose();
        }, 2000);
      } catch (error) {
        console.error('Upload error:', error);
        setUploading(false);
        alert('Upload failed. Please try again.');
      }
    }, 2500);
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[100] flex items-end sm:items-center justify-center p-4"
      onClick={onClose}
    >
      <motion.div 
        initial={{ y: "100%" }}
        animate={{ y: 0 }}
        exit={{ y: "100%" }}
        className="bg-white w-full max-w-md rounded-t-[2rem] sm:rounded-[2rem] p-6 space-y-6"
        onClick={e => e.stopPropagation()}
      >
        <div className="flex justify-between items-center">
          <div>
            <h3 className="text-xl font-bold text-gray-800">Upload {category}</h3>
            <p className="text-xs text-gray-500">Max file size: 5MB</p>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
            <X size={20} />
          </button>
        </div>

        {!file ? (
          <div 
            onClick={() => fileInputRef.current?.click()}
            className="border-2 border-dashed border-gray-200 rounded-2xl p-10 flex flex-col items-center justify-center gap-4 cursor-pointer hover:border-blue-400 hover:bg-blue-50 transition-all"
          >
            <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center text-blue-600">
              <Upload size={24} />
            </div>
            <div className="text-center">
              <p className="text-sm font-bold text-gray-700">Tap to select file</p>
              <p className="text-xs text-gray-400 mt-1">PDF, JPG, PNG supported</p>
            </div>
            <input 
              type="file" 
              ref={fileInputRef} 
              className="hidden" 
              onChange={handleFileChange}
              accept=".pdf,.jpg,.jpeg,.png"
            />
          </div>
        ) : (
          <div className="bg-gray-50 p-4 rounded-2xl border border-gray-100 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center text-blue-600 shadow-sm">
                <File size={20} />
              </div>
              <div className="max-w-[200px]">
                <p className="text-sm font-bold text-gray-800 truncate">{file.name}</p>
                <p className="text-[10px] text-gray-400">{(file.size / 1024 / 1024).toFixed(2)} MB</p>
              </div>
            </div>
            {!uploading && !success && (
              <button onClick={() => setFile(null)} className="text-red-500 p-2">
                <X size={18} />
              </button>
            )}
          </div>
        )}

        {uploading && (
          <div className="space-y-2">
            <div className="flex justify-between text-[10px] font-bold text-gray-500 uppercase">
              <span>Uploading...</span>
              <span>{Math.round(progress)}%</span>
            </div>
            <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
              <div 
                className="h-full bg-blue-600 transition-all duration-300" 
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        )}

        {success && (
          <div className="flex flex-col items-center gap-2 py-4 text-emerald-600">
            <CheckCircle2 size={48} className="animate-bounce" />
            <p className="font-bold">Upload Successful!</p>
          </div>
        )}

        {!success && (
          <button 
            disabled={!file || uploading}
            onClick={handleUpload}
            className="w-full bg-blue-600 text-white py-4 rounded-2xl font-bold shadow-lg shadow-blue-200 active:scale-95 transition-transform disabled:opacity-50 disabled:active:scale-100 flex items-center justify-center gap-2"
          >
            {uploading ? (
              <>
                <Loader2 className="animate-spin" size={20} />
                Uploading...
              </>
            ) : (
              'Start Upload'
            )}
          </button>
        )}
      </motion.div>
    </motion.div>
  );
}
