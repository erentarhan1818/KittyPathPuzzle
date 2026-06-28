import { useEffect } from 'react';

export function useResetWebScroll(key?: string | number) {
  useEffect(() => {
    if (process.env.EXPO_OS !== 'web') return;
    window.requestAnimationFrame(() => window.scrollTo({ top: 0, left: 0, behavior: 'instant' }));
  }, [key]);
}
