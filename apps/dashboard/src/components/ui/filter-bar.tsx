/**
 * FilterBar — a reusable sticky filter strip with search + selects.
 * Provides a consistent filter UX across Findings, Sessions, and Pipeline pages.
 */
'use client';

import { Search, RotateCcw, SlidersHorizontal, ChevronDown } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Input } from './input';
import { Select } from './select';

export interface FilterConfig {
  key: string;
  placeholder: string;
  options: Array<{ value: string; label: string }>;
  value: string;
  onChange: (value: string) => void;
  width?: string;
}

interface FilterBarProps {
  search?: {
    value: string;
    onChange: (value: string) => void;
    placeholder?: string;
  };
  filters?: FilterConfig[];
  onReset?: () => void;
  activeCount?: number;
  extra?: React.ReactNode;
  className?: string;
}

export function FilterBar({ search, filters = [], onReset, activeCount = 0, extra, className }: FilterBarProps) {
  return (
    <div className={cn('sticky top-0 z-10 -mx-6 border-b border-border bg-background/95 px-6 py-2.5 backdrop-blur-sm', className)}>
      <div className="flex flex-wrap items-center gap-2">
        {search && (
          <div className="relative min-w-[180px] flex-1">
            <Search className="absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted-foreground/50" />
            <Input
              value={search.value}
              onChange={(e) => search.onChange(e.target.value)}
              placeholder={search.placeholder ?? 'Search…'}
              className="pl-8"
            />
          </div>
        )}

        {filters.map((f) => (
          <Select
            key={f.key}
            value={f.value}
            onChange={(e) => f.onChange(e.target.value)}
            className={f.width ?? 'w-36'}
          >
            <option value="all">{f.placeholder}</option>
            {f.options.map((opt) => (
              <option key={opt.value} value={opt.value}>{opt.label}</option>
            ))}
          </Select>
        ))}

        {extra}

        {onReset && activeCount > 0 && (
          <button
            onClick={onReset}
            className="flex items-center gap-1 rounded-md px-2 py-1.5 text-[12px] text-muted-foreground hover:bg-accent hover:text-foreground transition-colors"
          >
            <RotateCcw className="h-3 w-3" />
            Clear {activeCount > 1 ? `(${activeCount})` : ''}
          </button>
        )}
      </div>
    </div>
  );
}
