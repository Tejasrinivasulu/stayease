import React, { useState } from 'react';
import { Bell, Moon, Sun, User, LogOut, Settings, Eye, UserCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { useTheme } from 'next-themes';
import { useNavigate } from 'react-router-dom';
import { useToast } from '@/hooks/use-toast';

export const AdminNavbar = () => {
  const { theme, setTheme } = useTheme();
  const navigate = useNavigate();
  const { toast } = useToast();
  
  // State for notification management
  const [notificationCount, setNotificationCount] = useState(3);
  const [notifications, setNotifications] = useState([
    { id: 1, read: false, type: 'urgent', title: '🔴 New warden registration', message: 'John Doe applied for Block A', time: '2 minutes ago' },
    { id: 2, read: false, type: 'info', title: '🔧 System maintenance due', message: 'Scheduled for tomorrow 2 AM', time: '1 hour ago' },
    { id: 3, read: false, type: 'success', title: '📊 Monthly report ready', message: 'October analytics available', time: '3 hours ago' }
  ]);

  const handleThemeToggle = () => {
    const newTheme = theme === 'dark' ? 'light' : 'dark';
    setTheme(newTheme);
    toast({
      title: `🌓 Theme Changed`,
      description: `Switched to ${newTheme} mode`,
    });
  };

  const handleNotificationClick = (notificationId: number) => {
    setNotifications(prev => 
      prev.map(notif => 
        notif.id === notificationId ? { ...notif, read: true } : notif
      )
    );
    
    const unreadCount = notifications.filter(notif => !notif.read && notif.id !== notificationId).length;
    setNotificationCount(unreadCount);
    
    toast({
      title: "📖 Notification Marked as Read",
      description: "Notification has been marked as read",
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

  const getNotificationBgColor = (type: string) => {
    switch (type) {
      case 'urgent': return 'bg-red-50 dark:bg-red-900/20 border-l-red-500';
      case 'info': return 'bg-blue-50 dark:bg-blue-900/20 border-l-blue-500';
      case 'success': return 'bg-green-50 dark:bg-green-900/20 border-l-green-500';
      default: return 'bg-gray-50 dark:bg-gray-900/20 border-l-gray-500';
    }
  };

  const getNotificationTextColor = (type: string) => {
    switch (type) {
      case 'urgent': return 'text-red-800 dark:text-red-200';
      case 'info': return 'text-blue-800 dark:text-blue-200';
      case 'success': return 'text-green-800 dark:text-green-200';
      default: return 'text-gray-800 dark:text-gray-200';
    }
  };

  return (
    <header className="border-b bg-background px-6 py-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <h1 className="text-2xl font-bold text-primary">StayEase Admin</h1>
        </div>

        <div className="flex items-center space-x-3">
          {/* Notifications - Enhanced */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button 
                variant="ghost" 
                size="icon" 
                className="relative hover:bg-accent transition-colors rounded-full"
              >
                <Bell className="h-5 w-5 text-slate-600 dark:text-slate-300" />
                {notificationCount > 0 && (
                  <Badge className="absolute -top-1 -right-1 h-5 w-5 p-0 text-xs bg-red-500 hover:bg-red-500 animate-pulse">
                    {notificationCount}
                  </Badge>
                )}
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-80 bg-white dark:bg-slate-800 border shadow-lg z-50">
              <div className="p-4">
                <h3 className="font-semibold text-sm flex items-center gap-2">
                  <Bell className="h-4 w-4" />
                  Notifications
                  {notificationCount > 0 && (
                    <Badge className="bg-red-500 text-white text-xs">
                      {notificationCount} unread
                    </Badge>
                  )}
                </h3>
                <div className="mt-3 space-y-3">
                  {notifications.map((notification) => (
                    <div 
                      key={notification.id}
                      className={`p-3 rounded-lg border-l-4 text-sm cursor-pointer transition-opacity ${
                        getNotificationBgColor(notification.type)
                      } ${notification.read ? 'opacity-60' : ''}`}
                      onClick={() => handleNotificationClick(notification.id)}
                    >
                      <p className={`font-medium ${getNotificationTextColor(notification.type)}`}>
                        {notification.title}
                      </p>
                      <p className={`text-xs mt-1 ${
                        notification.type === 'urgent' ? 'text-red-600 dark:text-red-300' :
                        notification.type === 'info' ? 'text-blue-600 dark:text-blue-300' :
                        'text-green-600 dark:text-green-300'
                      }`}>
                        {notification.message}
                      </p>
                      <p className={`text-xs mt-1 ${
                        notification.type === 'urgent' ? 'text-red-500 dark:text-red-400' :
                        notification.type === 'info' ? 'text-blue-500 dark:text-blue-400' :
                        'text-green-500 dark:text-green-400'
                      }`}>
                        {notification.time}
                      </p>
                      {notification.read && (
                        <div className="mt-2">
                          <Badge variant="outline" className="text-xs">Read</Badge>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
                <Button variant="outline" size="sm" className="w-full mt-3">
                  View All Notifications
                </Button>
              </div>
            </DropdownMenuContent>
          </DropdownMenu>

          {/* Dark Mode Toggle - Enhanced */}
          <Button
            variant="ghost"
            size="icon"
            onClick={handleThemeToggle}
            className="hover:bg-accent transition-all duration-200 rounded-full"
            title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
          >
            {theme === 'dark' ? (
              <Sun className="h-5 w-5 text-yellow-500 rotate-0 scale-100 transition-all" />
            ) : (
              <Moon className="h-5 w-5 text-slate-600 rotate-0 scale-100 transition-all" />
            )}
          </Button>

          {/* Profile Dropdown - Simplified */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button 
                variant="ghost" 
                size="icon" 
                className="relative hover:bg-accent transition-colors rounded-full border-2 border-transparent hover:border-primary/20"
              >
                <div className="h-8 w-8 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
                  <UserCircle className="h-5 w-5 text-white" />
                </div>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-56 bg-white dark:bg-slate-800 border shadow-lg z-50">
              <div className="px-3 py-2 border-b">
                <p className="font-medium text-sm">System Administrator</p>
                <p className="text-xs text-muted-foreground">admin@stayease.com</p>
              </div>
              <DropdownMenuItem className="text-red-600 cursor-pointer hover:bg-red-50 dark:hover:bg-red-900/20" onClick={handleLogout}>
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
