/*! Encore Jam · Motionmart · Encore pack · © 2026 Motionmart. No resale or redistribution. */
'use client';

import { forwardRef, useEffect, useImperativeHandle, useRef } from 'react';
import { accentStyle, createEncoreJam, type EncoreJam as Api, type EncoreJamOptions } from './encore-jam';

export type EncoreJamProps = Partial<EncoreJamOptions> & {
  className?: string;
  /** Component color (hex). Default #ff3b4e; ink color is picked automatically. */
  accent?: string;
};

/**
 * Listen together. Pass the same options as createEncoreJam(); a ref gives you its API.
 * Changing a (non-function) prop re-creates the component; callbacks always call the latest prop.
 */
export const EncoreJam = forwardRef<Api | null, EncoreJamProps>(function EncoreJam({ className, accent, ...options }, ref) {
  const host = useRef<HTMLDivElement>(null);
  const api = useRef<Api | null>(null);
  const latest = useRef(options);
  latest.current = options;
  const key = JSON.stringify(options, (_k, v) => (typeof v === 'function' ? undefined : v));
  useImperativeHandle(ref, () => api.current as Api, [key]);

  useEffect(() => {
    // callbacks forward to the latest props without re-creating the component
    const opts: Record<string, unknown> = { ...latest.current };
    for (const [k, v] of Object.entries(opts)) {
      if (typeof v === 'function') opts[k] = (...a: unknown[]) => (latest.current as Record<string, (...x: unknown[]) => unknown>)[k]?.(...a);
    }
    api.current = createEncoreJam(host.current!, opts as unknown as EncoreJamOptions);
    return () => api.current?.destroy();
  }, [key]);

  return <div ref={host} className={className} style={accent ? (accentStyle(accent) as React.CSSProperties) : undefined} />;
});

export default EncoreJam;
