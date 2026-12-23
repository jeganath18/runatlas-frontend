import { useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { cn } from '@/lib/utils';
import {
  LayoutDashboard,
  GitBranch,
  Rocket,
  CircleDollarSign,
  Menu,
  X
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

export function ConsoleLayout({ name, children }: ConsoleLayoutProps) {
  const location = useLocation();
  const [signOutError, setSignOutError] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);

  return (
    <div className="lg:flex min-h-screen bg-background">
      {/* Sidebar */}
      <aside className="left-0 top-0 z-40 border-b border-border bg-sidebar lg:fixed lg:h-screen lg:w-64 lg:border-b-0 lg:border-r"
        onKeyDown={event=>{
          if(event.key==='Escape'&&menuOpen){
            setMenuOpen(false);
            toggle.current?.focus();
          }
        }}>
        <div className="flex h-full flex-col">
          {/* Logo */}
          <div className="flex h-16 shrink-0 items-center justify-between gap-3 px-4 lg:border-b lg:border-sidebar-border lg:px-6">
            <img src="/runatlas-black.png" alt="runatlas" className="h-8 w-auto dark:hidden" />
            <img src="/runatlas-white.png" alt="runatlas" className="hidden h-8 w-auto dark:block" />
            <button ref={toggle} type="button" aria-label={menuOpen?'Close menu':'Open menu'}
              aria-expanded={menuOpen} aria-controls="console-navigation"
              className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-sidebar-border lg:hidden"
              onClick={()=>setMenuOpen(open=>!open)}>
              {menuOpen?<X size={20} aria-hidden="true"/>:<Menu size={20} aria-hidden="true"/>}
            </button>
          </div>

          <div id="console-navigation" className={cn('min-h-0 flex-1 flex-col overflow-y-auto border-t border-sidebar-border lg:flex lg:border-t-0',menuOpen?'flex':'hidden')}>
            {/* Navigation */}
            <nav aria-label="Console navigation" className="flex-1 space-y-1 p-4">
              {navItems.map((item) => {
                const isActive = location.pathname === item.href || location.pathname.startsWith(item.href + '/');
                return (
                  <Link
                    key={item.href}
                    to={item.href}
                    aria-current={isActive?'page':undefined}
                    onClick={()=>setMenuOpen(false)}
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
                    <button className="mr-3 text-xs underline" onClick={()=>{
                      setSignOutError(false);
                      void signOut().catch(()=>setSignOutError(true));
                    }}>Sign out</button>
                    {name}
                  </div>
                </div>
                <ThemeToggle />
              </div>
              {signOutError&&<p role="alert" className="text-xs">Could not sign out. Try again.</p>}
            </div>
          </div>
        </div>
      </aside>

      {/* Main content */}
      <main className="lg:ml-64 flex-1 min-w-0">
        <div className="container py-8">
          {children}
        </div>
      </main>
    </div>
  );
}
