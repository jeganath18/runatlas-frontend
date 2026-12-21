import { ReactNode } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { cn } from '@/lib/utils';
import {
  LayoutDashboard,
  GitBranch,
  Rocket,
  Settings,
  CircleDollarSign,
  Terminal
} from 'lucide-react';
import { ThemeToggle } from '@/components/ThemeToggle';
import { signOut } from '@/lib/atlas';


const navItems = [
  { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/repositories', label: 'Repositories', icon: GitBranch },
  { href: '/deployments', label: 'Deployments', icon: Rocket },
  { href: '/pricing', label: 'Pricing', icon: CircleDollarSign },
];

type ConsoleLayoutProps = {
  name: string;
  email: string;
  plan: string;
  children: React.ReactNode;
};

export function ConsoleLayout({ name, email, plan, children }: ConsoleLayoutProps) {
  const location = useLocation();
  // const { user, signOut } = useAuth();

  return (
    <div className="md:flex min-h-screen bg-background">
      {/* Sidebar */}
      <aside className="md:fixed left-0 top-0 z-40 md:h-screen md:w-64 border-r border-border bg-sidebar">
        <div className="flex h-full flex-col">
          {/* Logo */}
          <div className="flex h-16 items-center gap-3 border-b border-sidebar-border px-6">
            <img src="/runatlas-black.png" alt="runatlas" className="h-8 w-auto dark:hidden" />
            <img src="/runatlas-white.png" alt="runatlas" className="hidden h-8 w-auto dark:block" />
          </div>

          {/* Navigation */}
          <nav className="flex-1 space-y-1 p-4">
            {navItems.map((item) => {
              const isActive = location.pathname === item.href;
              return (
                <Link
                  key={item.href}
                  to={item.href}
                  className={cn(
                    'flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors',
                    isActive
                      ? 'bg-sidebar-accent text-sidebar-accent-foreground'
                      : 'text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground'
                  )}
                >
                  <item.icon className="h-4 w-4" />
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* User section */}
          <div className="border-t border-sidebar-border p-4">
            <div className="mb-3 flex items-center justify-between">
              <div className="truncate text-sm text-sidebar-foreground">
                <div className="flex items-center justify-between gap-2">
                  <button className="mr-3 text-xs underline" onClick={signOut}>Sign out</button>
                  {name}
                </div>
              </div>
              <ThemeToggle />
            </div>
            {/* <Button
              variant="ghost"
              size="sm"
              onClick={signOut}
              className="w-full justify-start gap-2 text-sidebar-foreground hover:text-sidebar-accent-foreground"
            >
              <LogOut className="h-4 w-4" />
              Sign out
            </Button> */}
          </div>
        </div>
      </aside>

      {/* Main content */}
      <main className="md:ml-64 flex-1 min-w-0">
        <div className="container py-8">
          {children}
        </div>
      </main>
    </div>
  );
}
