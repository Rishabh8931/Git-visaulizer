// Tiny event-based toast bus so any component can trigger a toast
// without prop drilling. The <Toaster /> component listens for these events.
const TOAST_EVENT = "git-viz-toast";

export function showToast(message, type = "info") {
  if (typeof window === "undefined") return;
  window.dispatchEvent(
    new CustomEvent(TOAST_EVENT, { detail: { message, type, id: Date.now() + Math.random() } })
  );
}

export { TOAST_EVENT };
