"use client";

import Link from "next/link";
import { useRef, type ComponentProps, type MouseEvent } from "react";
import { useTransition } from "./TransitionProvider";

type Props = ComponentProps<typeof Link> & {
  href: string;
  /** Text shown on the transition curtain. */
  label?: string;
  /** Morph a descendant marked with data-morph={id} into the matching MorphTarget. */
  morphId?: string;
};

/** A real <a> that progressively enhances into an animated transition. */
export default function TransitionLink({ href, label, morphId, onClick, children, ...rest }: Props) {
  const { navigate } = useTransition();
  const ref = useRef<HTMLAnchorElement>(null);

  const handle = (e: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(e);
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    if (/^(https?:|mailto:|tel:)/.test(href)) return;
    e.preventDefault();
    const morphEl = morphId ? ref.current?.querySelector<HTMLElement>(`[data-morph="${morphId}"]`) : null;
    navigate(href, { label, morph: morphEl && morphId ? { id: morphId, el: morphEl } : undefined });
  };

  return (
    <Link ref={ref} href={href} onClick={handle} {...rest}>
      {children}
    </Link>
  );
}
