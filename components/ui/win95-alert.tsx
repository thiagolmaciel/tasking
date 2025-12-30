'use client';

import { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { FaExclamationCircle, FaInfoCircle, FaTimesCircle } from 'react-icons/fa';

interface Win95AlertProps {
  message: string;
  type?: 'success' | 'error' | 'info';
  isOpen: boolean;
  onClose: () => void;
  duration?: number;
}

export function Win95Alert({ message, type = 'info', isOpen, onClose, duration = 3000 }: Win95AlertProps) {
  useEffect(() => {
    if (isOpen && duration > 0) {
      const timer = setTimeout(() => {
        onClose();
      }, duration);
      return () => clearTimeout(timer);
    }
  }, [isOpen, duration, onClose]);

  if (!isOpen) return null;

  const getIcon = () => {
    switch (type) {
      case 'error':
        return <FaTimesCircle size={32} />;
      case 'success':
        return <FaInfoCircle size={32} />;
      default:
        return <FaInfoCircle size={32} />;
    }
  };

  const getIconColor = () => {
    switch (type) {
      case 'error':
        return '#ff0000';
      case 'success':
        return '#000080';
      default:
        return '#000080';
    }
  };

  const alertContent = (
    <div className="win95-alert-window">
      <div className="win95-alert-titlebar">
        <span className="win95-alert-title">Alert</span>
        <button className="win95-alert-close" onClick={onClose}>✕</button>
      </div>
      <div className="win95-alert-body">
        <div className="win95-alert-icon" style={{ color: getIconColor() }}>
          {getIcon()}
        </div>
        <div className="win95-alert-message">{message}</div>
      </div>
    </div>
  );

  if (typeof window !== 'undefined') {
    return createPortal(alertContent, document.body);
  }
  return null;
}

