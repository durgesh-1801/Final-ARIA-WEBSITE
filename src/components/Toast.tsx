import React, { useEffect, useRef, useState } from 'react';

interface ToastProps {
  message: string;
  duration?: number;
  onClose: () => void;
}

/** Lightweight, accessible toast notification. Auto-dismisses after `duration` ms. */
export const Toast: React.FC<ToastProps> = ({ message, duration = 3000, onClose }) => {
  const [visible, setVisible] = useState(true);
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;

  useEffect(() => {
    let closeTimer: number | undefined;
    const hideTimer = window.setTimeout(() => {
      setVisible(false);
      closeTimer = window.setTimeout(() => onCloseRef.current(), 300);
    }, duration);

    return () => {
      window.clearTimeout(hideTimer);
      if (closeTimer) window.clearTimeout(closeTimer);
    };
  }, [duration, message]);

  const handleDismiss = () => {
    setVisible(false);
    window.setTimeout(() => onCloseRef.current(), 250);
  };

  return (
    <div
      role="status"
      aria-live="polite"
      aria-atomic="true"
      className={`fixed bottom-6 left-1/2 -translate-x-1/2 z-[200] flex items-center gap-2 max-w-[calc(100vw-2rem)]
        bg-[#1D1819] border border-[#5C1A24]/60 text-[#F2EDE9]
        pl-4 pr-1.5 py-1.5 rounded-full shadow-[0_14px_34px_rgba(0,0,0,0.5)]
        transition-all duration-300 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
    >
      <span className="material-symbols-outlined filled text-[#FFB2B8] text-[20px] shrink-0" aria-hidden="true">check_circle</span>
      <span className="font-heading font-medium text-[14px] leading-snug">{message}</span>
      <button
        type="button"
        onClick={handleDismiss}
        aria-label="Dismiss notification"
        className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-full text-[#D8D3D0] hover:text-[#F2EDE9] hover:bg-[#5C1A24]/30 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFB2B8] shrink-0"
      >
        <span className="material-symbols-outlined text-[18px]" aria-hidden="true">close</span>
      </button>
    </div>
  );
};
