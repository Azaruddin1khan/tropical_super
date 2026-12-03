'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Sidebar } from './sidebar';
import { Topbar } from './topbar';
import { ToastContainer } from '@/components/ui/toast';

export function SuperAdminLayout({ children }: { children: React.ReactNode }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [isAuthReady, setIsAuthReady] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const router = useRouter();

  useEffect(() => {
    try {
      const token = localStorage.getItem('superadmin_token');
      const savedUserStr = localStorage.getItem('superadmin_user');
      const savedUser = savedUserStr ? JSON.parse(savedUserStr) : null;
      const isSuperAdmin =
        !savedUser ||
        savedUser.roleId === 'role-superadmin' ||
        String(savedUser.roleTitle || '').toLowerCase() === 'super administrator' ||
        String(savedUser.email || '').toLowerCase() === 'superadmin@tropicalgyros.com';

      if (token && token.trim().length > 0 && isSuperAdmin) {
        setIsAuthenticated(true);
      } else {
        localStorage.removeItem('superadmin_token');
        localStorage.removeItem('superadmin_user');
        setIsAuthenticated(false);
        router.replace('/login');
      }
    } catch {
      setIsAuthenticated(false);
      router.replace('/login');
    } finally {
      setIsAuthReady(true);
    }
  }, [router]);

  if (!isAuthReady) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <div className="w-8 h-8 border-4 border-amber-500 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (!isAuthenticated) {
    return null;
  }

  return (
    <div className="min-h-screen bg-slate-50 flex">
      {/* Sidebar */}
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 lg:pl-72 print:pl-0">
        <Topbar onToggleSidebar={() => setSidebarOpen((prev) => !prev)} />
        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto print:p-0 print:m-0 print:max-w-none print:w-full">
          {children}
        </main>
      </div>

      {/* Global Toast Container */}
      <ToastContainer />
    </div>
  );
}
