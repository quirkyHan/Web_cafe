import { useRef, useState } from "react";

export default function useToast() {
  const [toast, setToast] = useState("");
  const timer = useRef(null);

  function showToast(message) {
    clearTimeout(timer.current);
    setToast(message);
    timer.current = setTimeout(() => setToast(""), 4000);
  }

  return { toast, showToast };
}
