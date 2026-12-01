'use client';

import { useCallback, useState, useSyncExternalStore } from 'react';
import { Moon, Sun } from 'lucide-react';
import { useTheme } from 'next-themes';

const subscribe = () => () => {};

/** True only after hydration, without a setState-in-effect re-render. */
function useHydrated(): boolean {
  return useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );
}

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const hydrated = useHydrated();
  const [animateSwap, setAnimateSwap] = useState(false);
  const isDark = hydrated && resolvedTheme === 'dark';

  const toggle = useCallback(() => {
    setAnimateSwap(true);
    setTheme(isDark ? 'light' : 'dark');
  }, [isDark, setTheme]);

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={hydrated ? `Switch to ${isDark ? 'light' : 'dark'} theme` : 'Toggle theme'}
      className="relative inline-flex h-11 w-11 items-center justify-center rounded-full text-muted transition-[background-color,color,transform] duration-200 hover:bg-surface-2 hover:text-fg active:scale-95"
    >
      {hydrated ? (
        isDark ? (
          <Sun key="sun" className={`h-[18px] w-[18px] ${animateSwap ? 'theme-icon-swap' : ''}`} aria-hidden="true" />
        ) : (
          <Moon key="moon" className={`h-[18px] w-[18px] ${animateSwap ? 'theme-icon-swap' : ''}`} aria-hidden="true" />
        )
      ) : (
        <span className="h-[18px] w-[18px]" aria-hidden="true" />
      )}
    </button>
  );
}
