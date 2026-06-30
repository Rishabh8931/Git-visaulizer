import { useEffect, useState, useCallback } from "react";
import styled from "styled-components";
import { TOAST_EVENT } from "../../utils/toast";

const ToastContainer = styled.div`
  position: fixed;
  bottom: 1.5rem;
  left: 50%;
  transform: translateX(-50%);
  z-index: 1000;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.5rem;
  pointer-events: none;
`;

const ToastItem = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  background: ${(props) => props.theme.surface};
  color: ${(props) => props.theme.text};
  border: 1px solid ${(props) => props.theme.border};
  border-left: 3px solid
    ${(props) =>
      props.$type === "success"
        ? props.theme.success
        : props.$type === "error"
        ? props.theme.accent
        : props.theme.primary};
  padding: 0.6rem 1rem;
  border-radius: 0.6rem;
  font-size: 0.85rem;
  font-weight: 500;
  box-shadow: 0 10px 25px -5px rgb(0 0 0 / 0.35);
  pointer-events: auto;
  animation: toastIn 0.25s ease-out;

  svg {
    width: 16px;
    height: 16px;
    flex-shrink: 0;
    color: ${(props) =>
      props.$type === "success"
        ? props.theme.success
        : props.$type === "error"
        ? props.theme.accent
        : props.theme.primary};
  }

  @keyframes toastIn {
    from {
      opacity: 0;
      transform: translateY(12px) scale(0.97);
    }
    to {
      opacity: 1;
      transform: translateY(0) scale(1);
    }
  }
`;

function ToastIcon({ type }) {
  if (type === "success") {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="20 6 9 17 4 12" />
      </svg>
    );
  }
  if (type === "error") {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10" />
        <line x1="12" y1="8" x2="12" y2="12" />
        <line x1="12" y1="16" x2="12.01" y2="16" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
      <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
    </svg>
  );
}

function Toaster() {
  const [toasts, setToasts] = useState([]);

  const remove = useCallback((id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  useEffect(() => {
    const handler = (e) => {
      const toast = e.detail;
      setToasts((prev) => [...prev, toast]);
      setTimeout(() => remove(toast.id), 2400);
    };
    window.addEventListener(TOAST_EVENT, handler);
    return () => window.removeEventListener(TOAST_EVENT, handler);
  }, [remove]);

  return (
    <ToastContainer aria-live="polite" aria-atomic="true">
      {toasts.map((t) => (
        <ToastItem key={t.id} $type={t.type} role="status">
          <ToastIcon type={t.type} />
          {t.message}
        </ToastItem>
      ))}
    </ToastContainer>
  );
}

export default Toaster;
