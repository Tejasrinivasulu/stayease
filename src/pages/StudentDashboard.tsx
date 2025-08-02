import React, { useState } from 'react';
import { SidebarProvider } from "@/components/ui/sidebar";
import { StudentSidebar } from "@/components/dashboard/StudentSidebar";
import { StudentNavbar } from "@/components/dashboard/StudentNavbar";
import { DashboardOverview } from "@/components/dashboard/DashboardOverview";
import { RoomBooking } from "@/components/dashboard/RoomBooking";
import { MyRoomDetails } from "@/components/dashboard/MyRoomDetails";
import { MessBooking } from "@/components/dashboard/MessBooking";
import { Payments } from "@/components/dashboard/Payments";
import { Complaints } from "@/components/dashboard/Complaints";
import { OutpassRequest } from "@/components/dashboard/OutpassRequest";
import { VacateHostel } from "@/components/dashboard/VacateHostel";
import { Announcements } from "@/components/dashboard/Announcements";
import { Settings } from "@/components/dashboard/Settings";
import { useToast } from '@/hooks/use-toast';

export type DashboardModule = 
  | 'dashboard' 
  | 'book-room' 
  | 'my-room' 
  | 'mess' 
  | 'payments' 
  | 'announcements' 
  | 'complaints' 
  | 'outpass' 
  | 'vacate' 
  | 'settings';

const StudentDashboard = () => {
  const [activeModule, setActiveModule] = useState<DashboardModule>('dashboard');
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleModuleChange = (module: DashboardModule) => {
    if (module === activeModule) return;
    
    setIsLoading(true);
    
    // Smooth transition with proper timing
    setTimeout(() => {
      setActiveModule(module);
      setIsLoading(false);
      toast({
        title: "Module Loaded",
        description: `Now viewing: ${getModuleTitle(module)}`,
        duration: 2000,
      });
    }, 300);
  };

  const getModuleTitle = (module: DashboardModule): string => {
    const titles = {
      'dashboard': 'Dashboard Overview',
      'book-room': 'Room Booking',
      'my-room': 'My Room Details',
      'mess': 'Mess Booking',
      'payments': 'Payments',
      'announcements': 'Announcements',
      'complaints': 'Complaints',
      'outpass': 'Outpass Request',
      'vacate': 'Vacate Hostel',
      'settings': 'Settings'
    };
    return titles[module] || 'Dashboard';
  };

  const renderModule = () => {
    if (isLoading) {
      return (
        <div className="flex items-center justify-center h-96">
          <div className="flex flex-col items-center space-y-4">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
            <span className="text-gray-600 animate-pulse">Loading {getModuleTitle(activeModule)}...</span>
          </div>
        </div>
      );
    }

    switch (activeModule) {
      case 'dashboard':
        return <DashboardOverview />;
      case 'book-room':
        return <RoomBooking />;
      case 'my-room':
        return <MyRoomDetails />;
      case 'mess':
        return <MessBooking />;
      case 'payments':
        return <Payments />;
      case 'announcements':
        return <Announcements />;
      case 'complaints':
        return <Complaints />;
      case 'outpass':
        return <OutpassRequest />;
      case 'vacate':
        return <VacateHostel />;
      case 'settings':
        return <Settings />;
      default:
        return <DashboardOverview />;
    }
  };

  return (
    <SidebarProvider>
      <div className="min-h-screen flex w-full bg-gray-50">
        <StudentSidebar activeModule={activeModule} setActiveModule={handleModuleChange} />
        <div className="flex-1 flex flex-col">
          <StudentNavbar activeModule={activeModule} setActiveModule={handleModuleChange} />
          <main className="flex-1 p-6 overflow-auto">
            <div className="max-w-7xl mx-auto">
              <div className="transition-all duration-300 ease-in-out">
                {renderModule()}
              </div>
            </div>
          </main>
        </div>
      </div>
    </SidebarProvider>
  );
};

export default StudentDashboard;
