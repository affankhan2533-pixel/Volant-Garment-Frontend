'use client';
/**
 * Simple toast notification using browser's built-in alert as fallback.
 * In production, replace with a proper toast library like react-hot-toast.
 */

// Simple event-based toast system
const listeners = new Set();

export function toast(message, type = 'info') {
  listeners.forEach((fn) => fn({ message, type, id: Date.now() }));
}

export function useToastListener(callback) {
  if (typeof window !== 'undefined') {
    listeners.add(callback);
    return () => listeners.delete(callback);
  }
  return () => {};
}
