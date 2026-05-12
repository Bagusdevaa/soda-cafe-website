'use client';

import {
  type CSSProperties,
  type MouseEvent,
  type ReactNode,
  forwardRef,
  useRef,
} from 'react';

type AnchorProps = React.AnchorHTMLAttributes<HTMLAnchorElement>;

interface MagneticButtonProps extends AnchorProps {
  children: ReactNode;
  strength?: number;
  className?: string;
  style?: CSSProperties;
}

export const MagneticButton = forwardRef<HTMLAnchorElement, MagneticButtonProps>(
  function MagneticButton(
    { children, strength = 0.32, className = '', style, ...rest },
    forwardedRef,
  ) {
    const ref = useRef<HTMLAnchorElement | null>(null);
    const inner = useRef<HTMLSpanElement | null>(null);

    function setRef(node: HTMLAnchorElement | null) {
      ref.current = node;
      if (typeof forwardedRef === 'function') forwardedRef(node);
      else if (forwardedRef) forwardedRef.current = node;
    }

    function onMove(e: MouseEvent<HTMLAnchorElement>) {
      const el = ref.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const mx = e.clientX - (r.left + r.width / 2);
      const my = e.clientY - (r.top + r.height / 2);
      el.style.transform = `translate(${mx * strength}px, ${my * strength}px)`;
      if (inner.current) {
        inner.current.style.transform = `translate(${mx * strength * 0.4}px, ${my * strength * 0.4}px)`;
      }
    }

    function onLeave() {
      const el = ref.current;
      if (!el) return;
      el.style.transform = 'translate(0,0)';
      if (inner.current) inner.current.style.transform = 'translate(0,0)';
    }

    return (
      <a
        ref={setRef}
        onMouseMove={onMove}
        onMouseLeave={onLeave}
        className={className}
        style={{
          transition: 'transform .35s cubic-bezier(.25,.1,0,1)',
          display: 'inline-flex',
          ...style,
        }}
        {...rest}
      >
        <span
          ref={inner}
          style={{
            transition: 'transform .35s cubic-bezier(.25,.1,0,1)',
            display: 'inline-flex',
            alignItems: 'center',
            gap: 10,
          }}
        >
          {children}
        </span>
      </a>
    );
  },
);
