'use client';

import React from 'react';
import { useSidebar } from '@/contexts/SidebarContext';
import { usePathname } from 'next/navigation';

export const MainLayout = ({ children }: { children: React.ReactNode }) => {
  const { isOpen } = useSidebar();
  const pathname = usePathname();

  const isAdmin = pathname?.startsWith('/admin') || pathname?.startsWith('/admin-login');

  return (
    <div
      className={`flex-1 flex flex-col transition-all duration-300 ease-in-out ${
        !isAdmin && isOpen ? 'md:ml-64' : 'ml-0'
      }`}
    >
      {children}
    </div>
  );
};
