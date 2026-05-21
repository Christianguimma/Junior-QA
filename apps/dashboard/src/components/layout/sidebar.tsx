'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Activity,
  AlertTriangle,
  ArrowLeftRight,
  BarChart2,
  Bug,
  Clock,
  FlaskConical,
  GitBranch,
  LayoutDashboard,
  MapPin,
  Settings,
  Sparkles,
  TestTube2,
  TriangleAlert,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { StatusDot } from '@/components/ui/status-dot';

const NAV = [
  {
    items: [
      { href: '/',                  label: 'Overview',        icon: LayoutDashboard },
      { href: '/exploration/new',   label: 'Command center',  icon: Sparkles },
    ],
  },
  {
    heading: 'Sessions',
    items: [
      { href: '/sessions',          label: 'Active',          icon: Activity },
      { href: '/sessions/history',  label: 'History',         icon: Clock },
      { href: '/sessions/diff',     label: 'Regression diff', icon: ArrowLeftRight },
    ],
  },
  {
    heading: 'Findings',
    items: [
      { href: '/findings',          label: 'All findings',    icon: TriangleAlert },
      { href: '/findings/triage',   label: 'Triage',          icon: AlertTriangle },
      { href: '/bug-reports',       label: 'Bug reports',     icon: Bug },
    ],
  },
  {
    heading: 'Quality',
    items: [
      { href: '/generated-tests',   label: 'Generated tests', icon: TestTube2 },
      { href: '/coverage',          label: 'Coverage',        icon: BarChart2 },
      { href: '/coverage/map',      label: 'Route map',       icon: MapPin },
      { href: '/pipeline',          label: 'Pipelines',       icon: GitBranch },
    ],
  },
  {
    heading: 'System',
    items: [
      { href: '/settings',          label: 'Settings',        icon: Settings },
    ],
  },
];

export function Sidebar() {
  const pathname = usePathname();

  function isActive(href: string) {
    if (href === '/') return pathname === '/';
    if (href === '/sessions') return pathname === '/sessions';
    return pathname.startsWith(href);
  }

  return (
    <aside className="flex w-52 shrink-0 flex-col border-r border-border bg-card">
      {/* Logo mark */}
      <div className="flex h-11 items-center gap-2.5 border-b border-border px-4">
        <div className="flex h-6 w-6 items-center justify-center rounded-md bg-primary/15">
          <FlaskConical className="h-3.5 w-3.5 text-primary" />
        </div>
        <span className="text-sm font-semibold tracking-tight">EP Junior QA</span>
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto py-2">
        {NAV.map((section, si) => (
          <div key={si} className={cn(si > 0 && 'mt-1 border-t border-border pt-1')}>
            {section.heading && (
              <p className="px-3 pb-1 pt-2 text-[10px] font-semibold uppercase tracking-widest text-muted-foreground/50">
                {section.heading}
              </p>
            )}
            {section.items.map(({ href, label, icon: Icon }) => {
              const active = isActive(href);
              return (
                <Link
                  key={href}
                  href={href}
                  className={cn(
                    'group flex items-center gap-2.5 rounded-md mx-1.5 px-2.5 py-1.5 text-[13px] transition-colors',
                    active
                      ? 'bg-accent text-foreground font-medium'
                      : 'text-muted-foreground hover:bg-accent/60 hover:text-foreground',
                  )}
                >
                  <Icon className={cn('h-3.5 w-3.5 shrink-0', active ? 'text-primary' : 'text-muted-foreground/70 group-hover:text-muted-foreground')} />
                  {label}
                </Link>
              );
            })}
          </div>
        ))}
      </nav>

      {/* Footer */}
      <div className="border-t border-border px-4 py-2.5">
        <div className="flex items-center gap-1.5">
          <StatusDot status="idle" />
          <span className="text-[11px] text-muted-foreground">Playwright MCP v0.0.75</span>
        </div>
      </div>
    </aside>
  );
}
