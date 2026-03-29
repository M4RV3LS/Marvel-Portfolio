import { useCallback, useEffect, useRef, useState } from "react";

interface TypewriterOptions {
  strings: string[];
  typeSpeed?: number;
  deleteSpeed?: number;
  pauseDuration?: number;
}

export function useTypewriter({
  strings,
  typeSpeed = 60,
  deleteSpeed = 35,
  pauseDuration = 2000,
}: TypewriterOptions) {
  const [text, setText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const idx = useRef(0);
  const timeout = useRef<ReturnType<typeof setTimeout>>();

  const tick = useCallback(() => {
    const current = strings[idx.current];

    if (!isDeleting) {
      // Typing
      setText(current.slice(0, text.length + 1));
      if (text.length + 1 === current.length) {
        // Finished typing — pause then start deleting
        timeout.current = setTimeout(() => setIsDeleting(true), pauseDuration);
        return;
      }
      timeout.current = setTimeout(tick, typeSpeed);
    } else {
      // Deleting
      setText(current.slice(0, text.length - 1));
      if (text.length - 1 === 0) {
        setIsDeleting(false);
        idx.current = (idx.current + 1) % strings.length;
      }
      timeout.current = setTimeout(tick, deleteSpeed);
    }
  }, [text, isDeleting, strings, typeSpeed, deleteSpeed, pauseDuration]);

  useEffect(() => {
    timeout.current = setTimeout(tick, isDeleting ? deleteSpeed : typeSpeed);
    return () => clearTimeout(timeout.current);
  }, [tick, isDeleting, deleteSpeed, typeSpeed]);

  return text;
}
