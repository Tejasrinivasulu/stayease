
import React from 'react';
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
import { 
  LayoutDashboard, 
  Building2, 
  UserCheck, 
  Users, 
  CreditCard,
  BarChart3, 
  Megaphone, 
  FileText, 
  Settings 
} from 'lucide-react';

interface AdminSidebarProps {
  activeSection: string;
  onNavigate: (section: string) => void;
}

const menuItems = [
  {
    title: "Dashboard",
    url: "dashboard",
    icon: LayoutDashboard,
  },
  {
    title: "Manage Hostels",
    url: "hostels",
    icon: Building2,
  },
  {
    title: "Manage Wardens",
    url: "wardens",
    icon: UserCheck,
  },
  {
    title: "Manage Students",
    url: "students",
    icon: Users,
  },
  {
    title: "Payment Management",
    url: "payments",
    icon: CreditCard,
  },
  {
    title: "Analytics & Reports",
    url: "analytics",
    icon: BarChart3,
  },
  {
    title: "Announcements",
    url: "announcements",
    icon: Megaphone,
  },
  {
    title: "System Logs",
    url: "logs",
    icon: FileText,
  },
  {
    title: "Settings",
    url: "settings",
    icon: Settings,
  },
];

export const AdminSidebar: React.FC<AdminSidebarProps> = ({ activeSection, onNavigate }) => {
  const handleMenuClick = (url: string) => {
    console.log('Menu clicked:', url);
    onNavigate(url);
  };

  return (
    <Sidebar>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>StayEase Admin</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {menuItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton 
                    isActive={activeSection === item.url}
                    onClick={() => handleMenuClick(item.url)}
                    className={`cursor-pointer transition-colors ${
                      activeSection === item.url 
                        ? 'bg-primary text-primary-foreground hover:bg-primary/90' 
                        : 'hover:bg-accent hover:text-accent-foreground'
                    }`}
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
