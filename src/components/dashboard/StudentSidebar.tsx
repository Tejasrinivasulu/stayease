
import React from 'react';
import { 
  Home, 
  Bed, 
  FileText, 
  Utensils, 
  CreditCard, 
  Megaphone, 
  MessageSquare, 
  DoorOpen,
  Upload,
  Settings as SettingsIcon
} from 'lucide-react';
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarHeader,
} from "@/components/ui/sidebar";
import { DashboardModule } from '@/pages/StudentDashboard';

interface StudentSidebarProps {
  activeModule: DashboardModule;
  setActiveModule: (module: DashboardModule) => void;
}

const menuItems = [
  { 
    id: 'dashboard', 
    title: 'Dashboard', 
    icon: Home,
    description: 'Overview of your hostel life'
  },
  { 
    id: 'book-room', 
    title: 'Book Room', 
    icon: Bed,
    description: 'Reserve your accommodation'
  },
  { 
    id: 'my-room', 
    title: 'My Room', 
    icon: FileText,
    description: 'View room details and status'
  },
  { 
    id: 'mess', 
    title: 'Mess Booking', 
    icon: Utensils,
    description: 'Manage meal subscriptions'
  },
  { 
    id: 'payments', 
    title: 'Payments', 
    icon: CreditCard,
    description: 'Handle fees and transactions'
  },
  { 
    id: 'announcements', 
    title: 'Announcements', 
    icon: Megaphone,
    description: 'Stay updated with notices'
  },
  { 
    id: 'complaints', 
    title: 'Complaints', 
    icon: MessageSquare,
    description: 'Report issues and concerns'
  },
  { 
    id: 'outpass', 
    title: 'Outpass', 
    icon: DoorOpen,
    description: 'Request permission to leave'
  },
  { 
    id: 'vacate', 
    title: 'Vacate Hostel', 
    icon: Upload,
    description: 'Submit vacation requests'
  },
  { 
    id: 'settings', 
    title: 'Settings', 
    icon: SettingsIcon,
    description: 'Customize your preferences'
  },
];

export const StudentSidebar: React.FC<StudentSidebarProps> = ({ 
  activeModule, 
  setActiveModule 
}) => {
  return (
    <Sidebar className="border-r border-gray-200 bg-white">
      <SidebarHeader className="p-6 border-b border-gray-100">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center shadow-sm">
            <span className="text-white font-bold text-sm">SE</span>
          </div>
          <div>
            <span className="font-bold text-xl text-gray-800">StayEase</span>
            <p className="text-xs text-gray-600 mt-1">Student Portal</p>
          </div>
        </div>
      </SidebarHeader>
      
      <SidebarContent className="px-3 py-4">
        <SidebarGroup>
          <SidebarGroupContent>
            <SidebarMenu className="space-y-1">
              {menuItems.map((item) => (
                <SidebarMenuItem key={item.id}>
                  <SidebarMenuButton 
                    asChild
                    isActive={activeModule === item.id}
                    className={`cursor-pointer rounded-lg p-3 transition-all duration-200 w-full group relative ${
                      activeModule === item.id 
                        ? 'bg-blue-600 text-black shadow-md hover:bg-blue-700' 
                        : 'hover:bg-gray-100 text-gray-700 hover:text-gray-900'
                    }`}
                  >
                    <button 
                      onClick={() => setActiveModule(item.id as DashboardModule)}
                      className="flex items-center space-x-3 w-full text-left"
                      title={item.description}
                    >
                      <item.icon className={`w-5 h-5 transition-colors duration-200 ${
                        activeModule === item.id 
                          ? 'text-white' 
                          : 'text-gray-600 group-hover:text-blue-600'
                      }`} />
                      <span className={`font-medium text-sm transition-colors duration-200 ${
                        activeModule === item.id 
                          ? 'text-black' 
                          : 'text-gray-800 group-hover:text-gray-900'
                      }`}>
                        {item.title}
                      </span>
                    </button>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  );
};
