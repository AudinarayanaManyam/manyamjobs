import { memo, useRef, useState, useEffect, useMemo, useCallback, type CSSProperties, type ReactNode } from 'react';

interface VirtualListProps<T> {
  items: T[];
  itemHeight: number;
  renderItem: (item: T, index: number) => ReactNode;
  className?: string;
  overscan?: number;
  getItemKey?: (item: T, index: number) => string | number;
}

export function VirtualList<T>({
  items,
  itemHeight,
  renderItem,
  className = '',
  overscan = 5,
  getItemKey,
}: VirtualListProps<T>) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [scrollTop, setScrollTop] = useState(0);
  const [containerHeight, setContainerHeight] = useState(0);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    
    const resizeObserver = new ResizeObserver((entries) => {
      for (const entry of entries) {
        setContainerHeight(entry.contentRect.height);
      }
    });
    
    resizeObserver.observe(container);
    setContainerHeight(container.clientHeight);
    
    return () => resizeObserver.disconnect();
  }, []);

  const handleScroll = useCallback((e: React.UIEvent<HTMLDivElement>) => {
    setScrollTop(e.currentTarget.scrollTop);
  }, []);

  const { startIndex, visibleItems, totalHeight, offsetY } = useMemo(() => {
    const visibleCount = Math.ceil(containerHeight / itemHeight);
    const rawStartIndex = Math.floor(scrollTop / itemHeight);
    const start = Math.max(0, rawStartIndex - overscan);
    const end = Math.min(items.length - 1, rawStartIndex + visibleCount + overscan);
    const visible = items.slice(start, end + 1);
    const total = items.length * itemHeight;
    const offset = start * itemHeight;
    return { startIndex: start, endIndex: end, visibleItems: visible, totalHeight: total, offsetY: offset };
  }, [items, itemHeight, containerHeight, scrollTop, overscan]);

  const containerStyle: CSSProperties = useMemo(() => ({
    height: '100%',
    overflow: 'auto',
    position: 'relative',
  }), []);

  const contentStyle: CSSProperties = useMemo(() => ({
    height: totalHeight,
    position: 'relative',
  }), [totalHeight]);

  const visibleStyle: CSSProperties = useMemo(() => ({
    position: 'absolute',
    top: offsetY,
    left: 0,
    right: 0,
    height: itemHeight,
  }), [offsetY, itemHeight]);

  return (
    <div ref={containerRef} className={className} style={containerStyle} onScroll={handleScroll}>
      <div style={contentStyle}>
        <div style={visibleStyle}>
          {visibleItems.map((item, i) => {
            const actualIndex = startIndex + i;
            const key = getItemKey ? getItemKey(item, actualIndex) : actualIndex;
            return (
              <div key={key} style={{ height: itemHeight, overflow: 'hidden' }}>
                {renderItem(item, actualIndex)}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

interface InfiniteScrollProps<T> {
  data: T[];
  itemHeight: number;
  renderItem: (item: T, index: number) => ReactNode;
  loadMore: () => void;
  hasMore: boolean;
  isLoading: boolean;
  className?: string;
  loader?: ReactNode;
  endMessage?: ReactNode;
  getItemKey?: (item: T, index: number) => string | number;
}

export function InfiniteScroll<T>({
  data,
  itemHeight,
  renderItem,
  loadMore,
  hasMore,
  isLoading,
  className = '',
  loader,
  endMessage,
  getItemKey,
}: InfiniteScrollProps<T>) {
  const observerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && hasMore && !isLoading) {
          loadMore();
        }
      },
      { threshold: 0.1 }
    );

    if (observerRef.current) {
      observer.observe(observerRef.current);
    }

    return () => observer.disconnect();
  }, [hasMore, isLoading, loadMore]);

  return (
    <div className={className}>
      <VirtualList
        items={data}
        itemHeight={itemHeight}
        renderItem={renderItem}
        getItemKey={getItemKey}
      />
      {hasMore && <div ref={observerRef} className="h-10 flex items-center justify-center">
        {isLoading && (loader || (
          <div className="flex items-center gap-2 text-gray-500">
            <div className="w-5 h-5 border-2 border-brand-200 border-t-brand-600 rounded-full animate-spin"/>
            <span>Loading more...</span>
          </div>
        ))}
      </div>}
      {!hasMore && data.length > 0 && (endMessage || <p className="text-center py-4 text-gray-500">No more items to load</p>)}
    </div>
  );
}

export const MemoizedComponent = memo(function MemoizedComponent({
  children,
  className,
  style,
}: {
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
}) {
  return <div className={className} style={style}>{children}</div>;
});
