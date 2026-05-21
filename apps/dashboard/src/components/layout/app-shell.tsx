'use client';

import { usePathname } from 'next/navigation';
import { ThemeProvider } from 'next-themes';
import { Sidebar } from './sidebar';
import { ThemeToggle } from './theme-toggle';

// Map routes → page titles for the breadcrumb
const TITLES: Record<string, string> = {
  '/':                  'Overview',
  '/exploration/new':   'Command center',
  '/sessions':          'Active sessions',
  '/sessions/history':  'Session history',
  '/sessions/diff':     'Regression diff',
  '/findings':          'Findings',
  '/findings/triage':   'Triage queue',
  '/bug-reports':       'Bug reports',
  '/generated-tests':   'Generated tests',
  '/coverage':          'Coverage',
  '/coverage/map':      'Route map',
  '/settings':          'Settings',
};

function Breadcrumb() {
  const pathname = usePathname();
  const title = TITLES[pathname] ?? (
    pathname.startsWith('/sessions/') ? 'Session detail' : pathname
  );
  return (
    <span className="text-[13px] font-medium text-foreground">{title}</span>
  );
}

export function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider attribute="class" defaultTheme="dark" enableSystem>
      <div className="flex h-screen overflow-hidden bg-background">
        <Sidebar />
        <div className="flex min-w-0 flex-1 flex-col">
          {/* Top bar */}
          <header className="flex h-11 shrink-0 items-center justify-between border-b border-border bg-card px-4">
            <Breadcrumb />
            <div className="flex items-center gap-3">
              <span className="hidden text-[11px] text-muted-foreground sm:block">
                Castingportal · staging
              </span>
              <ThemeToggle />
            </div>
          </header>

          {/* Page content */}
          <main className="flex-1 overflow-y-auto overflow-x-hidden">
            <div className="mx-auto max-w-screen-xl px-6 py-5">
              {children}
            </div>
          </main>
        </div>
      </div>
    </ThemeProvider>
  );
}
