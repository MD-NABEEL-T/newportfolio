'use client';

import React, { useEffect, useRef, useState } from 'react';
import useMeasure from 'react-use-measure';
import { AnimatePresence, motion, MotionConfig } from 'motion/react';
import { cn } from '@/lib/utils';
import useClickOutside from '@/hooks/useClickOutside';

const transition = {
  type: 'spring' as const,
  bounce: 0.1,
  duration: 0.25,
};

export interface ToolbarItem {
  id: string | number;
  label: string;
  title: React.ReactNode;
  content: React.ReactNode;
}

export default function ToolbarExpandable({
  items,
  className,
}: {
  items: ToolbarItem[];
  className?: string;
}) {
  const [active, setActive] = useState<string | number | null>(null);
  const [contentRef, { height: heightContent }] = useMeasure();
  const [menuRef, { width: widthContainer }] = useMeasure();
  const ref = useRef<HTMLDivElement>(null);
  const [isOpen, setIsOpen] = useState(false);
  const [maxWidth, setMaxWidth] = useState(0);

  useClickOutside(ref, () => {
    setIsOpen(false);
    setActive(null);
  });

  useEffect(() => {
    if (!widthContainer || maxWidth > 0) return;
    setMaxWidth(widthContainer);
  }, [widthContainer, maxWidth]);

  return (
    <MotionConfig transition={transition}>
      <div
        className={cn(
          'fixed bottom-4 left-1/2 z-50 max-w-[calc(100vw-1.5rem)] -translate-x-1/2',
          className
        )}
        ref={ref}
      >
        <div className='rounded-2xl border border-[#141619]/12 bg-white/95 shadow-2xl shadow-[#141619]/15 backdrop-blur-xl'>
          <div className='overflow-hidden'>
            <AnimatePresence initial={false} mode='sync'>
              {isOpen ? (
                <motion.div
                  key='content'
                  initial={{ height: 0 }}
                  animate={{ height: heightContent || 0 }}
                  exit={{ height: 0 }}
                  style={{
                    width: maxWidth ? Math.min(Math.max(maxWidth, 250), 320) : 250,
                  }}
                >
                  <div ref={contentRef} className='p-3'>
                    {items.map((item) => {
                      const isSelected = active === item.id;
                      if (!isSelected) return null;
                      return (
                        <motion.div
                          key={item.id}
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                        >
                          <div className='text-sm text-[#141619]'>{item.content}</div>
                        </motion.div>
                      );
                    })}
                  </div>
                </motion.div>
              ) : null}
            </AnimatePresence>
          </div>
          <div className='flex items-center justify-center gap-1 p-1.5' ref={menuRef}>
            {items.map((item) => {
              const isSelected = active === item.id;
              return (
                <button
                  key={item.id}
                  type='button'
                  aria-label={item.label}
                  className={cn(
                    'relative flex h-9 cursor-pointer items-center gap-1.5 rounded-xl px-3 text-xs font-medium text-[#5a6270] transition-colors select-none hover:bg-[#f4f1ea] hover:text-[#141619] focus-visible:outline-2 focus-visible:outline-[#17594a]',
                    isSelected && 'bg-[#17594a]/12 text-[#17594a]'
                  )}
                  onClick={() => {
                    if (!isOpen) setIsOpen(true);
                    if (active === item.id) {
                      setIsOpen(false);
                      setActive(null);
                      return;
                    }
                    setActive(item.id);
                  }}
                >
                  {item.title}
                  <span className='hidden sm:inline'>{item.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </MotionConfig>
  );
}
