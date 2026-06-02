'use client';
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, CheckCircle, AlertCircle, Info } from 'lucide-react';
import { useToastListener } from '../../hooks/useToast.js';

const icons = {
  success: <CheckCircle size={16} className="text-green-500" />,
  error:   <AlertCircle size={16} className="text-red-500" />,
  info:    <Info size={16} className="text-[#C8A96B]" />,
};

export default function ToastContainer() {
  const [toasts, setToasts] = useState([]);

  useEffect(() => {
    const remove = useToastListener((toast) => {
      setToasts((prev) => [...prev, toast]);
      setTimeout(() => {
        setToasts((prev) => prev.filter((t) => t.id !== toast.id));
      }, 3500);
    });
    return remove;
  }, []);

  return (
    <div className="fixed bottom-6 right-6 z-[9998] flex flex-col gap-2 pointer-events-none">
      <AnimatePresence>
        {toasts.map((t) => (
          <motion.div
            key={t.id}
            initial={{ opacity: 0, x: 60, scale: 0.95 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: 60, scale: 0.95 }}
            transition={{ duration: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="pointer-events-auto flex items-center gap-3 bg-[#F8F5F0] dark:bg-[#1A1A1A] border border-[#E5E2DC] dark:border-[#2A2A2A] shadow-xl px-4 py-3 min-w-[260px] max-w-sm"
          >
            {icons[t.type] || icons.info}
            <p className="text-sm flex-1 text-[#0F0F0F] dark:text-[#F8F5F0]">{t.message}</p>
            <button
              onClick={() => setToasts((prev) => prev.filter((x) => x.id !== t.id))}
              className="text-[#9E9B95] hover:text-[#0F0F0F] dark:hover:text-[#F8F5F0] transition-colors"
            >
              <X size={14} />
            </button>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
