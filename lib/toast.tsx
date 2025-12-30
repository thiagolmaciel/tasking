'use client';

import { useState, useCallback, useEffect } from 'react';
import { Win95Alert } from '@/components/ui/win95-alert';

let toastState: { message: string; type: 'success' | 'error' | 'info'; isOpen: boolean } = {
  message: '',
  type: 'info',
  isOpen: false,
};

let listeners: Array<() => void> = [];

function notify() {
  listeners.forEach(listener => listener());
}

export function toast(message: string, type: 'success' | 'error' | 'info' = 'info') {
  toastState = { message, type, isOpen: true };
  notify();
}

toast.success = (message: string) => toast(message, 'success');
toast.error = (message: string) => toast(message, 'error');
toast.info = (message: string) => toast(message, 'info');

export function ToastProvider() {
  const [state, setState] = useState(toastState);

  const handleClose = useCallback(() => {
    toastState = { ...toastState, isOpen: false };
    notify();
  }, []);

  useEffect(() => {
    const listener = () => setState({ ...toastState });
    listeners.push(listener);
    return () => {
      listeners = listeners.filter(l => l !== listener);
    };
  }, []);

  return (
    <Win95Alert
      message={state.message}
      type={state.type}
      isOpen={state.isOpen}
      onClose={handleClose}
    />
  );
}

