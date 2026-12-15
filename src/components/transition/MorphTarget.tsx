"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { useTransition } from "./TransitionProvider";

/** Destination of a shared-element morph. Renders normally when no morph is pending. */
export default function MorphTarget({ id, className, children }: { id: string; className?: string; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const { registerTarget } = useTransition();
  useEffect(() => {
    if (ref.current) registerTarget(id, ref.current);
  }, [id, registerTarget]);
  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
