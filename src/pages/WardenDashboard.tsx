
import React, { useState } from 'react';
import { SidebarProvider } from '@/components/ui/sidebar';
import { WardenSidebar } from '@/components/warden/WardenSidebar';
import { WardenNavbar } from '@/components/warden/WardenNavbar';
import { WardenDashboardOverview } from '@/components/warden/WardenDashboardOverview';
import { AttendanceManagement } from '@/components/warden/AttendanceManagement';
import { WardenAnnouncements } from '@/components/warden/WardenAnnouncements';
import { ComplaintManagement } from '@/components/warden/ComplaintManagement';
import { OutpassApproval } from '@/components/warden/OutpassApproval';
import { MessBookings } from '@/components/warden/MessBookings';
import { RoomAllocations } from '@/components/warden/RoomAllocations';
import { VacateRequests } from '@/components/warden/VacateRequests';
import { StudentProfiles } from '@/components/warden/StudentProfiles';
import { ReportsStats } from '@/components/warden/ReportsStats';
import { WardenSettings } from '@/components/warden/WardenSettings';

const WardenDashboard = () => {
  const [activeSection, setActiveSection] = useState('dashboard');

  const renderContent = () => {
    switch (activeSection) {
      case 'dashboard':
        return <WardenDashboardOverview />;
      case 'attendance':
        return <AttendanceManagement />;
      case 'announcements':
        return <WardenAnnouncements />;
      case 'complaints':
        return <ComplaintManagement />;
      case 'outpass':
        return <OutpassApproval />;
      case 'mess':
        return <MessBookings />;
      case 'rooms':
        return <RoomAllocations />;
      case 'vacate':
        return <VacateRequests />;
      case 'students':
        return <StudentProfiles />;
      case 'reports':
        return <ReportsStats />;
      case 'settings':
        return <WardenSettings />;
      default:
        return <WardenDashboardOverview />;
    }
  };

  return (
    <SidebarProvider>
      <div className="min-h-screen flex w-full bg-background">
        <WardenSidebar activeSection={activeSection} onNavigate={setActiveSection} />
        <div className="flex-1 flex flex-col">
          <WardenNavbar />
          <main className="flex-1 p-6 overflow-auto">
            {renderContent()}
          </main>
        </div>
      </div>
    </SidebarProvider>
  );
};

export default WardenDashboard;
