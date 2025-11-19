import React, { useEffect, useRef, forwardRef } from 'react';
import { applySquircle, SquircleOptions } from '../core';

export interface SquircleProps extends React.HTMLAttributes<HTMLDivElement> {
  cornerRadius?: number;
  cornerSmoothing?: number;
  preserveSmoothing?: boolean;
  as?: keyof JSX.IntrinsicElements;
  children?: React.ReactNode;
}

/**
 * Squircle component for React
 * Automatically applies squircle shape to any element
 */
export const Squircle = forwardRef<HTMLElement, SquircleProps>(
  (
    {
      cornerRadius,
      cornerSmoothing = 0.6,
      preserveSmoothing = false,
      as: Component = 'div',
      children,
      style,
      ...props
    },
    forwardedRef
  ) => {
    const internalRef = useRef<HTMLElement>(null);
    const ref = (forwardedRef as React.RefObject<HTMLElement>) || internalRef;

    useEffect(() => {
      if (ref && 'current' in ref && ref.current) {
        applySquircle(ref.current as HTMLElement, {
          cornerRadius,
          cornerSmoothing,
          preserveSmoothing,
        });
      }
    }, [cornerRadius, cornerSmoothing, preserveSmoothing, ref]);

    // Handle window resize
    useEffect(() => {
      let resizeTimeout: NodeJS.Timeout;

      const handleResize = () => {
        clearTimeout(resizeTimeout);
        resizeTimeout = setTimeout(() => {
          if (ref && 'current' in ref && ref.current) {
            applySquircle(ref.current as HTMLElement, {
              cornerRadius,
              cornerSmoothing,
              preserveSmoothing,
            });
          }
        }, 100);
      };

      window.addEventListener('resize', handleResize);
      return () => {
        window.removeEventListener('resize', handleResize);
        clearTimeout(resizeTimeout);
      };
    }, [cornerRadius, cornerSmoothing, preserveSmoothing, ref]);

    return React.createElement(
      Component,
      { ...props, ref, style },
      children
    );
  }
);

Squircle.displayName = 'Squircle';

/**
 * Hook to apply squircle to any element
 * Use this for more control or with existing components
 */
export function useSquircle(options: SquircleOptions = {}) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    if (ref.current) {
      applySquircle(ref.current, options);
    }
  }, [options.cornerRadius, options.cornerSmoothing, options.preserveSmoothing]);

  // Handle window resize
  useEffect(() => {
    let resizeTimeout: NodeJS.Timeout;

    const handleResize = () => {
      clearTimeout(resizeTimeout);
      resizeTimeout = setTimeout(() => {
        if (ref.current) {
          applySquircle(ref.current, options);
        }
      }, 100);
    };

    window.addEventListener('resize', handleResize);
    return () => {
      window.removeEventListener('resize', handleResize);
      clearTimeout(resizeTimeout);
    };
  }, [options]);

  return ref;
}
