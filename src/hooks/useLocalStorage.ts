import { useEffect, useState } from "react";

export function useLocalStorage<T>(key: string, initialValue: T, isValid: (v: unknown) => boolean) {
  const [value, setValue] = useState<T>(() => {
    try {
      const saved = localStorage.getItem(key);
      if (saved === null) return initialValue;
      const parsed: unknown = JSON.parse(saved);
      return isValid(parsed) ? (parsed as T) : initialValue;
    } catch {
      return initialValue;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // storage full or blocked: the app still works, without saving
    }
  }, [key, value]);

  return [value, setValue] as const;
}
