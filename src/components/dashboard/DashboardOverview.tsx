import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { 
  Home, 
  Bed, 
  Utensils, 
  CreditCard, 
  Bell, 
  MessageSquare,
  Calendar,
  TrendingUp,
  MapPin,
  Wifi,
  CheckCircle,
  AlertTriangle,
  Clock,
  Users
} from 'lucide-react';

export const DashboardOverview: React.FC = () => {
  // Mock data - in real app this would come from API
  const studentInfo = {
    name: "John Doe",
    rollNumber: "CSE2021001",
    room: "V-Hostel, Room 301B",
    course: "B.Tech Computer Science",
    year: "3rd Year"
  };

  const stats = [
    {
      title: "Room Status",
      value: "Occupied",
      icon: Bed,
      color: "text-green-600",
      bgColor: "bg-green-50 border-green-200",
      description: "V-Hostel, Room 301B"
    },
    {
      title: "Mess Plan",
      value: "Active",
      icon: Utensils,
      color: "text-blue-600",
      bgColor: "bg-blue-50 border-blue-200",
      description: "Monthly subscription"
    },
    {
      title: "Due Payments",
      value: "₹2,500",
      icon: CreditCard,
      color: "text-orange-600",
      bgColor: "bg-orange-50 border-orange-200",
      description: "Mess fees pending"
    },
    {
      title: "Notifications",
      value: "3 New",
      icon: Bell,
      color: "text-purple-600",
      bgColor: "bg-purple-50 border-purple-200",
      description: "Unread messages"
    }
  ];

  const recentActivity = [
    {
      title: "Mess booking confirmed",
      description: "Monthly subscription activated for December",
      time: "2 hours ago",
      icon: CheckCircle,
      iconColor: "text-green-500"
    },
    {
      title: "Room maintenance scheduled",
      description: "AC servicing on Dec 15, 2-4 PM",
      time: "1 day ago",
      icon: Clock,
      iconColor: "text-blue-500"
    },
    {
      title: "Payment reminder",
      description: "Mess fees due on Dec 20",
      time: "2 days ago",
      icon: AlertTriangle,
      iconColor: "text-orange-500"
    }
  ];

  return (
    <div className="space-y-6">
      {/* Welcome Header */}
      <div className="bg-white border border-gray-200 text-gray-800 p-8 rounded-lg shadow-sm">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold mb-2">Welcome back, {studentInfo.name}!</h1>
            <p className="text-gray-600 text-lg">Here's what's happening in your hostel life</p>
            <div className="flex items-center gap-4 mt-4 text-gray-600">
              <div className="flex items-center gap-2">
                <Home className="w-4 h-4" />
                <span>{studentInfo.course}</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4" />
                <span>{studentInfo.room}</span>
              </div>
            </div>
          </div>
          <div className="hidden md:block">
            <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center">
              <Users className="w-10 h-10 text-gray-600" />
            </div>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, index) => (
          <Card key={index} className={`${stat.bgColor} border hover:shadow-md transition-shadow`}>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600 mb-1">{stat.title}</p>
                  <p className={`text-2xl font-bold ${stat.color} mb-1`}>{stat.value}</p>
                  <p className="text-xs text-gray-500">{stat.description}</p>
                </div>
                <div className="p-3 rounded-lg bg-white shadow-sm">
                  <stat.icon className={`w-6 h-6 ${stat.color}`} />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Activity */}
        <Card className="lg:col-span-2 border border-gray-200">
          <CardHeader>
            <CardTitle className="text-lg font-bold flex items-center gap-2">
              <Clock className="w-5 h-5 text-blue-600" />
              Recent Activity
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentActivity.map((activity, index) => (
                <div key={index} className="flex items-start gap-4 p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                  <div className="p-2 rounded-full bg-white shadow-sm">
                    <activity.icon className={`w-4 h-4 ${activity.iconColor}`} />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-semibold text-gray-800">{activity.title}</h4>
                    <p className="text-sm text-gray-600 mt-1">{activity.description}</p>
                    <p className="text-xs text-gray-500 mt-2">{activity.time}</p>
                  </div>
                </div>
              ))}
            </div>
            <Button variant="outline" className="w-full mt-4">
              View All Activity
            </Button>
          </CardContent>
        </Card>

        {/* Hostel Info & Announcements */}
        <div className="space-y-6">
          {/* Hostel Services Status */}
          <Card className="border border-gray-200">
            <CardHeader>
              <CardTitle className="text-lg font-bold">Hostel Services</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg border border-green-200">
                <div className="flex items-center gap-2">
                  <Wifi className="w-4 h-4 text-green-600" />
                  <span className="font-medium">WiFi</span>
                </div>
                <Badge className="bg-green-100 text-green-800 border-green-200">Active</Badge>
              </div>
              <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg border border-blue-200">
                <div className="flex items-center gap-2">
                  <Utensils className="w-4 h-4 text-blue-600" />
                  <span className="font-medium">Mess</span>
                </div>
                <Badge className="bg-blue-100 text-blue-800 border-blue-200">Open</Badge>
              </div>
              <div className="flex items-center justify-between p-3 bg-orange-50 rounded-lg border border-orange-200">
                <div className="flex items-center gap-2">
                  <MessageSquare className="w-4 h-4 text-orange-600" />
                  <span className="font-medium">Helpdesk</span>
                </div>
                <Badge className="bg-orange-100 text-orange-800 border-orange-200">Available</Badge>
              </div>
            </CardContent>
          </Card>

          {/* Latest Announcement */}
          <Card className="border border-purple-200 bg-purple-50">
            <CardHeader>
              <CardTitle className="text-lg font-bold text-purple-800 flex items-center gap-2">
                <Bell className="w-5 h-5" />
                Latest Announcement
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <h4 className="font-semibold text-purple-900">Water Supply Maintenance</h4>
                <p className="text-sm text-purple-700">
                  Water supply will be interrupted from 2:00 PM to 6:00 PM today for routine maintenance. Please store water accordingly.
                </p>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-purple-600">Posted 3 hours ago</span>
                  <Button size="sm" variant="outline" className="text-purple-700 border-purple-300">
                    View All
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};
