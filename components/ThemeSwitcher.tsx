"use client";

import { useTheme } from "next-themes";
import { useSyncExternalStore } from "react";
import Moon from '@/components/icons/Moon';
import Sun from '@/components/icons/Sun';

export default function ThemeSwitcher() {
  // false on the server and during hydration, true on the client: avoids a theme mismatch
  const mounted = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false
  );
  const { theme, setTheme } = useTheme();

  if (!mounted) {
    return null;
  }

  return (
    <div className="w-12 cursor-pointer">
      {(theme == "light") ? <Moon onClick={() => setTheme('dark')} /> : <Sun  onClick={() => setTheme('light')}/>}
    </div>
  )
}