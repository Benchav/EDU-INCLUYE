import React, { useEffect, useRef, useState } from 'react';
import { FaCircleCheck, FaCircleXmark, FaCircleInfo } from 'react-icons/fa6';

export default function Toaster() {
  const [items, setItems] = useState([]);
  const timers = useRef(new Map());

  useEffect(() => {
    const onToast = (event) => {
      const toastItem = event.detail;
      setItems((prev) => [...prev.slice(-2), toastItem]);
      const timer = setTimeout(() => {
        setItems((prev) => prev.filter((item) => item.id !== toastItem.id));
        timers.current.delete(toastItem.id);
      }, 4200);
      timers.current.set(toastItem.id, timer);
    };
    window.addEventListener('edu:toast', onToast);
    const map = timers.current;
    return () => {
      window.removeEventListener('edu:toast', onToast);
      map.forEach((timer) => clearTimeout(timer));
      map.clear();
    };
  }, []);

  if (!items.length) return null;

  return (
    <div className="toaster" role="status" aria-live="polite">
      {items.map((item) => {
        const Icon =
          item.tone === 'success'
            ? FaCircleCheck
            : item.tone === 'error'
              ? FaCircleXmark
              : FaCircleInfo;
        return (
          <div key={item.id} className={`toast toast--${item.tone}`}>
            <Icon className="toast__icon" aria-hidden="true" />
            <div>
              <p className="toast__title">{item.message}</p>
              {item.description && <p className="toast__desc">{item.description}</p>}
            </div>
          </div>
        );
      })}
    </div>
  );
}
