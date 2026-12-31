import React, { lazy, Suspense, useRef } from 'react';

export function lazyPart<C extends React.ComponentType<any>>(load: () => Promise<{ default: C }>) {
  const Part = lazy(load) as unknown as React.ComponentType<any>;
  return function LazyPart(props: React.ComponentProps<C>) {
    const opened = useRef(false);
    if ((props as { isOpen?: boolean }).isOpen !== false) opened.current = true;
    if (!opened.current) return null;
    return (
      <Suspense fallback={<div className="p-4 text-center">جارٍ التحميل…</div>}>
        <Part {...props} />
      </Suspense>
    );
  };
}
