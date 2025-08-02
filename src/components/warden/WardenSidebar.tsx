
import React from 'react';
import { Home, Users, MessageSquare, ClipboardCheck, DoorOpen, UtensilsCrossed, Building, UserMinus, UserCheck, BarChart3, Settings } from 'lucide-react';
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from '@/components/ui/sidebar';

interface WardenSidebarProps {
  activeSection: string;
  onNavigate: (section: string) => void;
}

export const WardenSidebar = ({ activeSection, onNavigate }: WardenSidebarProps) => {
  const menuItems = [
    {
      title: "Dashboard Overview",
      icon: Home,
      key: "dashboard"
    },
    {
      title: "Attendance",
      icon: ClipboardCheck,
      key: "attendance"
    },
    {
      title: "Announcements",
      icon: MessageSquare,
      key: "announcements"
    },
    {
      title: "Manage Complaints",
      icon: MessageSquare,
      key: "complaints"
    },
    {
      title: "Approve Outpasses",
      icon: DoorOpen,
      key: "outpass"
    },
    {
      title: "Mess Bookings",
      icon: UtensilsCrossed,
      key: "mess"
    },
    {
      title: "Room Allocations",
      icon: Building,
      key: "rooms"
    },
    {
      title: "Vacate Requests",
      icon: UserMinus,
      key: "vacate"
    },
    {
      title: "Student Profiles",
      icon: UserCheck,
      key: "students"
    },
    {
      title: "Reports & Stats",
      icon: BarChart3,
      key: "reports"
    },
    {
      title: "Settings",
      icon: Settings,
      key: "settings"
    }
  ];

  return (
    <Sidebar>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Warden Portal</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {menuItems.map((item) => (
                <SidebarMenuItem key={item.key}>
                  <SidebarMenuButton
                    onClick={() => onNavigate(item.key)}
                    isActive={activeSection === item.key}
                  >
                    <item.icon className="h-4 w-4" />
                    <span>{item.title}</span>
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
