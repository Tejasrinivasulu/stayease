
import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuTrigger,
  DropdownMenuSeparator 
} from '@/components/ui/dropdown-menu';
import { 
  Popover, 
  PopoverContent, 
  PopoverTrigger 
} from '@/components/ui/popover';
import { 
  Menu, 
  Bell, 
  User, 
  Settings, 
  LogOut
} from 'lucide-react';
import { useSidebar } from '@/components/ui/sidebar';
import { NotificationCenter } from './NotificationCenter';
import { useToast } from '@/hooks/use-toast';
import { useNavigate } from 'react-router-dom';
import { DashboardModule } from '@/pages/StudentDashboard';

interface StudentNavbarProps {
  activeModule: string;
  setActiveModule?: (module: DashboardModule) => void;
}

export const StudentNavbar: React.FC<StudentNavbarProps> = ({ activeModule, setActiveModule }) => {
  const { toggleSidebar } = useSidebar();
  const [showNotifications, setShowNotifications] = useState(false);
  const [unreadNotifications, setUnreadNotifications] = useState(3);
  const { toast } = useToast();
  const navigate = useNavigate();

  const studentInfo = {
    name: "John Doe",
    rollNumber: "CSE2021001",
    room: "V-Hostel 301B",
    status: "Active"
  };

  const getModuleTitle = (module: string): string => {
    const titles: Record<string, string> = {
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

  const handleProfileAction = (action: string) => {
    console.log('Profile action triggered:', action, 'setActiveModule:', setActiveModule);
    
    switch (action) {
      case 'profile':
        if (setActiveModule) {
          console.log('Setting active module to settings');
          setActiveModule('settings');
        }
        toast({
          title: "My Profile",
          description: "Opening your profile settings...",
          duration: 2000,
        });
        break;
      case 'settings':
        if (setActiveModule) {
          setActiveModule('settings');
        }
        toast({
          title: "Settings",
          description: "Opening settings...",
          duration: 2000,
        });
        break;
      case 'logout':
        // Clear any stored user data
        localStorage.removeItem('userRole');
        localStorage.removeItem('userSession');
        
        toast({
          title: "👋 Logged Out",
          description: "You have been successfully logged out",
        });
        
        // Redirect to landing page
        navigate('/');
        break;
    }
  };

  const handleUnreadCountChange = (count: number) => {
    setUnreadNotifications(count);
  };

  return (
    <nav className="bg-white border-b border-gray-200 px-4 py-3 flex items-center justify-between shadow-sm z-40">
      {/* Left side - Toggle Button and Current Module */}
      <div className="flex items-center space-x-4">
        <Button
          variant="ghost"
          size="icon"
          onClick={toggleSidebar}
          className="h-9 w-9 hover:bg-gray-100 transition-colors"
          title="Toggle Sidebar"
        >
          <Menu className="w-4 h-4" />
        </Button>
        
        {/* Current Module Name */}
        <div className="flex items-center">
          <h1 className="text-lg font-semibold text-gray-800">
            {getModuleTitle(activeModule)}
          </h1>
        </div>
      </div>

      {/* Right side - Notifications and Profile */}
      <div className="flex items-center space-x-3">
        {/* Notifications */}
        <Popover open={showNotifications} onOpenChange={setShowNotifications}>
          <PopoverTrigger asChild>
            <Button
              variant="ghost"
              size="icon"
              className="relative h-9 w-9 hover:bg-gray-100 transition-colors"
              title="Notifications"
            >
              <Bell className="w-4 h-4" />
              {unreadNotifications > 0 && (
                <Badge 
                  variant="destructive" 
                  className="absolute -top-1 -right-1 h-5 w-5 rounded-full p-0 flex items-center justify-center text-xs animate-pulse"
                >
                  {unreadNotifications > 9 ? '9+' : unreadNotifications}
                </Badge>
              )}
            </Button>
          </PopoverTrigger>
          <PopoverContent className="w-80 p-0 z-50 bg-white border shadow-lg" align="end">
            <NotificationCenter onUnreadCountChange={handleUnreadCountChange} />
          </PopoverContent>
        </Popover>

        {/* Profile Dropdown */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button
              variant="ghost"
              className="relative h-9 w-9 rounded-full p-0 hover:bg-gray-100 transition-colors"
              title="Profile Menu"
            >
              <div className="h-9 w-9 rounded-full bg-gradient-to-br from-blue-100 to-blue-200 border-2 border-blue-300 flex items-center justify-center hover:border-blue-400 transition-colors">
                <User className="w-4 h-4 text-blue-700" />
              </div>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent className="w-64 z-50 bg-white border shadow-lg" align="end">
            <div className="px-3 py-2 border-b">
              <p className="font-medium text-sm text-gray-900">{studentInfo.name}</p>
              <p className="text-xs text-gray-500">{studentInfo.rollNumber}</p>
              <div className="flex items-center justify-between mt-1">
                <Badge variant="outline" className="text-xs border-blue-300 bg-blue-50 text-blue-700">
                  {studentInfo.room}
                </Badge>
                <Badge className="text-xs bg-green-500 text-white">
                  {studentInfo.status}
                </Badge>
              </div>
            </div>
            <DropdownMenuItem 
              className="cursor-pointer hover:bg-gray-50 transition-colors"
              onClick={(e) => {
                e.preventDefault();
                console.log('My Profile clicked');
                handleProfileAction('profile');
              }}
            >
              <User className="w-4 h-4 mr-2" />
              My Profile
            </DropdownMenuItem>
            <DropdownMenuItem 
              className="cursor-pointer hover:bg-gray-50 transition-colors"
              onClick={(e) => {
                e.preventDefault();
                handleProfileAction('settings');
              }}
            >
              <Settings className="w-4 h-4 mr-2" />
              Settings
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem 
              className="cursor-pointer text-red-600 hover:text-red-700 hover:bg-red-50 transition-colors"
              onClick={(e) => {
                e.preventDefault();
                handleProfileAction('logout');
              }}
            >
              <LogOut className="w-4 h-4 mr-2" />
              Logout
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </nav>
  );
};
