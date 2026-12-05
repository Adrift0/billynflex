// src/components/Toast/Toast.jsx
import { useEffect, useState } from 'react';
import s from './Toast.module.css';

export function Toast({ message, show }) {
  return (
    <div className={`${s.toast} ${show ? s.show : ''}`} role="status" aria-live="polite">
      {message}
    </div>
  );
}

// Hook to manage toast state
export function useToast() {
  const [toast, setToast] = useState({ show: false, message: '' });

  const showToast = (message, duration = 2200) => {
    setToast({ show: true, message });
    setTimeout(() => setToast(t => ({ ...t, show: false })), duration);
  };

  return { toast, showToast };
}
