
import React, { useState, useEffect } from 'react';
import { Bell, Moon, Sun, User, Home, Settings, LogOut, UserCircle, Shield } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Badge } from '@/components/ui/badge';
import { useNavigate } from 'react-router-dom';
import { useToast } from '@/hooks/use-toast';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

const notifications = [
  {
    id: 1,
    title: 'New Complaint Received',
    message: 'Room 301A - Water leakage issue reported',
    time: '2 minutes ago',
    type: 'urgent',
    unread: true
  },
  {
    id: 2,
    title: 'Outpass Request Pending',
    message: 'John Doe has requested weekend outpass',
    time: '15 minutes ago',
    type: 'info',
    unread: true
  },
  {
    id: 3,
    title: 'Monthly Report Ready',
    message: 'Attendance and occupancy report is ready for review',
    time: '1 hour ago',
    type: 'info',
    unread: false
  }
];

export const WardenNavbar = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [isDark, setIsDark] = useState(false);
  const [unreadCount, setUnreadCount] = useState(2);
  const [isNotificationOpen, setIsNotificationOpen] = useState(false);

  const wardenInfo = {
    name: "Dr. Sarah Johnson",
    designation: "Chief Warden",
    hostel: "V-Hostel",
    email: "sarah.johnson@university.edu",
    phone: "+91 9876543210"
  };

  useEffect(() => {
    // Check for saved theme preference
    const savedTheme = localStorage.getItem('theme');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    
    if (savedTheme === 'dark' || (!savedTheme && prefersDark)) {
      setIsDark(true);
      document.documentElement.classList.add('dark');
    } else {
      setIsDark(false);
      document.documentElement.classList.remove('dark');
    }
  }, []);

  const toggleTheme = () => {
    if (isDark) {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
      setIsDark(false);
      toast({
        title: "Theme Changed",
        description: "Switched to light mode",
      });
    } else {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
      setIsDark(true);
      toast({
        title: "Theme Changed",
        description: "Switched to dark mode",
      });
    }
  };

  const handleNotificationClick = (notificationId: number) => {
    // Mark notification as read
    const updatedUnreadCount = notifications.filter(n => n.unread && n.id !== notificationId).length;
    setUnreadCount(updatedUnreadCount);
    
    toast({
      title: "Notification Viewed",
      description: "Notification marked as read",
    });
  };

  const markAllAsRead = () => {
    setUnreadCount(0);
    toast({
      title: "All Notifications Read",
      description: "All notifications have been marked as read",
    });
  };

  const handleLogout = () => {
    // Clear any stored user data
    localStorage.removeItem('userRole');
    localStorage.removeItem('userSession');
    
    toast({
      title: "👋 Logged Out",
      description: "You have been successfully logged out",
    });
    
    // Redirect to landing page
    navigate('/');
  };

  return (
    <header className="border-b bg-background px-6 py-3">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center">
            <Home className="w-5 h-5 text-white" />
          </div>
          <span className="text-xl font-bold text-indigo-600">StayEase</span>
          <span className="text-sm text-muted-foreground">| Warden Portal</span>
        </div>

        <div className="flex items-center space-x-4">
          {/* Dark Mode Toggle */}
          <Button 
            variant="ghost" 
            size="icon"
            onClick={toggleTheme}
            className="relative hover:bg-accent"
            title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
          >
            {isDark ? (
              <Sun className="h-4 w-4 text-yellow-500" />
            ) : (
              <Moon className="h-4 w-4 text-slate-600" />
            )}
          </Button>

          {/* Notifications */}
          <Dialog open={isNotificationOpen} onOpenChange={setIsNotificationOpen}>
            <DialogTrigger asChild>
              <Button variant="ghost" size="icon" className="relative hover:bg-accent">
                <Bell className="h-4 w-4" />
                {unreadCount > 0 && (
                  <Badge className="absolute -top-1 -right-1 h-5 w-5 p-0 text-xs bg-red-500 hover:bg-red-500">
                    {unreadCount}
                  </Badge>
                )}
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-md">
              <DialogHeader>
                <DialogTitle className="flex items-center justify-between">
                  <span>Notifications</span>
                  {unreadCount > 0 && (
                    <Button variant="ghost" size="sm" onClick={markAllAsRead}>
                      Mark all as read
                    </Button>
                  )}
                </DialogTitle>
                <DialogDescription>
                  You have {unreadCount} unread notifications
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-3 max-h-96 overflow-y-auto">
                {notifications.map((notification) => (
                  <Card 
                    key={notification.id}
                    className={`cursor-pointer transition-all hover:shadow-md ${
                      notification.unread ? 'border-l-4 border-l-blue-500 bg-blue-50/50' : ''
                    }`}
                    onClick={() => handleNotificationClick(notification.id)}
                  >
                    <CardHeader className="pb-2">
                      <div className="flex items-start justify-between">
                        <CardTitle className="text-sm font-medium">
                          {notification.title}
                        </CardTitle>
                        <div className="flex items-center gap-1">
                          {notification.unread && (
                            <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                          )}
                          <Badge 
                            variant={notification.type === 'urgent' ? 'destructive' : 'secondary'}
                            className="text-xs"
                          >
                            {notification.type}
                          </Badge>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent className="pt-0">
                      <CardDescription className="text-xs">
                        {notification.message}
                      </CardDescription>
                      <p className="text-xs text-muted-foreground mt-1">
                        {notification.time}
                      </p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </DialogContent>
          </Dialog>

          {/* Profile Dropdown - Simple round user icon */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button 
                variant="outline" 
                size="icon"
                className="rounded-full border-2 border-indigo-300 bg-white hover:bg-indigo-50 hover:border-indigo-400 transition-all duration-200 shadow-sm"
              >
                <UserCircle className="h-6 w-6 text-indigo-600" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-56 bg-white border border-gray-200 shadow-lg">
              <DropdownMenuLabel>
                <div className="flex flex-col space-y-1">
                  <span className="font-semibold text-sm text-gray-900">{wardenInfo.name}</span>
                  <Badge variant="outline" className="text-xs w-fit border-indigo-200 text-indigo-700">
                    {wardenInfo.hostel}
                  </Badge>
                </div>
              </DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={handleLogout} className="cursor-pointer text-red-600 hover:text-red-700 hover:bg-red-50">
                <LogOut className="mr-2 h-4 w-4" />
                Logout
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </header>
  );
};
