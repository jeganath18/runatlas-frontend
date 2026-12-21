import { useEffect, useState } from 'react';
import { Moon, Sun } from 'lucide-react';
import { syncFavicon } from '@/lib/browserTheme';
import { Button } from '@/components/ui/button';

export function ThemeToggle() {
  const [isDark, setIsDark] = useState(true);

  useEffect(() => {
    // Default to dark mode
    const stored = localStorage.getItem('theme');
    const prefersDark = stored === 'dark' || (!stored && true);
    setIsDark(prefersDark);
    document.documentElement.classList.toggle('dark', prefersDark);
  }, []);

  const toggle = () => {
    const newValue = !isDark;
    setIsDark(newValue);
    localStorage.setItem('theme', newValue ? 'dark' : 'light');
    syncFavicon();
    document.documentElement.classList.toggle('dark', newValue);
  };

  return (
    <Button variant="ghost" size="icon" onClick={toggle} className="h-8 w-8">
      {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
    </Button>
  );
}
