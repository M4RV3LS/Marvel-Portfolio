import type { ReactNode } from "react";
import { useInView } from "../hooks/useInView";

interface Props {
  id?: string;
  children: ReactNode;
  dark?: boolean;
  className?: string;
}

export default function Section({ id, children, dark, className = "" }: Props) {
  const [ref, visible] = useInView<HTMLElement>(0.08);

  return (
    <section
      id={id}
      ref={ref}
      className={`w-full px-6 py-20 sm:px-8 md:py-28 lg:py-32 ${
        dark ? "bg-deep-black text-light-bg" : "bg-light-bg text-deep-black"
      } ${className}`}
    >
      <div
        className={`stagger-children mx-auto w-full max-w-[1200px] fade-in-up ${
          visible ? "visible" : ""
        }`}
      >
        {children}
      </div>
    </section>
  );
}
