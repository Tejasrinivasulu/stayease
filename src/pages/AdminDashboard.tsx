
import React, { useState, useEffect } from 'react';
import { SidebarProvider } from '@/components/ui/sidebar';
import { AdminSidebar } from '@/components/admin/AdminSidebar';
import { AdminNavbar } from '@/components/admin/AdminNavbar';
import { AdminDashboardOverview } from '@/components/admin/AdminDashboardOverview';
import { ManageHostels } from '@/components/admin/ManageHostels';
import { ManageWardens } from '@/components/admin/ManageWardens';
import { ManageStudents } from '@/components/admin/ManageStudents';
import { AnalyticsReports } from '@/components/admin/AnalyticsReports';
import { PlatformAnnouncements } from '@/components/admin/PlatformAnnouncements';
import { SystemLogs } from '@/components/admin/SystemLogs';
import { AdminSettings } from '@/components/admin/AdminSettings';
import { AdminPayments } from '@/components/admin/AdminPayments';

const AdminDashboard = () => {
  const [activeSection, setActiveSection] = useState('dashboard');

  // Listen for navigation events from navbar
  useEffect(() => {
    const handleNavigateToSettings = () => {
      console.log('Received navigate-to-settings event');
      setActiveSection('settings');
    };

    window.addEventListener('navigate-to-settings', handleNavigateToSettings);

    return () => {
      window.removeEventListener('navigate-to-settings', handleNavigateToSettings);
    };
  }, []);

  const renderContent = () => {
    console.log('Rendering section:', activeSection);
    
    switch (activeSection) {
      case 'dashboard':
        return <AdminDashboardOverview onNavigate={handleNavigate} />;
      case 'hostels':
        return <ManageHostels />;
      case 'wardens':
        return <ManageWardens />;
      case 'students':
        return <ManageStudents />;
      case 'payments':
        return <AdminPayments />;
      case 'analytics':
        return <AnalyticsReports />;
      case 'announcements':
        return <PlatformAnnouncements />;
      case 'logs':
        return <SystemLogs />;
      case 'settings':
        return <AdminSettings />;
      default:
        console.log('Unknown section, defaulting to dashboard');
        return <AdminDashboardOverview onNavigate={handleNavigate} />;
    }
  };

  const handleNavigate = (section: string) => {
    console.log('Navigating to section:', section);
    setActiveSection(section);
  };

  return (
    <SidebarProvider>
      <div className="min-h-screen flex w-full bg-background">
        <AdminSidebar activeSection={activeSection} onNavigate={handleNavigate} />
        <div className="flex-1 flex flex-col">
          <AdminNavbar />
          <main className="flex-1 p-6 overflow-auto">
            <div key={activeSection} className="w-full">
              {renderContent()}
            </div>
          </main>
        </div>
      </div>
    </SidebarProvider>
  );
};

export default AdminDashboard;
