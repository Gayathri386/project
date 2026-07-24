'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, BookOpen, PenTool, Code, Users, Trophy, Medal, X } from 'lucide-react';
import { Logo } from '@/components/ui';
import { useSidebar } from '@/contexts/SidebarContext';

export const Sidebar: React.FC = () => {
  const pathname = usePathname();
  const { isOpen, closeSidebar } = useSidebar();

  // Don't show sidebar on admin pages
  if (pathname?.startsWith('/admin') || pathname?.startsWith('/admin-login')) {
    return null;
  }

  const navLinks = [
    { name: 'Home', href: '/', icon: Home },
    { name: 'Courses', href: '/courses', icon: BookOpen },
    { name: 'Assessment', href: '/assessment', icon: PenTool },
    { name: 'Workspace', href: '/ide', icon: Code },
    { name: 'Community', href: '/community', icon: Users },
    { name: 'Challenges', href: '/challenges', icon: Trophy },
    { name: 'Leaderboard', href: '/leaderboard', icon: Medal },
  ];

  return (
    <>
      {/* Mobile Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-30 md:hidden backdrop-blur-sm"
          onClick={closeSidebar}
        />
      )}

      <aside
        className={`fixed left-0 top-0 bottom-0 w-64 bg-white/90 backdrop-blur-2xl dark:bg-black/90 border-r border-gray-200/50 dark:border-white/10 shadow-[4px_0_30px_rgba(0,0,0,0.1)] z-40 flex flex-col pt-16 transition-transform duration-300 ease-in-out ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex-1 overflow-y-auto py-6 px-4 space-y-2">
        {navLinks.map((link) => {
          const Icon = link.icon;
          const isActive = pathname === link.href || (link.href !== '/' && pathname?.startsWith(link.href));
          return (
            <Link
              key={link.name}
              href={link.href}
              onClick={() => {
                if (window.innerWidth < 768) closeSidebar();
              }}
              className={`flex items-center space-x-3 px-4 py-3 rounded-xl transition-all duration-200 ${
                isActive
                  ? 'bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 font-semibold'
                  : 'text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-800/50 hover:text-gray-900 dark:hover:text-white'
              }`}
            >
              <Icon className="w-5 h-5" />
              <span>{link.name}</span>
            </Link>
          );
        })}
        </div>
      </aside>
    </>
  );
};
