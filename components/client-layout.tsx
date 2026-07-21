"use client";

import { useEffect, useState } from 'react';
import { useStore } from '@/lib/store';
import { Home, Wallet } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export function ClientLayout({ children }: { children: React.ReactNode }) {
  const { checkDailyReset } = useStore();
  const pathname = usePathname();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    checkDailyReset();
    setMounted(true);
  }, [checkDailyReset]);

  if (!mounted) {
    return <div className="min-h-screen bg-gray-50" />;
  }

  return (
    <div className="light min-h-screen flex flex-col h-screen overflow-hidden bg-gray-50 text-gray-900">
      <div className="flex-1 overflow-hidden pb-14">
        <main className="max-w-md mx-auto w-full h-full relative">
          {children}
        </main>
      </div>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 w-full bg-white border-t border-gray-200 z-50 h-14">
        <div className="max-w-md mx-auto flex justify-around items-center h-full px-4">
          <NavItem href="/" icon={<Home className="w-5 h-5" />} label="Home" active={pathname === '/'} />
          <NavItem href="/wallet" icon={<Wallet className="w-5 h-5" />} label="Wallet" active={pathname === '/wallet'} />
        </div>
      </nav>
    </div>
  );
}

function NavItem({ href, icon, label, active }: { href: string; icon: React.ReactNode; label: string; active: boolean }) {
  return (
    <Link 
      href={href} 
      className={`flex flex-col items-center justify-center w-full h-full space-y-1 transition-colors ${
        active ? 'text-indigo-600' : 'text-gray-500 hover:text-indigo-500'
      }`}
    >
      {icon}
      <span className="text-[10px] font-medium">{label}</span>
    </Link>
  );
}
