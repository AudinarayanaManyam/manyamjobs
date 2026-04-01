import { useState, useEffect, useRef, useCallback, useMemo } from 'react';

export function useDebounce<T>(value: T, delay: number): T {
  const [debouncedValue, setDebouncedValue] = useState<T>(value);
  
  useEffect(() => {
    const handler = setTimeout(() => setDebouncedValue(value), delay);
    return () => clearTimeout(handler);
  }, [value, delay]);
  
  return debouncedValue;
}

export function useDebouncedCallback<T extends (...args: unknown[]) => unknown>(
  callback: T,
  delay: number
): T {
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  
  const debouncedFn = useCallback((...args: Parameters<T>) => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    timeoutRef.current = setTimeout(() => callback(...args), delay);
  }, [callback, delay]) as T;
  
  useEffect(() => () => { if (timeoutRef.current) clearTimeout(timeoutRef.current); }, []);
  
  return debouncedFn;
}

export function useThrottle<T>(value: T, interval: number): T {
  const [throttledValue, setThrottledValue] = useState(value);
  const lastUpdated = useRef(Date.now());
  
  useEffect(() => {
    const now = Date.now();
    if (now - lastUpdated.current >= interval) {
      lastUpdated.current = now;
      setThrottledValue(value);
    } else {
      const timer = setTimeout(() => {
        lastUpdated.current = Date.now();
        setThrottledValue(value);
      }, interval - (now - lastUpdated.current));
      return () => clearTimeout(timer);
    }
  }, [value, interval]);
  
  return throttledValue;
}

export function useLocalStorage<T>(key: string, initialValue: T): [T, (value: T | ((prev: T) => T)) => void] {
  const [storedValue, setStoredValue] = useState<T>(() => {
    try {
      const item = window.localStorage.getItem(key);
      return item ? JSON.parse(item) : initialValue;
    } catch { return initialValue; }
  });
  
  const setValue = useCallback((value: T | ((prev: T) => T)) => {
    setStoredValue(prev => {
      const newValue = value instanceof Function ? value(prev) : value;
      try { window.localStorage.setItem(key, JSON.stringify(newValue)); } catch {}
      return newValue;
    });
  }, [key]);
  
  return [storedValue, setValue];
}

export function useIntersectionObserver(
  callback: (entries: IntersectionObserverEntry[]) => void,
  options?: IntersectionObserverInit
): React.RefObject<Element | null> {
  const ref = useRef<Element | null>(null);
  
  useEffect(() => {
    const observer = new IntersectionObserver(callback, options);
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [callback, options]);
  
  return ref;
}

export function useVirtualList<T>(items: T[], itemHeight: number, containerHeight: number) {
  const [scrollTop, setScrollTop] = useState(0);
  
  const visibleCount = useMemo(() => Math.ceil(containerHeight / itemHeight) + 2, [containerHeight, itemHeight]);
  const startIndex = useMemo(() => Math.max(0, Math.floor(scrollTop / itemHeight) - 1), [scrollTop, itemHeight]);
  const endIndex = useMemo(() => Math.min(items.length - 1, startIndex + visibleCount), [items.length, startIndex, visibleCount]);
  
  const visibleItems = useMemo(
    () => items.slice(startIndex, endIndex + 1).map((item, i) => ({ item, index: startIndex + i })),
    [items, startIndex, endIndex]
  );
  
  const totalHeight = items.length * itemHeight;
  const offsetY = startIndex * itemHeight;
  
  return { visibleItems, totalHeight, offsetY, startIndex, endIndex, setScrollTop };
}

export function useMemoCompare<T>(value: T, compare: (prev: T, current: T) => boolean): T {
  const previousRef = useRef(value);
  const previous = previousRef.current;
  const shouldUpdate = !compare(previous, value);
  
  useEffect(() => { if (shouldUpdate) previousRef.current = value; });
  
  return shouldUpdate ? previous : value;
}

export function usePrevious<T>(value: T): T | undefined {
  const ref = useRef<T | undefined>(undefined);
  useEffect(() => { ref.current = value; }, [value]);
  return ref.current;
}
